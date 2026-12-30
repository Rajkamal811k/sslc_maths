from datetime import datetime, timedelta, timezone
from unittest.mock import AsyncMock, patch
from app.models.curriculum import Chapter, Question
from app.models.user import OAuthAccount, User, VerificationToken
from app.services.auth import hash_password, hash_token
from tests.conftest import csrf_headers


def _register_and_verify(client, db_session, email="kavin@example.com", password="Password123"):
    reg = client.post(
        "/auth/register",
        json={
            "full_name": "Kavin Kumar",
            "email": email,
            "password": password,
            "confirm_password": password,
            "class_level": "10th Standard",
        },
    )
    assert reg.status_code == 201
    user = db_session.query(User).filter(User.email == email).first()
    assert user is not None
    assert user.role == "student"
    assert user.email_verified is False

    # Cannot login before email verification
    unverified_login = client.post("/auth/login", json={"email": email, "password": password})
    assert unverified_login.status_code == 403
    assert "verify your email" in unverified_login.json()["detail"].lower()

    # Verify email directly via token
    user.email_verified = True
    db_session.commit()
    return user


def test_registration_duplicate_and_verification_flow(client, db_session):
    with patch("app.routes.auth.send_verification_email") as mock_send:
        reg = client.post(
            "/auth/register",
            json={
                "full_name": "Ananya R",
                "email": "ananya@example.com",
                "password": "Password123",
                "confirm_password": "Password123",
                "class_level": "10th Standard",
            },
        )
        assert reg.status_code == 201
        assert mock_send.called
        raw_token = mock_send.call_args[0][2]

    # Duplicate email registration
    dup = client.post(
        "/auth/register",
        json={
            "full_name": "Ananya Duplicate",
            "email": "ananya@example.com",
            "password": "Password123",
            "confirm_password": "Password123",
        },
    )
    assert dup.status_code == 409

    # Verify email with token
    ver = client.post("/auth/verify-email", json={"token": raw_token})
    assert ver.status_code == 200

    # Token cannot be reused
    reuse = client.post("/auth/verify-email", json={"token": raw_token})
    assert reuse.status_code == 400


def test_login_incorrect_password_session_persistence_and_logout(client, db_session):
    _register_and_verify(client, db_session, "student1@example.com", "Secret123")

    bad = client.post("/auth/login", json={"email": "student1@example.com", "password": "WrongPassword1"})
    assert bad.status_code == 401

    good = client.post(
        "/auth/login",
        json={"email": "student1@example.com", "password": "Secret123", "remember_me": True},
    )
    assert good.status_code == 200
    assert "password_hash" not in good.json()

    # Session persists across /auth/me
    me = client.get("/auth/me")
    assert me.status_code == 200
    assert me.json()["email"] == "student1@example.com"

    # Logout invalidates session
    out = client.post("/auth/logout", headers=csrf_headers(client))
    assert out.status_code == 200

    me_after = client.get("/auth/me")
    assert me_after.status_code == 401


def test_forgot_and_reset_password_invalidates_sessions(client, db_session):
    user = _register_and_verify(client, db_session, "resetme@example.com", "OldPass123")
    client.post("/auth/login", json={"email": "resetme@example.com", "password": "OldPass123"})
    assert client.get("/auth/me").status_code == 200

    with patch("app.routes.auth.send_password_reset_email") as mock_reset:
        res = client.post("/auth/forgot-password", json={"email": "resetme@example.com"})
        assert res.status_code == 200
        raw_reset_token = mock_reset.call_args[0][2]

    reset_resp = client.post(
        "/auth/reset-password",
        json={
            "token": raw_reset_token,
            "new_password": "NewPass123",
            "confirm_password": "NewPass123",
        },
    )
    assert reset_resp.status_code == 200

    # Existing session should be invalidated
    assert client.get("/auth/me").status_code == 401

    # Expired token test
    expired_raw = "expired-raw-token-123456"
    db_session.add(
        VerificationToken(
            user_id=user.id,
            token_hash=hash_token(expired_raw),
            token_type="password_reset",
            expires_at=datetime.now(timezone.utc) - timedelta(minutes=5),
        )
    )
    db_session.commit()
    exp_resp = client.post(
        "/auth/reset-password",
        json={
            "token": expired_raw,
            "new_password": "AnotherPass123",
            "confirm_password": "AnotherPass123",
        },
    )
    assert exp_resp.status_code == 400


