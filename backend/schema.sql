-- Idempotent schema for Bits and Bytes Services (OPC) Pvt. Ltd.
-- Flat tables with no foreign keys or joins; safe to re-run on every deploy.

CREATE TABLE IF NOT EXISTS quote_requests (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  company VARCHAR(150),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  service_interested VARCHAR(120) NOT NULL,
  preferred_city VARCHAR(100),
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ensure existing databases created before preferred_city was added stay up to date
ALTER TABLE quote_requests
  ADD COLUMN IF NOT EXISTS preferred_city VARCHAR(100);

CREATE INDEX IF NOT EXISTS idx_quote_requests_created_at
  ON quote_requests (created_at DESC);

CREATE TABLE IF NOT EXISTS course_requests (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  course_name VARCHAR(120) NOT NULL,
  preferred_mode VARCHAR(30) NOT NULL DEFAULT 'Online',
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_course_requests_created_at
  ON course_requests (created_at DESC);

CREATE TABLE IF NOT EXISTS job_applications (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  position VARCHAR(180) NOT NULL,
  bio TEXT,
  resume_filename VARCHAR(255) NOT NULL,
  resume_mime_type VARCHAR(150) NOT NULL,
  resume_size INTEGER NOT NULL,
  resume_data BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_job_applications_created_at
  ON job_applications (created_at DESC);
