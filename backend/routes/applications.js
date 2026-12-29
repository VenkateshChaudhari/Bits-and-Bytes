import path from "node:path";
import { Router } from "express";
import multer from "multer";
import rateLimit from "express-rate-limit";
import pool from "../db.js";
import { notifyAdmin } from "../utils/mailer.js";

const router = Router();

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

// Limit application submissions to 5 requests per 15 minutes per IP
const applicationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error:
      "Too many applications submitted from this IP. Please try again after 15 minutes.",
  },
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.has(ext);
    const validMime = ALLOWED_MIME_TYPES.has(file.mimetype);

    if (!validExt || !validMime) {
      const err = new Error("Resume must be a PDF, DOC, or DOCX file.");
      err.status = 400;
      return cb(err);
    }

    return cb(null, true);
  },
});

const cleanText = (value) => (typeof value === "string" ? value.trim() : "");

function handleResumeUpload(req, res, next) {
  upload.single("resume")(req, res, (err) => {
    if (!err) {
      return next();
    }
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
          error: "Resume file size must not exceed 5 MB.",
        });
      }
      return res
        .status(400)
        .json({ error: err.message || "Invalid file upload." });
    }
    return res.status(err.status || 400).json({
      error: err.message || "Invalid resume file.",
    });
  });
}

router.post(
  "/",
  applicationLimiter,
  handleResumeUpload,
  async (req, res, next) => {
    try {
      const body = req.body ?? {};

      // Silent honeypot check: bots fill hidden fields, real users leave it blank
      if (cleanText(body.website)) {
        return res.status(201).json({
          success: true,
          id: null,
          message: "Thank you! Your application has been received.",
        });
      }

      const full_name = cleanText(body.full_name);
      const email = cleanText(body.email);
      const phone = cleanText(body.phone) || null;
      const position = cleanText(body.position);
      const bio = cleanText(body.bio) || null;
      const file = req.file;

      if (!full_name) {
        return res.status(400).json({ error: "Full name is required." });
      }
      if (full_name.length > 120) {
        return res
          .status(400)
          .json({ error: "Full name must be 120 characters or fewer." });
      }
      if (!email || !EMAIL_REGEX.test(email)) {
        return res
          .status(400)
          .json({ error: "Please enter a valid email address." });
      }
      if (email.length > 255) {
        return res
          .status(400)
          .json({ error: "Email address must be 255 characters or fewer." });
      }
      if (phone && phone.length > 30) {
        return res
          .status(400)
          .json({ error: "Phone number must be 30 characters or fewer." });
      }
      if (!position) {
        return res
          .status(400)
          .json({ error: "Please select the position you are applying for." });
      }
      if (position.length > 180) {
        return res
          .status(400)
          .json({ error: "Position must be 180 characters or fewer." });
      }
      if (bio && bio.length > 3000) {
        return res
          .status(400)
          .json({ error: "About section must be 3000 characters or fewer." });
      }
      if (!file) {
        return res
          .status(400)
          .json({ error: "Please attach your resume (PDF, DOC, or DOCX)." });
      }

      const resume_filename = path
        .basename(file.originalname || "resume.pdf")
        .slice(0, 255);
      const resume_mime_type = file.mimetype;
      const resume_size = file.size;

      const result = await pool.query(
        `INSERT INTO job_applications
         (full_name, email, phone, position, bio, resume_filename, resume_mime_type, resume_size, resume_data)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
        [
          full_name,
          email,
          phone,
          position,
          bio,
          resume_filename,
          resume_mime_type,
          resume_size,
          file.buffer,
        ],
      );

      const createdId = result.rows[0].id;

      // Non-blocking admin email notification (never fails the HTTP 201 response)
      notifyAdmin({
        type: "application",
        id: createdId,
        data: {
          full_name,
          email,
          phone,
          position,
          bio,
          resume_filename,
          resume_size,
        },
      }).catch((err) => {
        console.error("Unexpected mailer error:", err.message);
      });

      return res.status(201).json({
        success: true,
        id: createdId,
        message:
          "Thank you! Your application has been submitted. Our team will respond within 2 business days.",
      });
    } catch (err) {
      return next(err);
    }
  },
);

export default router;
