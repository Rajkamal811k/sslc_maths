import secrets
from datetime import datetime, timedelta, timezone
from urllib.parse import urlencode
from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session

from app.config import get_settings
from app.database import get_db
from app.dependencies.auth import get_current_user, require_csrf
from app.limiter import limiter
from app.models.user import OAuthAccount, User
from app.schemas.auth import (
    DeleteAccountRequest,
    ForgotPasswordRequest,
    LoginRequest,
    MessageResponse,
    RegisterRequest,
    ResendVerificationRequest,
    ResetPasswordRequest,
    SetLocalPasswordRequest,
    UserProfileResponse,
    VerifyEmailRequest,
)
from app.services.auth import (
    consume_verification_token,
    create_verification_token,
    hash_password,
    validate_password_strength,
    verify_password,
)
from app.services.email import (
    send_google_signin_reminder_email,
    send_password_reset_email,
    send_verification_email,
)
from app.services.google_oauth import (
    OAUTH_STATE_COOKIE,
    create_oauth_state_payload,
    get_google_client,
    verify_oauth_state_payload,
)
from app.services.sessions import (
    clear_session_cookies,
    create_user_session,
    revoke_all_user_sessions,
    revoke_session,
    set_session_cookies,
)

router = APIRouter(prefix="/auth", tags=["auth"])


def _to_profile(user: User, db: Session) -> UserProfileResponse:
    google_linked = (
        db.query(OAuthAccount)
        .filter(OAuthAccount.user_id == user.id, OAuthAccount.provider == "google")
        .first()
        is not None
    )
    return UserProfileResponse(
        id=user.id,
        full_name=user.full_name,
        email=user.email,
        profile_picture_url=user.profile_picture_url,
        role=user.role,
        class_level=user.class_level,
        email_verified=user.email_verified,
        is_active=user.is_active,
        has_password=bool(user.password_hash),
        google_linked=google_linked,
        created_at=user.created_at,
        last_login_at=user.last_login_at,
    )


@router.get("/csrf")
def get_csrf_token(request: Request, response: Response) -> dict[str, str]:
    settings = get_settings()
    token = request.cookies.get(settings.CSRF_COOKIE_NAME) or secrets.token_urlsafe(24)
    response.set_cookie(
        key=settings.CSRF_COOKIE_NAME,
        value=token,
        httponly=False,
        secure=settings.cookie_secure,
        samesite="lax",
        max_age=86400,
        path="/",
    )
    return {"csrf_token": token}


@router.post("/register", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit("10/minute")
def register_student(
    request: Request,
    payload: RegisterRequest,
    db: Session = Depends(get_db),
):
    email_norm = payload.email.strip().lower()
    if payload.password != payload.confirm_password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Passwords do not match.")

    ok, msg = validate_password_strength(payload.password)
    if not ok:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=msg)

    existing = db.query(User).filter(User.email == email_norm).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    settings = get_settings()
    # Role is always forced to "student" on registration; admin cannot be selected.
    user = User(
        full_name=payload.full_name.strip(),
        email=email_norm,
        password_hash=hash_password(payload.password),
        role="student",
        class_level=payload.class_level.strip() or "10th Standard",
        email_verified=False,
        is_active=True,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    raw_token = create_verification_token(
        db, user, "email_verify", timedelta(hours=settings.EMAIL_VERIFY_EXPIRE_HOURS)
    )
    send_verification_email(user.email, user.full_name, raw_token)
    return MessageResponse(
        message="Registration successful! Please check your email to verify your account before logging in."
    )


@router.post("/login", response_model=UserProfileResponse)
@limiter.limit("15/minute")
def login(
    request: Request,
    response: Response,
    payload: LoginRequest,
    db: Session = Depends(get_db),
):
    email_norm = payload.email.strip().lower()
    user = db.query(User).filter(User.email == email_norm).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    if not user.password_hash:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This account uses Google Sign-In. Please click 'Continue with Google'.",
        )

    if not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account has been deactivated. Please contact support.",
        )

    if not user.email_verified:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Please verify your email before logging in.",
        )

    # Rotate any prior session cookie if present
    settings = get_settings()
    old_token = request.cookies.get(settings.SESSION_COOKIE_NAME)
    if old_token:
        revoke_session(db, old_token)

    raw_token, _, csrf_token = create_user_session(db, user, remember_me=payload.remember_me)
    set_session_cookies(response, raw_token, csrf_token, remember_me=payload.remember_me)
    return _to_profile(user, db)


