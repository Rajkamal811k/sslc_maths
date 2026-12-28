import logging
import smtplib
from email.message import EmailMessage
from app.config import get_settings

logger = logging.getLogger("magizh.email")


def send_email(to_email: str, subject: str, html_body: str, text_body: str) -> None:
    settings = get_settings()
    if not settings.SMTP_HOST:
        logger.warning(
            "SMTP_HOST not configured. Email to %s | Subject: %s | Body:\n%s",
            to_email,
            subject,
            text_body,
        )
        print(f"\n[DEV EMAIL] To: {to_email}\nSubject: {subject}\n{text_body}\n")
        return

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = settings.EMAIL_FROM
    msg["To"] = to_email
    msg.set_content(text_body)
    msg.add_alternative(html_body, subtype="html")

    try:
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as server:
            server.starttls()
            if settings.SMTP_USERNAME and settings.SMTP_PASSWORD:
                server.login(settings.SMTP_USERNAME, settings.SMTP_PASSWORD)
            server.send_message(msg)
    except Exception as exc:
        logger.error("Failed to send email to %s via %s:%s: %s", to_email, settings.SMTP_HOST, settings.SMTP_PORT, exc)
        raise


def send_verification_email(to_email: str, full_name: str, token: str) -> None:
    settings = get_settings()
    frontend_url = settings.allowed_origins[0]
    verify_url = f"{frontend_url}/verify-email?token={token}"
    subject = "Verify your Magizh Maths Academy email"
    text_body = (
        f"Hello {full_name},\n\n"
        f"Welcome to Magizh Maths Academy! Please verify your email by opening this link:\n"
        f"{verify_url}\n\n"
        f"This link expires in {settings.EMAIL_VERIFY_EXPIRE_HOURS} hours."
    )
    html_body = (
        f"<p>Hello <strong>{full_name}</strong>,</p>"
        f"<p>Welcome to <strong>Magizh Maths Academy</strong>! Please verify your email address:</p>"
        f'<p><a href="{verify_url}">Verify Email Address</a></p>'
        f"<p>This link expires in {settings.EMAIL_VERIFY_EXPIRE_HOURS} hours.</p>"
    )
    send_email(to_email, subject, html_body, text_body)


def send_password_reset_email(to_email: str, full_name: str, token: str) -> None:
    settings = get_settings()
    frontend_url = settings.allowed_origins[0]
    reset_url = f"{frontend_url}/reset-password?token={token}"
    subject = "Reset your Magizh Maths Academy password"
    text_body = (
        f"Hello {full_name},\n\n"
        f"We received a request to reset your password. Use the link below:\n"
        f"{reset_url}\n\n"
        f"This link expires in {settings.PASSWORD_RESET_EXPIRE_MINUTES} minutes and can only be used once."
    )
    html_body = (
        f"<p>Hello <strong>{full_name}</strong>,</p>"
        f"<p>We received a request to reset your Magizh Maths Academy password:</p>"
        f'<p><a href="{reset_url}">Reset Password</a></p>'
        f"<p>This link expires in {settings.PASSWORD_RESET_EXPIRE_MINUTES} minutes and can only be used once.</p>"
    )
    send_email(to_email, subject, html_body, text_body)


def send_google_signin_reminder_email(to_email: str, full_name: str) -> None:
    settings = get_settings()
    frontend_url = settings.allowed_origins[0]
    login_url = f"{frontend_url}/login"
    subject = "Sign in to Magizh Maths Academy with Google"
    text_body = (
        f"Hello {full_name},\n\n"
        f"Your Magizh Maths Academy account was created using Google Sign-In and does not have a separate password.\n"
        f"Please visit {login_url} and click 'Continue with Google' to access your account."
    )
    html_body = (
        f"<p>Hello <strong>{full_name}</strong>,</p>"
        f"<p>Your <strong>Magizh Maths Academy</strong> account uses <strong>Google Sign-In</strong> and does not have a separate password.</p>"
        f'<p><a href="{login_url}">Click here</a> and choose <strong>Continue with Google</strong> to sign in.</p>'
    )
    send_email(to_email, subject, html_body, text_body)
