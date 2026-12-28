# Magizh Maths Academy — Magizh Technologies

A full-stack 10th Standard SSLC Mathematics learning platform built with **React + Vite + Tailwind CSS** (deployed on **Vercel**) and **Python + FastAPI + SQLAlchemy + Alembic** (connected to **Supabase PostgreSQL**).

---

## Architecture & Security Highlights

- **Authentication**:
  - **Google OpenID Connect (OIDC)** via Authlib (`/auth/google`, `/auth/google/callback`) validating `state`, `nonce`, and Google's stable `sub` identifier. Never auto-merges accounts on email alone; existing email/password users can link Google from `/profile` after signing in.
  - **Email & Password** with Argon2id hashing, strong password rules, email verification tokens, and single-use password reset links.
  - **Server-Side Sessions**: `HttpOnly`, `SameSite=Lax` (`Secure` in production) session cookies stored as HMAC-SHA256 hashes in PostgreSQL, rotated on login, extended on **Remember me**, and invalidated on logout or password reset.
  - **CSRF Protection**: Double-submit `X-CSRF-Token` header verification on state-changing endpoints.
  - **Role-Based Access Control (RBAC)**: Dedicated `/admin/login` portal, backend `get_current_admin` enforcement, and CLI admin creation.
- **Bilingual UI**: Full English & Tamil (`EN / தமிழ்`) toggle across Auth pages and Dashboards.

---

## 1. Supabase PostgreSQL Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings → Database → Connection string (URI / Pooler)**.
3. Copy the connection string and format it for `psycopg` v3:
   ```
   DATABASE_URL=postgresql+psycopg://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?sslmode=require
   ```
4. *(Optional local DB alternative)*: Run `docker compose up -d` in the repo root to start a local PostgreSQL 16 container on port `5432`.

---

## 2. Google Cloud OAuth Setup

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create a new project (e.g. `Magizh Maths Academy`).
2. Go to **APIs & Services → OAuth consent screen**:
   - Choose **External**, fill in App name (`Magizh Maths Academy`), User support email, and Developer contact email.
   - Add scopes: `openid`, `email`, `profile`.
   - While in **Testing** mode, add your student/tester Gmail addresses under **Test users**.
3. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Web application**.
   - **Authorized JavaScript origins**:
     - Development: `http://localhost:5173`
     - Production: `https://your-frontend.vercel.app`
   - **Authorized redirect URIs**:
     - Development: `http://localhost:8000/auth/google/callback`
     - Production: `https://your-frontend.vercel.app/api/auth/google/callback` (when using Vercel `/api` rewrites) or `https://your-backend.vercel.app/auth/google/callback`.
4. Copy **Client ID** and **Client Secret** into `backend/.env` (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`).

---

## 3. Local Setup & Startup (Windows PowerShell)

### Backend

```powershell
cd e:\kamal_repose\sslc_maths\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

Copy-Item .env.example .env
# Edit .env with your Supabase DATABASE_URL, SESSION_SECRET_KEY, and Google OAuth credentials

# Run database migrations
alembic upgrade head

# Seed the 8 TN 10th Standard Maths chapters & sample questions
python -m app.cli seed

# Create your initial Administrator account
python -m app.cli create-admin --email admin@magizhmaths.academy --name "Academy Admin"

# Start FastAPI server
uvicorn app.main:app --reload --port 8000
```

> **Development Email Note**: When `SMTP_HOST` is blank in `development`, email verification and password reset links are printed directly to the backend console so you can test the full flow immediately. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, and `EMAIL_FROM` for real email delivery.

### Frontend

```powershell
cd e:\kamal_repose\sslc_maths\frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 4. Vercel Deployment

1. **Backend (`backend/`)**:
   - Deploy `backend/` to Vercel (`vercel.json` routes all requests to `api/index.py`).
   - Set environment variables in Vercel Project Settings: `DATABASE_URL` (Supabase), `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, `SESSION_SECRET_KEY`, `FRONTEND_URL`, `SMTP_*`, `ENVIRONMENT=production`.
2. **Frontend (`frontend/`)**:
   - Update `frontend/vercel.json` `/api/(.*)` destination to your deployed backend Vercel URL so cookies remain same-origin.
   - Set `VITE_API_BASE_URL=/api` in Vercel Frontend Environment Variables.
   - Deploy `frontend/` to Vercel.

---

## 5. Running Tests

### Backend (`pytest`)

```powershell
cd e:\kamal_repose\sslc_maths\backend
.\.venv\Scripts\Activate.ps1
pytest -v
```

### Frontend (`Vitest`)

```powershell
cd e:\kamal_repose\sslc_maths\frontend
npm test
```
