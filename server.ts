import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const ALLOWED_SERVICES = new Set([
  'Website Development',
  'Business Website',
  'E-commerce Development',
  'Web Application Development',
  'Mobile App Development',
  'UI/UX Design',
  'AI & Business Automation',
  'Branding & Graphic Design',
  'SEO & Website Optimization',
  'Website Maintenance',
  'API Integration',
  'Custom Software Development',
]);

const ALLOWED_BUDGETS = new Set([
  'Under ₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
  'Not decided yet',
]);

const ALLOWED_TIMELINES = new Set([
  'Within 2 weeks',
  '2–4 weeks',
  '1–3 months',
  '3+ months',
  'Flexible / Exploring',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface StoredInquiry {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  expectedTimeline: string;
  privacyConsent: boolean;
  message: string;
}

const recentInquiries: StoredInquiry[] = [];

// Lightweight per-IP rate limiter (max 25 submissions per 15-minute window)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 25;

// Short-window duplicate inquiry guard (prevents accidental double submission within 2 minutes)
const duplicateGuardMap = new Map<string, { referenceId: string; expiresAt: number }>();
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

// Validate optional external webhook URL strictly against SSRF (HTTPS only, no private/loopback/metadata hosts)
function getValidatedWebhookUrl(): string | null {
  const raw = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function resolveStorageDir(): string {
  const customDir = process.env.INQUIRY_DATA_DIR?.trim();
  if (customDir) {
    return path.resolve(customDir);
  }
  return path.resolve(__dirname, 'data');
}

function persistInquiryToFile(inquiry: StoredInquiry): boolean {
  try {
    const dataDir = resolveStorageDir();
    const targetFile = path.resolve(dataDir, 'inquiries.jsonl');
    if (!targetFile.startsWith(dataDir + path.sep)) {
      return false;
    }
    fs.mkdirSync(dataDir, { recursive: true });
    fs.appendFileSync(targetFile, JSON.stringify(inquiry) + '\n', { encoding: 'utf8' });
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char] ?? char);
}

async function sendInquiryNotification(inquiry: StoredInquiry): Promise<boolean> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_NOTIFICATION_EMAIL?.trim();
  const fromEmail = process.env.INQUIRY_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail || !EMAIL_REGEX.test(toEmail) || !EMAIL_REGEX.test(fromEmail)) {
    return false;
  }

  const e = {
    referenceId: escapeHtml(inquiry.referenceId),
    receivedAt: escapeHtml(inquiry.receivedAt),
    fullName: escapeHtml(inquiry.fullName),
    email: escapeHtml(inquiry.email),
    phone: escapeHtml(inquiry.phone),
    company: escapeHtml(inquiry.company || 'Not provided'),
    service: escapeHtml(inquiry.service),
    budget: escapeHtml(inquiry.budget),
    timeline: escapeHtml(inquiry.expectedTimeline),
    message: escapeHtml(inquiry.message).replace(/\n/g, '<br>'),
  };

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'QAZS Website', email: fromEmail },
        to: [{ email: toEmail }],
        replyTo: { email: inquiry.email, name: inquiry.fullName },
        subject: `New QAZS inquiry — ${inquiry.referenceId}`,
        textContent: [
          'A new project inquiry was submitted on the QAZS website.',
          `Reference: ${inquiry.referenceId}`,
          `Received: ${inquiry.receivedAt}`,
          `Name: ${inquiry.fullName}`,
          `Email: ${inquiry.email}`,
          `Mobile: ${inquiry.phone}`,
          `Company: ${inquiry.company || 'Not provided'}`,
          `Service: ${inquiry.service}`,
          `Budget: ${inquiry.budget}`,
          `Timeline: ${inquiry.expectedTimeline}`,
          '',
          'Project details:',
          inquiry.message,
        ].join('\n'),
        htmlContent: `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#142039"><h2>New QAZS project inquiry</h2><p><strong>Reference:</strong> ${e.referenceId}</p><p><strong>Received:</strong> ${e.receivedAt}</p><hr><p><strong>Name:</strong> ${e.fullName}</p><p><strong>Email:</strong> ${e.email}</p><p><strong>Mobile:</strong> ${e.phone}</p><p><strong>Company:</strong> ${e.company}</p><p><strong>Service:</strong> ${e.service}</p><p><strong>Budget:</strong> ${e.budget}</p><p><strong>Timeline:</strong> ${e.timeline}</p><h3>Project details</h3><p>${e.message}</p></body></html>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error('Brevo inquiry notification failed with status:', response.status);
      return false;
    }
    return true;
  } catch {
    console.error('Brevo inquiry notification request failed.');
    return false;
  }
}

async function forwardInquiryToWebhook(inquiry: StoredInquiry): Promise<boolean> {
  const webhookUrl = getValidatedWebhookUrl();
  if (!webhookUrl) return false;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const webhookSecret = process.env.INQUIRY_WEBHOOK_SECRET?.trim();
    if (webhookSecret) {
      headers['X-QAZS-Webhook-Secret'] = webhookSecret;
    }
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(inquiry),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function buildAllowedOrigins(): Set<string> {
  const origins = new Set<string>();
  const appUrl = process.env.APP_URL?.trim();
  if (appUrl) {
    try {
      origins.add(new URL(appUrl).origin);
    } catch {
      // Ignore malformed APP_URL placeholder
    }
  }
  const extra = process.env.ALLOWED_ORIGINS?.split(',') ?? [];
  for (const item of extra) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    try {
      origins.add(new URL(trimmed).origin);
    } catch {
      // Ignore malformed origin entry
    }
  }
  return origins;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  const allowedOrigins = buildAllowedOrigins();

  // Baseline security headers & strict same-origin / allowlisted CORS for /api/*
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

    const origin = req.headers.origin;
    if (origin && req.path.startsWith('/api/')) {
      const requestHost = req.headers['x-forwarded-host'] || req.headers.host;
      let isSameHost = false;
      if (requestHost) {
        try {
          isSameHost = new URL(origin).host === String(requestHost).split(',')[0].trim();
        } catch {
          isSameHost = false;
        }
      }
      if (isSameHost || allowedOrigins.has(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      }
      if (req.method === 'OPTIONS') {
        res.status(204).end();
        return;
      }
    }

    next();
  });

  // Health endpoint (non-sensitive operational check only)
  app.get('/api/health', (_req: Request, res: Response) => {
    const webhookConfigured = Boolean(getValidatedWebhookUrl());
    const customStorageConfigured = Boolean(process.env.INQUIRY_DATA_DIR?.trim());
    res.json({
      status: 'ok',
      service: 'qazs-web',
      storageMode: webhookConfigured
        ? 'webhook+file'
        : customStorageConfigured
          ? 'persistent-volume'
          : 'local-file',
    });
  });

  // Contact inquiry submission endpoint
  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

    // Silent honeypot spam check
    const honeypot = sanitizeText(body.websiteUrl, 120);
    if (honeypot.length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Unable to process this request.',
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 24);
    const company = sanitizeText(body.company, 120);
    const service = sanitizeText(body.service, 80);
    const budget = sanitizeText(body.budget, 60);
    const expectedTimeline = sanitizeText(body.expectedTimeline, 60);
    const privacyConsent = body.privacyConsent === true;
    const message = sanitizeText(body.message, 2500);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = phone.replace(/\\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      fieldErrors.phone = 'Please enter a valid mobile number (10–15 digits).';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please select a valid service option.';
    }
    if (!ALLOWED_BUDGETS.has(budget)) {
      fieldErrors.budget = 'Please select a valid estimated budget range.';
    }
    if (!ALLOWED_TIMELINES.has(expectedTimeline)) {
      fieldErrors.expectedTimeline = 'Please select an expected project timeline.';
    }
    if (!privacyConsent) {
      fieldErrors.privacyConsent = 'Please confirm that you agree to the Privacy Policy.';
    }
    if (message.length < 15) {
      fieldErrors.message = 'Please provide at least 15 characters describing your project.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    // Duplicate submission protection (same email + service + message within 2 minutes)
    const now = Date.now();
    for (const [key, entry] of duplicateGuardMap.entries()) {
      if (now > entry.expiresAt) duplicateGuardMap.delete(key);
    }
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${email}|${service}|${message}`)
      .digest('hex');

    const existingDuplicate = duplicateGuardMap.get(fingerprint);
    if (existingDuplicate && now <= existingDuplicate.expiresAt) {
      res.status(409).json({
        ok: false,
        error: `This inquiry was already received under reference ${existingDuplicate.referenceId}. Please wait a moment before submitting an identical message.`,
      });
      return;
    }

    const referenceId = `QAZS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const record: StoredInquiry = {
      referenceId,
      receivedAt,
      fullName,
      email,
      phone,
      company,
      service,
      budget,
      expectedTimeline,
      privacyConsent,
      message,
    };

    const webhookConfigured = Boolean(getValidatedWebhookUrl());
    const webhookDelivered = webhookConfigured ? await forwardInquiryToWebhook(record) : false;
    const emailDelivered = await sendInquiryNotification(record);
    const fileSaved = persistInquiryToFile(record);

    if (!fileSaved && !webhookDelivered && !emailDelivered) {
      res.status(503).json({
        ok: false,
        error: 'Inquiry delivery is temporarily unavailable. Please try again shortly.',
      });
      return;
    }

    recentInquiries.push(record);
    if (recentInquiries.length > 200) {
      recentInquiries.shift();
    }
    duplicateGuardMap.set(fingerprint, {
      referenceId,
      expiresAt: now + DUPLICATE_WINDOW_MS,
    });

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
    });
  });

  // Return JSON 404 for unknown API routes instead of falling through to SPA HTML
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtmlPath)) {
        res.sendFile(indexHtmlPath);
      } else {
        res.status(404).json({ ok: false, error: 'Frontend bundle not present on API server.' });
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`QAZS server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start QAZS server:', err);
  process.exit(1);
});