@router.post("/logout", response_model=MessageResponse)
def logout(
    request: Request,
    response: Response,
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    settings = get_settings()
    raw_token = request.cookies.get(settings.SESSION_COOKIE_NAME)
    if raw_token:
        revoke_session(db, raw_token)
    clear_session_cookies(response)
    return MessageResponse(message="Logged out successfully.")


@router.get("/me", response_model=UserProfileResponse)
def get_me(
    request: Request,
    response: Response,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    settings = get_settings()
    if not request.cookies.get(settings.CSRF_COOKIE_NAME):
        csrf_token = secrets.token_urlsafe(24)
        response.set_cookie(
            key=settings.CSRF_COOKIE_NAME,
            value=csrf_token,
            httponly=False,
            secure=settings.cookie_secure,
            samesite="lax",
            max_age=86400,
            path="/",
        )
    return _to_profile(current_user, db)


@router.post("/verify-email", response_model=MessageResponse)
def verify_email(payload: VerifyEmailRequest, db: Session = Depends(get_db)):
    user = consume_verification_token(db, payload.token, "email_verify")
    if not user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This verification link is invalid or has expired.",
        )
    user.email_verified = True
    db.commit()
    return MessageResponse(message="Email verified successfully! You can now log in.")


@router.post("/resend-verification", response_model=MessageResponse)
@limiter.limit("5/minute")
def resend_verification(
    request: Request,
    payload: ResendVerificationRequest,
    db: Session = Depends(get_db),
):
    email_norm = payload.email.strip().lower()
    user = db.query(User).filter(User.email == email_norm).first()
    settings = get_settings()

    if user and not user.email_verified and user.password_hash:
        raw_token = create_verification_token(
            db, user, "email_verify", timedelta(hours=settings.EMAIL_VERIFY_EXPIRE_HOURS)
        )
        send_verification_email(user.email, user.full_name, raw_token)

    return MessageResponse(
        message="If an unverified account exists for that email, a new verification link has been sent."
    )


@router.post("/forgot-password", response_model=MessageResponse)
@limiter.limit("5/minute")
def forgot_password(
    request: Request,
    payload: ForgotPasswordRequest,
    db: Session = Depends(get_db),
):
    email_norm = payload.email.strip().lower()
    user = db.query(User).filter(User.email == email_norm).first()
    settings = get_settings()

    if user and user.is_active:
        if not user.password_hash:
            # Google-only account: send a helpful reminder to use Google Sign-In
            send_google_signin_reminder_email(user.email, user.full_name)
            return MessageResponse(
                message="If an account exists for that email, password reset instructions have been sent."
            )
        raw_token = create_verification_token(
            db, user, "password_reset", timedelta(minutes=settings.PASSWORD_RESET_EXPIRE_MINUTES)
        )
        send_password_reset_email(user.email, user.full_name, raw_token)

    return MessageResponse(
        message="If an account exists for that email, password reset instructions have been sent."
    )


@router.post("/reset-password", response_model=MessageResponse)
@limiter.limit("10/minute")
def reset_password(
    request: Request,
    payload: ResetPasswordRequest,
    db: Session = Depends(get_db),
):
    if payload.new_password != payload.confirm_password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Passwords do not match.")

    ok, msg = validate_password_strength(payload.new_password)
    if not ok:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=msg)

    user = consume_verification_token(db, payload.token, "password_reset")
    if not user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This password reset link is invalid or has expired.",
        )

    user.password_hash = hash_password(payload.new_password)
    db.commit()
    revoke_all_user_sessions(db, user.id)
    return MessageResponse(message="Password updated successfully. Please log in with your new password.")


@router.post("/set-password", response_model=MessageResponse)
def set_local_password(
    payload: SetLocalPasswordRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    if payload.new_password != payload.confirm_password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Passwords do not match.")
    ok, msg = validate_password_strength(payload.new_password)
    if not ok:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=msg)

    current_user.password_hash = hash_password(payload.new_password)
    db.commit()
    return MessageResponse(message="Local password set successfully.")


@router.delete("/account", response_model=MessageResponse)
def delete_account(
    payload: DeleteAccountRequest,
    response: Response,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    _: None = Depends(require_csrf),
):
    if payload.confirm_text != "DELETE":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please type DELETE to confirm account deletion.",
        )
    if current_user.password_hash:
        if not payload.password or not verify_password(payload.password, current_user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect password. Account deletion cancelled.",
            )

    db.delete(current_user)
    db.commit()
    clear_session_cookies(response)
    return MessageResponse(message="Your account and all associated data have been permanently deleted.")


@router.get("/google")
async def google_login(request: Request):
    settings = get_settings()
    if not settings.GOOGLE_CLIENT_ID or not settings.GOOGLE_CLIENT_SECRET:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Google Sign-In is not configured on the server yet.",
        )
    client = get_google_client()
    state, nonce, signed_cookie = create_oauth_state_payload(mode="login")
    redirect_response = await client.authorize_redirect(
        request,
        settings.GOOGLE_REDIRECT_URI,
        state=state,
        nonce=nonce,
    )
    redirect_response.set_cookie(
        key=OAUTH_STATE_COOKIE,
        value=signed_cookie,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
        max_age=600,
        path="/",
    )
    return redirect_response


