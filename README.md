# Bits and Bytes Services — Full-Stack Web App

Simple full-stack website, inquiry, and careers application system for **Bits and Bytes Services (OPC) Pvt. Ltd.** built with Vite, Bootstrap 5, ES Modules, Express.js, and PostgreSQL.

## Request Flow

```text
Contact & Careers Forms (frontend/)
   │  POST /api/quotes (JSON)  |  POST /api/applications (multipart FormData + resume)
   ▼
Express API (backend/)
   │  CORS check → JSON / Multer (5 MB PDF/DOC/DOCX) → IP rate limit (5 / 15 min)
   │  → silent honeypot check → trim & validate fields
   ▼
PostgreSQL (pg Pool, raw parameterized SQL $1..$n)
   │  quote_requests  |  job_applications (resumes stored as BYTEA)  |  course_requests
   ▼
JSON Response
      201 { success, id, message }   |   400/413/429/500 { error }
```

## Project Layout

```text
.
├── backend/
│   ├── routes/
│   │   ├── quotes.js       # POST /api/quotes (includes preferred_city)
│   │   ├── applications.js # POST /api/applications (multipart resume upload, max 5 MB)
│   │   └── courses.js      # POST /api/courses (kept for backward compatibility)
│   ├── scripts/
│   │   └── initDb.js       # Idempotent schema runner (npm run db:init)
│   ├── utils/
│   │   └── mailer.js       # Non-blocking Resend HTTPS admin email notifier
│   ├── .env.example        # Template for PORT, HOST, CLIENT_URL, DATABASE_URL, Resend vars
│   ├── db.js               # Shared PostgreSQL Pool (optional DATABASE_SSL)
│   ├── package.json
│   ├── railway.json        # Railway preDeployCommand, startCommand & healthcheck
│   ├── schema.sql          # Idempotent tables + created_at DESC indexes
│   └── server.js           # Express app, trust proxy, CORS, /api/health, 404/500 handlers
├── frontend/
│   ├── .env.example        # Template for VITE_API_BASE_URL
│   ├── index.html          # Main React SPA entry
│   ├── privacy-policy.html # Privacy Policy React entry
│   ├── terms.html          # Terms of Service React entry
│   ├── package.json
│   ├── railway.json        # Railway build/start config (preview server on $PORT)
│   ├── vite.config.js      # Multi-page React build, dev proxy (/api → :5000) & preview config
│   ├── public/image/       # logo.png, img1.png, mam.png
│   └── src/
│       ├── components/     # Modular React components (Navbar, Hero, Services, ContactHub, legal/)
│       ├── data/           # siteData.js (static content & form options)
│       ├── styles/         # Modular CSS (tokens, header-hero, sections, hub, legal)
│       ├── App.jsx         # Minimal state shell for Contact/Careers Hub
│       ├── main.jsx
│       ├── privacy-main.jsx
│       └── terms-main.jsx
└── README.md
```

## 1. Set Up PostgreSQL

Create the database and run the idempotent schema script:

```bash
createdb bits_and_bytes
psql -d bits_and_bytes -f backend/schema.sql
```

This creates three tables (`quote_requests`, `job_applications` with `resume_data BYTEA`, and `course_requests`) with `created_at DESC` indexes, and adds `preferred_city` to existing `quote_requests` tables.

## 2. Configure the Backend

Copy `.env.example` to `.env` and fill in your PostgreSQL credentials:

```bash
cp backend/.env.example backend/.env
```

Example `backend/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/bits_and_bytes
RESEND_API_KEY=
ADMIN_EMAIL=
FROM_EMAIL=Bits & Bytes Demo <onboarding@resend.dev>
```

### Optional: Admin Email Notifications (Resend HTTPS API)

Uses Node's built-in `fetch` over HTTPS (no SMTP / Nodemailer, so it works on Railway Free). Leaving these blank safely disables email without affecting form submissions.

