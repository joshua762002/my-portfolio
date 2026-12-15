import { randomUUID } from 'node:crypto';
import { Router, type Request } from 'express';
import { sendContactEmail } from '../lib/mailer.js';
import { saveInquiry } from '../lib/storage.js';
import type { ApiErrorResponse, ContactInquiry, ContactPayload } from '../types.js';

export const contactRouter = Router();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function validateContactBody(body: unknown): {
  valid: boolean;
  data?: ContactPayload;
  fieldErrors?: ApiErrorResponse['fieldErrors'];
} {
  if (!body || typeof body !== 'object') {
    return { valid: false };
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const subject = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  const fieldErrors: NonNullable<ApiErrorResponse['fieldErrors']> = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = 'Name must be between 2 and 100 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    fieldErrors.email = 'Please provide a valid email address.';
  }
  if (subject.length > 120) {
    fieldErrors.subject = 'Subject must be 120 characters or fewer.';
  }
  if (message.length < 10 || message.length > 2000) {
    fieldErrors.message = 'Message must be between 10 and 2000 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    data: { name, email, subject, message },
  };
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

contactRouter.post('/', async (req, res, next) => {
  try {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes before sending another message.',
      } satisfies ApiErrorResponse);
      return;
    }

    const validation = validateContactBody(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted form fields.',
        fieldErrors: validation.fieldErrors,
      } satisfies ApiErrorResponse);
      return;
    }

    const mailResult = await sendContactEmail(validation.data).catch((err: unknown) => {
      console.error('SMTP delivery error:', err);
      return {
        emailed: false,
        reason: 'Email delivery failed; saved inquiry locally instead.',
      };
    });

    const inquiry: ContactInquiry = {
      id: randomUUID(),
      ...validation.data,
      receivedAt: new Date().toISOString(),
      emailed: mailResult.emailed,
    };

    await saveInquiry(inquiry);

    res.status(201).json({
      ok: true,
      id: inquiry.id,
      receivedAt: inquiry.receivedAt,
      saved: true,
      emailed: mailResult.emailed,
      notice: mailResult.emailed
        ? 'Your message was saved and emailed to Joshua.'
        : 'Your inquiry was saved on the API server (SMTP email is not configured yet).',
    });
  } catch (err) {
    next(err);
  }
});