@router.get("/google/link")
async def google_link_start(
    request: Request,
    current_user: User = Depends(get_current_user),
):
    settings = get_settings()
    if not settings.GOOGLE_CLIENT_ID or not settings.GOOGLE_CLIENT_SECRET:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Google Sign-In is not configured on the server yet.",
        )
    client = get_google_client()
    state, nonce, signed_cookie = create_oauth_state_payload(mode="link", user_id=current_user.id)
    redirect_response = await client.authorize_redirect(
        request,
        settings.GOOGLE_REDIRECT_URI,
        state=state,
        nonce=nonce,
    )
    redirect_response.set_cookie(
        key=OAUTH_STATE_COOKIE,
        value=signed_cookie,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
        max_age=600,
        path="/",
    )
    return redirect_response


@router.get("/google/callback")
async def google_callback(request: Request, db: Session = Depends(get_db)):
    settings = get_settings()
    frontend_url = settings.allowed_origins[0]

    def _error_redirect(code: str, msg: str) -> RedirectResponse:
        qs = urlencode({"oauth_error": code, "message": msg})
        resp = RedirectResponse(url=f"{frontend_url}/login?{qs}", status_code=302)
        resp.delete_cookie(key=OAUTH_STATE_COOKIE, path="/")
        return resp

    if request.query_params.get("error"):
        return _error_redirect("access_denied", "Google sign-in was cancelled or denied.")

    returned_state = request.query_params.get("state", "")
    signed_cookie = request.cookies.get(OAUTH_STATE_COOKIE, "")
    state_data = verify_oauth_state_payload(signed_cookie, returned_state)
    if not state_data:
        return _error_redirect("invalid_state", "Invalid or expired Google sign-in session. Please try again.")

    client = get_google_client()
    try:
        token = await client.authorize_access_token(request)
        userinfo = await client.parse_id_token(token, nonce=state_data["nonce"])
    except Exception:
        return _error_redirect("token_error", "Could not verify Google authentication response.")

    sub = userinfo.get("sub")
    email = (userinfo.get("email") or "").strip().lower()
    email_verified = bool(userinfo.get("email_verified", False))
    full_name = userinfo.get("name") or email.split("@")[0] or "Student"
    picture = userinfo.get("picture")

    if not sub or not email or not email_verified:
        return _error_redirect("unverified_google", "Your Google account email must be verified.")

    mode = state_data.get("mode", "login")
    if mode == "link":
        target_user_id = state_data.get("user_id")
        target_user = db.query(User).filter(User.id == target_user_id).first()
        if not target_user:
            return _error_redirect("link_failed", "User account not found for linking.")

        existing_oauth = (
            db.query(OAuthAccount)
            .filter(OAuthAccount.provider == "google", OAuthAccount.provider_subject == sub)
            .first()
        )
        if existing_oauth and existing_oauth.user_id != target_user.id:
            return _error_redirect("already_linked", "This Google account is already linked to another user.")

        if not existing_oauth:
            db.add(OAuthAccount(user_id=target_user.id, provider="google", provider_subject=sub))
            if not target_user.profile_picture_url and picture:
                target_user.profile_picture_url = picture
            db.commit()

        resp = RedirectResponse(url=f"{frontend_url}/profile?linked=google", status_code=302)
        resp.delete_cookie(key=OAUTH_STATE_COOKIE, path="/")
        return resp

    # Standard login mode: match ONLY by (provider, sub) — never auto-merge on email!
    oauth_row = (
        db.query(OAuthAccount)
        .filter(OAuthAccount.provider == "google", OAuthAccount.provider_subject == sub)
        .first()
    )

    if oauth_row:
        user = db.query(User).filter(User.id == oauth_row.user_id).first()
        if not user or not user.is_active:
            return _error_redirect("inactive", "Your account is inactive. Please contact support.")
    else:
        existing_email_user = db.query(User).filter(User.email == email).first()
        if existing_email_user:
            if not existing_email_user.email_verified:
                return _error_redirect(
                    "account_exists_password",
                    "An unverified account with this email already exists. Please verify your email and sign in with your password, then link Google from your Profile page.",
                )
            if not existing_email_user.is_active:
                return _error_redirect("inactive", "Your account is inactive. Please contact support.")
            # Both Google email and local account email are verified: safe to link
            db.add(OAuthAccount(user_id=existing_email_user.id, provider="google", provider_subject=sub))
            if not existing_email_user.profile_picture_url and picture:
                existing_email_user.profile_picture_url = picture
            db.commit()
            user = existing_email_user
        else:
            user = User(
                full_name=full_name,
                email=email,
                password_hash=None,
                profile_picture_url=picture,
                role="student",
                class_level="10th Standard",
                email_verified=True,
                is_active=True,
            )
            db.add(user)
            db.flush()
            db.add(OAuthAccount(user_id=user.id, provider="google", provider_subject=sub))
            db.commit()
            db.refresh(user)

    raw_token, _, csrf_token = create_user_session(db, user, remember_me=True)
    target_path = "/admin" if user.role == "admin" else "/dashboard"
    resp = RedirectResponse(url=f"{frontend_url}{target_path}", status_code=302)
    resp.delete_cookie(key=OAUTH_STATE_COOKIE, path="/")
    set_session_cookies(resp, raw_token, csrf_token, remember_me=True)
    return resp
