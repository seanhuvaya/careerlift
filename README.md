# Careerlift – Resume Tailoring App

Monorepo: **Next.js** frontend + **FastAPI** backend for building base resumes and tailoring them per job.

## Project structure

```
careerlift/
├── frontend/                 # Next.js 14 (App Router) + Tailwind + shadcn/ui
│   ├── src/
│   │   ├── app/               # Routes: /, /builder, /builder/new, /builder/edit/[id], /jobs, /jobs/new, /settings
│   │   ├── components/        # UI, builder stepper, jobs, layout
│   │   ├── hooks/
│   │   └── lib/               # API client, types, builder schema
│   ├── Dockerfile
│   └── package.json
├── backend/                   # FastAPI + uv
│   ├── app/
│   │   ├── api/routes/        # health, base_resumes, jobs, tailor, parse
│   │   ├── core/             # config
│   │   ├── models/           # in-memory store (replace with DB later)
│   │   ├── schemas/          # Pydantic models
│   │   └── services/         # resume_parser, job_parser, tailor
│   ├── Dockerfile
│   └── pyproject.toml
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Running the app

### Frontend (Next.js)

- **Install:** `cd frontend && npm install` (or `pnpm install` if you use pnpm).
- **Env:** Copy `frontend/.env.example` to `frontend/.env.local` and set:
  - `NEXT_PUBLIC_API_URL=http://localhost:8000`
