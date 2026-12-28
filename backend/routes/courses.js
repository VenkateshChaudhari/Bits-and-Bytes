import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import pool from '../db.js';
import { notifyAdmin } from '../utils/mailer.js';

const router = Router();

// Limit course submissions to 5 requests per 15 minutes per IP
const courseLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many course requests from this IP. Please try again after 15 minutes.',
  },
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_MODES = ['Online', 'Offline', 'Hybrid'];

const cleanText = (value) => (typeof value === 'string' ? value.trim() : '');

// POST /api/courses — save a new student or corporate course inquiry
router.post('/', courseLimiter, async (req, res, next) => {
  try {
    const body = req.body ?? {};

    // Silent honeypot check: bots fill hidden fields, real users leave it blank
    if (cleanText(body.website)) {
      return res.status(201).json({
        success: true,
        id: null,
        message: 'Thank you! Your course inquiry has been received.',
      });
    }

    const full_name = cleanText(body.full_name);
    const email = cleanText(body.email);
    const phone = cleanText(body.phone);
    const course_name = cleanText(body.course_name);
    const preferred_mode = cleanText(body.preferred_mode) || 'Online';
    const message = cleanText(body.message) || null;

    if (!full_name) {
      return res.status(400).json({ error: 'Full name is required.' });
    }
    if (full_name.length > 120) {
      return res.status(400).json({ error: 'Full name must be 120 characters or fewer.' });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (email.length > 255) {
      return res.status(400).json({ error: 'Email address must be 255 characters or fewer.' });
    }
    if (!phone) {
      return res.status(400).json({ error: 'Phone number is required.' });
    }
    if (phone.length > 30) {
      return res.status(400).json({ error: 'Phone number must be 30 characters or fewer.' });
    }
    if (!course_name) {
      return res.status(400).json({ error: 'Please select a course.' });
    }
    if (course_name.length > 120) {
      return res.status(400).json({ error: 'Course name must be 120 characters or fewer.' });
    }
    if (!ALLOWED_MODES.includes(preferred_mode)) {
      return res.status(400).json({
        error: 'Preferred mode must be Online, Offline, or Hybrid.',
      });
    }

    const result = await pool.query(
      `INSERT INTO course_requests (full_name, email, phone, course_name, preferred_mode, message)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [full_name, email, phone, course_name, preferred_mode, message]
    );

    const createdId = result.rows[0].id;

    // Non-blocking admin email notification (never fails the HTTP 201 response)
    notifyAdmin({
      type: 'course',
      id: createdId,
      data: { full_name, email, phone, course_name, preferred_mode, message },
    }).catch((err) => {
      console.error('Unexpected mailer error:', err.message);
    });

    return res.status(201).json({
      success: true,
      id: createdId,
      message: 'Thank you! Our training coordinator will contact you with batch details soon.',
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
