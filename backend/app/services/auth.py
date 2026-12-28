import hashlib
import hmac
import re
import secrets
from datetime import datetime, timedelta, timezone
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from sqlalchemy.orm import Session
from app.config import get_settings
from app.models.user import User, VerificationToken

_ph = PasswordHasher()


def hash_password(password: str) -> str:
    return _ph.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return _ph.verify(password_hash, password)
    except VerifyMismatchError:
        return False


def validate_password_strength(password: str) -> tuple[bool, str]:
    if len(password) < 8:
        return False, "Password must be at least 8 characters long."
    if not re.search(r"[A-Z]", password):
        return False, "Password must include at least one uppercase letter."
    if not re.search(r"[a-z]", password):
        return False, "Password must include at least one lowercase letter."
    if not re.search(r"\d", password):
        return False, "Password must include at least one number."
    return True, ""


def hash_token(raw_token: str) -> str:
    settings = get_settings()
    return hmac.new(
        settings.SESSION_SECRET_KEY.encode("utf-8"),
        raw_token.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()


def create_verification_token(
    db: Session, user: User, token_type: str, expires_delta: timedelta
) -> str:
    raw_token = secrets.token_urlsafe(32)
    token_hash = hash_token(raw_token)
    now = datetime.now(timezone.utc)

    # Invalidate prior unused tokens of the same type for this user
    db.query(VerificationToken).filter(
        VerificationToken.user_id == user.id,
        VerificationToken.token_type == token_type,
        VerificationToken.used_at.is_(None),
    ).update({"used_at": now})

    record = VerificationToken(
        user_id=user.id,
        token_hash=token_hash,
        token_type=token_type,
        expires_at=now + expires_delta,
    )
    db.add(record)
    db.commit()
    return raw_token


def consume_verification_token(
    db: Session, raw_token: str, token_type: str
) -> User | None:
    token_hash = hash_token(raw_token)
    record = (
        db.query(VerificationToken)
        .filter(
            VerificationToken.token_hash == token_hash,
            VerificationToken.token_type == token_type,
        )
        .first()
    )
    if not record or record.used_at is not None:
        return None

    now = datetime.now(timezone.utc)
    expires_at = record.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < now:
        return None

    record.used_at = now
    user = db.query(User).filter(User.id == record.user_id).first()
    db.commit()
    return user