1. Create a free account at [resend.com](https://resend.com) using a dummy Gmail address (the sandbox sender `onboarding@resend.dev` can only deliver to your account's registered email).
2. In the Resend dashboard, go to **API Keys → Create API Key**, copy the generated key, and set `RESEND_API_KEY=<your_key>` and `ADMIN_EMAIL=<your_dummy_gmail>` in `backend/.env` (keep `FROM_EMAIL=Bits & Bytes Demo <onboarding@resend.dev>`).
3. For deployment, add the same `RESEND_API_KEY`, `ADMIN_EMAIL`, and `FROM_EMAIL` variables in your **Railway → Variables** tab.

## 3. Install Dependencies & Run Both Servers

Open two terminals from the project root:

**Terminal 1 — Backend API (`http://localhost:5000`):**

```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — Frontend App (`http://localhost:5173`):**

```bash
cd frontend
npm install
npm run dev
```

> During local development, Vite proxies `/api/*` requests to `http://localhost:5000`.
> For production builds where the API runs on another origin, set `VITE_API_BASE_URL` before running `npm run build`.

## 4. Sample Verification Commands

**Health check:**

```bash
curl http://localhost:5000/api/health
```

**Create a quote request (`201`):**

```bash
curl -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Asha Kulkarni",
    "company": "Sahyadri Traders",
    "email": "asha@example.com",
    "phone": "+91 9876543210",
    "service_interested": "Cloud Solutions",
    "message": "Looking to migrate our ERP server to AWS."
  }'
```

**Create a course request (`201`):**

```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Rohan Deshmukh",
    "email": "rohan@example.com",
    "phone": "+91 9876501234",
    "course_name": "Full-Stack Web Development",
    "preferred_mode": "Hybrid",
    "message": "Interested in the weekend batch."
  }'
```

**Viewing saved submissions:**

Open your PostgreSQL client (e.g., `psql`) or **Railway → PostgreSQL → Data** tab to inspect `quote_requests` and `course_requests` (public `GET` listing routes were intentionally removed for privacy).

**Test validation error (`400`):**

```bash
curl -i -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{"full_name": "", "email": "not-an-email", "service_interested": ""}'
```

**Test silent honeypot (`201` without inserting a row):**

```bash
curl -i -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{"full_name": "Bot", "email": "bot@example.com", "service_interested": "Networking", "website": "http://spam.test"}'
```

## 5. Deploying to Railway (PostgreSQL + Backend + Frontend)

Create **one Railway project** with **three services**:

### Service 1 — PostgreSQL
- Click **+ New → Database → Add PostgreSQL**.
- Railway automatically generates `DATABASE_URL` on its private network (`postgres.railway.internal`). No manual SSL flag is needed internally.

### Service 2 — Backend API
- Click **+ New → GitHub Repo** and set **Root Directory** to `backend`.
- [backend/railway.json](backend/railway.json) automatically runs `npm run db:init` (creates tables idempotently via `schema.sql`), starts `npm start`, and health-checks `/api/health`.
- Generate a public domain under **Settings → Networking → Generate Domain**.
- Set these **Variables** on the backend service (leave `PORT` unset — Railway injects it automatically):

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` *(replace `Postgres` with your DB service name if different)* |
| `CLIENT_URL` | `https://<your-frontend>.up.railway.app` *(comma-separate multiple origins if needed)* |
| `DATABASE_SSL` | *(leave unset for internal Railway DB; set `true` only for public proxy/external SSL DBs)* |
| `RESEND_API_KEY` | *(optional — leave blank to disable email)* |
| `ADMIN_EMAIL` | *(optional — Resend account Gmail)* |
| `FROM_EMAIL` | `Bits & Bytes Demo <onboarding@resend.dev>` |

### Service 3 — Frontend App
- Click **+ New → GitHub Repo** and set **Root Directory** to `frontend`.
- [frontend/railway.json](frontend/railway.json) runs `npm run build` and starts Vite's preview server bound to `0.0.0.0:$PORT` with `allowedHosts: true`. *(If you prefer zero runtime server usage, you can also configure static publishing of `dist/` instead.)*
- Generate a public domain under **Settings → Networking → Generate Domain**.
- Set this **Variable** on the frontend service:

| Variable | Value |
| --- | --- |
| `VITE_API_BASE_URL` | `https://<your-backend>.up.railway.app` *(baked in at build time — redeploy after changing)* |

> After both domains are generated, confirm `CLIENT_URL` on the backend matches the frontend domain and `VITE_API_BASE_URL` on the frontend matches the backend domain, then redeploy the frontend (so Vite bakes in `VITE_API_BASE_URL`). Verify `GET https://<your-backend>.up.railway.app/api/health` returns `{"status":"ok","database":"connected"}`.
