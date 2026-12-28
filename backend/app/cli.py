import argparse
import getpass
import sys
from app.database import SessionLocal
from app.models.user import User
from app.seed import seed_curriculum
from app.services.auth import hash_password, validate_password_strength


def create_admin_command(email: str, full_name: str, password: str | None) -> int:
    email_norm = email.strip().lower()
    if not email_norm or "@" not in email_norm:
        print("Error: Please provide a valid email address.", file=sys.stderr)
        return 1

    if password is None:
        password = getpass.getpass("Enter admin password: ")
        confirm = getpass.getpass("Confirm admin password: ")
        if password != confirm:
            print("Error: Passwords do not match.", file=sys.stderr)
            return 1

    ok, msg = validate_password_strength(password)
    if not ok:
        print(f"Error: {msg}", file=sys.stderr)
        return 1

    db = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == email_norm).first()
        if existing:
            print(f"Error: User with email {email_norm} already exists.", file=sys.stderr)
            return 1

        admin = User(
            full_name=full_name.strip() or "Academy Administrator",
            email=email_norm,
            password_hash=hash_password(password),
            role="admin",
            class_level="Administrator",
            email_verified=True,
            is_active=True,
        )
        db.add(admin)
        db.commit()
        print(f"Administrator created successfully: {admin.email} (id={admin.id})")
        return 0
    finally:
        db.close()


def seed_command() -> int:
    db = SessionLocal()
    try:
        result = seed_curriculum(db)
        print(f"Seed complete: {result}")
        return 0
    finally:
        db.close()


def main() -> None:
    parser = argparse.ArgumentParser(description="Magizh Maths Academy management CLI")
    subparsers = parser.add_subparsers(dest="command", required=True)

    admin_parser = subparsers.add_parser("create-admin", help="Create an administrator account")
    admin_parser.add_argument("--email", required=True, help="Admin email address")
    admin_parser.add_argument("--name", default="Academy Administrator", help="Admin full name")
    admin_parser.add_argument("--password", default=None, help="Admin password (prompted if omitted)")

    subparsers.add_parser("seed", help="Seed 10th Standard Maths chapters and sample questions")

    args = parser.parse_args()
    if args.command == "create-admin":
        sys.exit(create_admin_command(args.email, args.name, args.password))
    elif args.command == "seed":
        sys.exit(seed_command())


if __name__ == "__main__":
    main()
