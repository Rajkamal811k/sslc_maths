import secrets
from authlib.integrations.starlette_client import OAuth
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer
from app.config import get_settings

OAUTH_STATE_COOKIE = "magizh_oauth_state"

_oauth = OAuth()


def get_google_client():
    settings = get_settings()
    if "google" not in _oauth._clients:
        _oauth.register(
            name="google",
            client_id=settings.GOOGLE_CLIENT_ID,
            client_secret=settings.GOOGLE_CLIENT_SECRET,
            server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
            client_kwargs={"scope": "openid email profile"},
        )
    return _oauth.create_client("google")


def create_oauth_state_payload(mode: str = "login", user_id: str | None = None) -> tuple[str, str, str]:
    """Return (state, nonce, signed_cookie_value)."""
    settings = get_settings()
    state = secrets.token_urlsafe(24)
    nonce = secrets.token_urlsafe(24)
    serializer = URLSafeTimedSerializer(settings.SESSION_SECRET_KEY, salt="google-oidc-state")
    signed = serializer.dumps({"state": state, "nonce": nonce, "mode": mode, "user_id": user_id})
    return state, nonce, signed


def verify_oauth_state_payload(signed_cookie: str, returned_state: str) -> dict | None:
    if not signed_cookie or not returned_state:
        return None
    settings = get_settings()
    serializer = URLSafeTimedSerializer(settings.SESSION_SECRET_KEY, salt="google-oidc-state")
    try:
        data = serializer.loads(signed_cookie, max_age=600)
    except (BadSignature, SignatureExpired):
        return None
    if not secrets.compare_digest(data.get("state", ""), returned_state):
        return None
    return data