- **Run:** `npm run dev` (or `pnpm dev`). App at [http://localhost:3000](http://localhost:3000).

### Backend (FastAPI with uv)

- **Install uv:** [https://docs.astral.sh/uv/getting-started/installation/](https://docs.astral.sh/uv/getting-started/installation/)
- **Env:** From repo root, `cd backend` and copy `.env.example` to `.env`. Set:
  - `API_HOST=0.0.0.0`
  - `API_PORT=8000`
  - `OPENAI_API_KEY=sk-...` (optional; enables real tailoring)
- **Create env and install:**  
  `uv sync`
- **Migrations (optional):** `uv run alembic upgrade head` (or tables are created on startup via `init_db()`).
- **Run:**  
  `uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`  
  API at [http://localhost:8000](http://localhost:8000). Docs at [http://localhost:8000/docs](http://localhost:8000/docs).

### Docker (frontend + backend)

From repo root:

```bash
cp .env.example .env   # set OPENAI_API_KEY etc. if needed
docker compose up --build
```

- Frontend: [http://localhost:3000](http://localhost:3000)  
- Backend: [http://localhost:8000](http://localhost:8000)

---

## Example API request/response payloads

### POST /parse-resume

**Request:** `multipart/form-data` with a file field `file` (PDF or DOCX). Header: `Authorization: Bearer <access_token>`.

**Response:** `200 OK`

```json
{
  "raw_text": "Jane Doe\njane@example.com\n...",
  "personal_info": {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "+1 234 567 8900",
    "location": "",
    "linkedin": "https://linkedin.com/in/janedoe",
    "portfolio": ""
  },
  "education": [
    {
      "institution": "Example University",
      "degree": "BS",
      "field": "Computer Science",
      "start_date": "2018",
      "end_date": "2022",
      "description": "..."
    }
  ],
  "work_experience": [
    {
      "company": "Acme Inc",
      "title": "Software Engineer",
      "location": "",
      "start_date": "2022",
      "end_date": "Present",
      "description": "...",
      "bullets": []
    }
  ],
  "skills": ["Python", "SQL", "AWS"],
  "projects": [],
  "summary": "Experienced software engineer..."
}
```

---

### POST /tailor-resume

**Request:** `application/json`

```json
{
  "base_resume_id": "550e8400-e29b-41d4-a716-446655440000",
  "job_id": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
  "tone": "formal",
  "focus_keywords": ["Python", "distributed systems"]
}
```

**Response:** `200 OK`

```json
{
  "tailored_summary": "Software engineer with 3+ years building scalable backend systems in Python and AWS...",
  "tailored_sections": [
    {
      "section_name": "Experience",
      "content": "• Designed and maintained microservices using Python and Kafka..."
    }
  ],
  "full_tailored_text": "..."
}
```

---

### POST /jobs

**Request:** `application/json` and header `Authorization: Bearer <access_token>`

```json
{
  "job_description": "Senior Backend Engineer at Acme Inc. We are looking for...",
  "job_title": null,
  "company_name": null,
  "application_status": "to_apply"
}
```

**Response:** `200 OK`

```json
{
  "id": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
  "job_title": "Senior Backend Engineer",
  "company_name": "Acme Inc",
  "job_description": "Senior Backend Engineer at Acme Inc. We are looking for...",
  "application_status": "to_apply",
  "created_at": "2025-02-20T12:00:00Z",
  "updated_at": "2025-02-20T12:00:00Z"
}
```

*(If `job_title` or `company_name` are omitted, the backend infers them from the description when possible.)*

---

### GET /jobs

**Request:** Header `Authorization: Bearer <access_token>`.

**Response:** `200 OK`

```json
[
  {
    "id": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
    "job_title": "Senior Backend Engineer",
    "company_name": "Acme Inc",
    "job_description": "Senior Backend Engineer at Acme Inc...",
    "application_status": "applied",
    "created_at": "2025-02-20T12:00:00Z",
    "updated_at": "2025-02-20T14:00:00Z"
  }
]
```

---

### POST /base-resumes

**Request:** `application/json` + header `Authorization: Bearer <access_token>`

```json
{
  "label": "Data Engineer",
  "personal_info": {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "",
    "location": "San Francisco, CA",
    "linkedin": "",
    "portfolio": ""
  },
  "education": [
    {
      "institution": "Example University",
      "degree": "BS",
      "field": "Computer Science",
      "start_date": "2018",
      "end_date": "2022",
      "description": ""
    }
  ],
  "work_experience": [
    {
      "company": "Acme Inc",
      "title": "Data Engineer",
      "location": "",
      "start_date": "2022",
      "end_date": "Present",
      "description": "Built ETL pipelines...",
      "bullets": []
    }
  ],
  "skills": ["Python", "SQL", "Spark", "AWS"],
  "projects": [],
  "summary": "Data engineer with focus on batch and streaming pipelines."
}
```

**Response:** `200 OK`

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "label": "Data Engineer",
  "personal_info": { ... },
  "education": [ ... ],
  "work_experience": [ ... ],
  "skills": ["Python", "SQL", "Spark", "AWS"],
  "projects": [],
  "summary": "Data engineer with focus on batch and streaming pipelines.",
  "created_at": "2025-02-20T12:00:00Z",
  "updated_at": "2025-02-20T12:00:00Z"
}
```

---

### GET /base-resumes

**Request:** Header `Authorization: Bearer <access_token>`.

**Response:** `200 OK`

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "label": "Data Engineer",
    "personal_info": { ... },
    "education": [ ... ],
    "work_experience": [ ... ],
    "skills": ["Python", "SQL", "Spark", "AWS"],
    "projects": [],
    "summary": "Data engineer with focus on...",
    "created_at": "2025-02-20T12:00:00Z",
    "updated_at": "2025-02-20T12:00:00Z"
  }
]
```

---

## Google OAuth setup

1. **Create a Google OAuth 2.0 client**
   - Go to [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials.
   - Create an OAuth 2.0 Client ID (Web application).
   - Add authorized redirect URI: `http://localhost:3000/auth/callback` (and your production URL when you deploy).
   - Copy the **Client ID** and **Client secret**.

2. **Backend** (`backend/.env`):
   - `GOOGLE_CLIENT_ID=` (your Client ID)
   - `GOOGLE_CLIENT_SECRET=` (your Client secret)
   - `JWT_SECRET=` (strong secret for production)
   - `DATABASE_URL=sqlite:///./app.db`

3. **Frontend** (`frontend/.env.local`):
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID=` (same Client ID as backend)
   - `NEXT_PUBLIC_API_URL=http://localhost:8000`

4. **Run migrations** (backend):
   ```bash
   cd backend && uv run alembic upgrade head
   ```
   Or use `init_db()` on startup (already creates tables if they don’t exist).

### Auth endpoints

- **POST /auth/google** – Body: `{ "code": "<from_google>", "redirect_uri": "http://localhost:3000/auth/callback" }`. Returns `{ "access_token", "expires_in" }` and sets refresh token in an httpOnly cookie.
- **POST /auth/refresh** – No body. Uses refresh cookie, returns new `access_token`.
- **GET /auth/me** – Header: `Authorization: Bearer <access_token>`. Returns current user and `has_base_resumes`.

All other API endpoints require `Authorization: Bearer <access_token>`.

## CORS

Backend allows `http://localhost:3000` and `http://127.0.0.1:3000` by default. Adjust `cors_origins` in backend config (or `CORS_ORIGINS` env) for production.
