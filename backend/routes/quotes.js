import { Router } from "express";
import rateLimit from "express-rate-limit";
import pool from "../db.js";
import { notifyAdmin } from "../utils/mailer.js";

const router = Router();

// Limit quote submissions to 5 requests per 15 minutes per IP
const quoteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error:
      "Too many quote requests from this IP. Please try again after 15 minutes.",
  },
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cleanText = (value) => (typeof value === "string" ? value.trim() : "");

router.post("/", quoteLimiter, async (req, res, next) => {
  try {
    const body = req.body ?? {};

    // Silent honeypot check: bots fill hidden fields, real users leave it blank
    if (cleanText(body.website)) {
      return res.status(201).json({
        success: true,
        id: null,
        message: "Thank you! Your inquiry has been received.",
      });
    }

    const full_name = cleanText(body.full_name);
    const company = cleanText(body.company) || null;
    const email = cleanText(body.email);
    const phone = cleanText(body.phone) || null;
    const service_interested =
      cleanText(body.service_interested) || "General Inquiry";
    const preferred_city = cleanText(body.preferred_city) || null;
    const message = cleanText(body.message) || null;

    if (!full_name) {
      return res.status(400).json({ error: "Full name is required." });
    }
    if (full_name.length > 120) {
      return res
        .status(400)
        .json({ error: "Full name must be 120 characters or fewer." });
    }
    if (company && company.length > 150) {
      return res
        .status(400)
        .json({ error: "Company name must be 150 characters or fewer." });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res
        .status(400)
        .json({ error: "Please enter a valid work email address." });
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
    if (service_interested.length > 120) {
      return res
        .status(400)
        .json({ error: "Service selection must be 120 characters or fewer." });
    }
    if (preferred_city && preferred_city.length > 100) {
      return res
        .status(400)
        .json({ error: "Preferred city must be 100 characters or fewer." });
    }

    const result = await pool.query(
      `INSERT INTO quote_requests
         (full_name, company, email, phone, service_interested, preferred_city, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [
        full_name,
        company,
        email,
        phone,
        service_interested,
        preferred_city,
        message,
      ],
    );

    const createdId = result.rows[0].id;

    // Non-blocking admin email notification (never fails the HTTP 201 response)
    notifyAdmin({
      type: "quote",
      id: createdId,
      data: {
        full_name,
        company,
        email,
        phone,
        service_interested,
        preferred_city,
        message,
      },
    }).catch((err) => {
      console.error("Unexpected mailer error:", err.message);
    });

    return res.status(201).json({
      success: true,
      id: createdId,
      message:
        "Thank you! An engineer will review your inquiry and reply within one business day.",
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
