import secrets
from datetime import datetime, timedelta, timezone
from fastapi import Response
from sqlalchemy.orm import Session
from app.config import get_settings
from app.models.user import User, UserSession
from app.services.auth import hash_token


def create_user_session(
    db: Session, user: User, remember_me: bool = False
) -> tuple[str, UserSession, str]:
    """Create a new server-side session and return (raw_session_token, session_row, csrf_token)."""
    settings = get_settings()
    raw_token = secrets.token_urlsafe(32)
    csrf_token = secrets.token_urlsafe(24)
    now = datetime.now(timezone.utc)
    lifetime = (
        timedelta(days=settings.REMEMBER_ME_EXPIRE_DAYS)
        if remember_me
        else timedelta(hours=settings.SESSION_EXPIRE_HOURS)
    )

    session_row = UserSession(
        user_id=user.id,
        session_token_hash=hash_token(raw_token),
        created_at=now,
        expires_at=now + lifetime,
    )
    db.add(session_row)
    user.last_login_at = now
    db.commit()
    db.refresh(session_row)
    return raw_token, session_row, csrf_token


def set_session_cookies(
    response: Response, raw_token: str, csrf_token: str, remember_me: bool = False
) -> None:
    settings = get_settings()
    max_age = (
        settings.REMEMBER_ME_EXPIRE_DAYS * 86400
        if remember_me
        else settings.SESSION_EXPIRE_HOURS * 3600
    )
    response.set_cookie(
        key=settings.SESSION_COOKIE_NAME,
        value=raw_token,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
        max_age=max_age,
        path="/",
    )
    response.set_cookie(
        key=settings.CSRF_COOKIE_NAME,
        value=csrf_token,
        httponly=False,
        secure=settings.cookie_secure,
        samesite="lax",
        max_age=max_age,
        path="/",
    )


def clear_session_cookies(response: Response) -> None:
    settings = get_settings()
    response.delete_cookie(key=settings.SESSION_COOKIE_NAME, path="/")
    response.delete_cookie(key=settings.CSRF_COOKIE_NAME, path="/")


def get_active_session(db: Session, raw_token: str) -> UserSession | None:
    if not raw_token:
        return None
    token_hash = hash_token(raw_token)
    session_row = (
        db.query(UserSession)
        .filter(
            UserSession.session_token_hash == token_hash,
            UserSession.revoked_at.is_(None),
        )
        .first()
    )
    if not session_row:
        return None

    now = datetime.now(timezone.utc)
    expires_at = session_row.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < now:
        return None
    return session_row


def revoke_session(db: Session, raw_token: str) -> None:
    if not raw_token:
        return
    token_hash = hash_token(raw_token)
    now = datetime.now(timezone.utc)
    db.query(UserSession).filter(
        UserSession.session_token_hash == token_hash,
        UserSession.revoked_at.is_(None),
    ).update({"revoked_at": now})
    db.commit()


def revoke_all_user_sessions(db: Session, user_id: str) -> None:
    now = datetime.now(timezone.utc)
    db.query(UserSession).filter(
        UserSession.user_id == user_id,
        UserSession.revoked_at.is_(None),
    ).update({"revoked_at": now})
    db.commit()