def test_google_oauth_first_time_returning_and_no_auto_merge(client, db_session):
    fake_client = AsyncMock()
    fake_client.authorize_access_token = AsyncMock(return_value={"id_token": "fake"})
    fake_client.parse_id_token = AsyncMock(
        return_value={
            "sub": "google-sub-1001",
            "email": "gstudent@example.com",
            "email_verified": True,
            "name": "Google Student",
            "picture": "https://example.com/pic.png",
        }
    )

    from app.services.google_oauth import OAUTH_STATE_COOKIE, create_oauth_state_payload

    state, nonce, signed_cookie = create_oauth_state_payload(mode="login")

    # First-time Google login creates student + OAuthAccount
    with patch("app.routes.auth.get_google_client", return_value=fake_client):
        client.cookies.set(OAUTH_STATE_COOKIE, signed_cookie)
        cb1 = client.get(f"/auth/google/callback?state={state}&code=abc", follow_redirects=False)
        assert cb1.status_code == 302
        assert cb1.headers["location"].endswith("/")

    assert db_session.query(User).filter(User.email == "gstudent@example.com").count() == 1
    assert db_session.query(OAuthAccount).filter(OAuthAccount.provider_subject == "google-sub-1001").count() == 1

    # Returning Google login does not create duplicate
    state2, _, signed_cookie2 = create_oauth_state_payload(mode="login")
    with patch("app.routes.auth.get_google_client", return_value=fake_client):
        client.cookies.set(OAUTH_STATE_COOKIE, signed_cookie2)
        cb2 = client.get(f"/auth/google/callback?state={state2}&code=xyz", follow_redirects=False)
        assert cb2.status_code == 302
    assert db_session.query(User).filter(User.email == "gstudent@example.com").count() == 1

    # Invalid OAuth state redirects to login with error
    cb_bad = client.get("/auth/google/callback?state=bad&code=xyz", follow_redirects=False)
    assert cb_bad.status_code == 302
    assert "oauth_error=invalid_state" in cb_bad.headers["location"]

    # Unverified email/password account is safely taken over by verified Google login (unverified password wiped)
    client.post(
        "/auth/register",
        json={
            "full_name": "Unverified Local",
            "email": "unverified@example.com",
            "password": "LocalPass123",
            "confirm_password": "LocalPass123",
        },
    )
    fake_client.parse_id_token = AsyncMock(
        return_value={
            "sub": "google-sub-8888",
            "email": "unverified@example.com",
            "email_verified": True,
            "name": "Unverified Local",
        }
    )
    state3, _, signed_cookie3 = create_oauth_state_payload(mode="login")
    with patch("app.routes.auth.get_google_client", return_value=fake_client):
        client.cookies.set(OAUTH_STATE_COOKIE, signed_cookie3)
        cb3 = client.get(f"/auth/google/callback?state={state3}&code=xyz", follow_redirects=False)
        assert cb3.status_code == 302
        assert cb3.headers["location"].endswith("/")
    taken_user = db_session.query(User).filter(User.email == "unverified@example.com").first()
    assert taken_user.email_verified is True
    assert taken_user.password_hash is None

    # Verified email/password account safely links with verified Google account
    _register_and_verify(client, db_session, "verifiedlocal@example.com", "LocalPass123")
    fake_client.parse_id_token = AsyncMock(
        return_value={
            "sub": "google-sub-9999",
            "email": "verifiedlocal@example.com",
            "email_verified": True,
            "name": "Verified Local",
        }
    )
    state4, _, signed_cookie4 = create_oauth_state_payload(mode="login")
    with patch("app.routes.auth.get_google_client", return_value=fake_client):
        client.cookies.set(OAUTH_STATE_COOKIE, signed_cookie4)
        cb4 = client.get(f"/auth/google/callback?state={state4}&code=xyz", follow_redirects=False)
        assert cb4.status_code == 302
        assert cb4.headers["location"].endswith("/")


def test_rbac_student_isolation_and_quiz_persistence(client, db_session):
    # Unauthorized dashboard access
    assert client.get("/students/progress").status_code == 401
    assert client.get("/admin/students").status_code == 401

    # Create student A and student B
    _register_and_verify(client, db_session, "studenta@example.com", "PassA123")
    _register_and_verify(client, db_session, "studentb@example.com", "PassB123")

    # Login as student A and submit a quiz
    client.post("/auth/login", json={"email": "studenta@example.com", "password": "PassA123"})

    # Student attempting admin access is blocked (403)
    assert client.get("/admin/students").status_code == 403

    chapter = db_session.query(Chapter).first()
    q = db_session.query(Question).filter(Question.chapter_id == chapter.id).first()
    sub = client.post(
        "/students/quizzes/submit",
        headers=csrf_headers(client),
        json={
            "quiz_id": "Ch1 Quiz",
            "chapter_id": chapter.id,
            "time_taken": 45,
            "answers": [{"question_id": q.id, "selected_answer": q.correct_option}],
        },
    )
    assert sub.status_code == 201
    assert sub.json()["score"] == 100.0

    # Student B logs in and only sees their own (empty) results
    client.post("/auth/login", json={"email": "studentb@example.com", "password": "PassB123"})
    res_b = client.get("/students/results")
    assert res_b.status_code == 200
    assert res_b.json() == []

    # Admin user can access /admin/students
    admin = User(
        full_name="Admin User",
        email="admin@magizh.academy",
        password_hash=hash_password("AdminPass123"),
        role="admin",
        class_level="Administrator",
        email_verified=True,
        is_active=True,
    )
    db_session.add(admin)
    db_session.commit()

    client.post("/auth/login", json={"email": "admin@magizh.academy", "password": "AdminPass123"})
    admin_students = client.get("/admin/students")
    assert admin_students.status_code == 200
    assert len(admin_students.json()) == 2
