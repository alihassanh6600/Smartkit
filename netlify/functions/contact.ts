declare const process: {
  env: Record<string, string | undefined>;
};

const PRODUCTION_ORIGIN = 'https://smartkitw.netlify.app';
const MAX_BODY_BYTES = 20_000;
const MIN_SECRET_LENGTH = 16;
const UPSTREAM_TIMEOUT_MS = 15_000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const APPS_SCRIPT_PATH_REGEX = /^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;

const LIMITS = {
  nameMin: 1,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 5000,
} as const;

// Best-effort per-instance rate limit (Apps Script CacheService enforces shared limits across instances).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_PER_IP = 5;
const MAX_TRACKED_IPS = 500;
const ipRequestLog = new Map<string, number[]>();

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

interface AppsScriptResponse {
  ok?: unknown;
  id?: unknown;
  code?: unknown;
  error?: unknown;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

function hasHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}

function isAllowedAppsScriptUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'script.google.com' &&
      !parsed.port &&
      !parsed.username &&
      !parsed.password &&
      APPS_SCRIPT_PATH_REGEX.test(parsed.pathname)
    );
  } catch {
    return false;
  }
}

function isAllowedOrigin(req: Request): boolean {
  const originHeader = req.headers.get('origin');
  if (!originHeader) {
    return true;
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return false;
  }

  if (parsedOrigin.origin === PRODUCTION_ORIGIN) {
    return true;
  }

  const forwardedHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const hostHeader = forwardedHost || req.headers.get('host')?.trim();
  if (hostHeader && parsedOrigin.host.toLowerCase() === hostHeader.toLowerCase()) {
    return true;
  }

  if (
    (parsedOrigin.hostname === 'localhost' || parsedOrigin.hostname === '127.0.0.1') &&
    (parsedOrigin.protocol === 'http:' || parsedOrigin.protocol === 'https:')
  ) {
    return true;
  }

  return false;
}

function getClientIp(req: Request): string {
  const netlifyIp = req.headers.get('x-nf-client-connection-ip')?.trim();
  if (netlifyIp) {
    return netlifyIp;
  }
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return 'unknown';
}

function isIpRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (ipRequestLog.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of ipRequestLog.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        ipRequestLog.delete(key);
      } else {
        ipRequestLog.set(key, fresh);
      }
    }
  }

  const existing = (ipRequestLog.get(ip) || []).filter((ts) => ts > cutoff);
  if (existing.length >= RATE_LIMIT_MAX_PER_IP) {
    ipRequestLog.set(ip, existing);
    return true;
  }

  existing.push(now);
  ipRequestLog.set(ip, existing);
  return false;
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return jsonResponse(
      { ok: false, error: 'Method not allowed. Use POST.' },
      405,
      { Allow: 'POST' }
    );
  }

  if (!isAllowedOrigin(req)) {
    return jsonResponse(
      { ok: false, error: 'Origin not allowed.' },
      403
    );
  }

  const contentType = req.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      { ok: false, error: 'Invalid request format. Expected JSON.' },
      415
    );
  }

  const contentLengthHeader = req.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonResponse(
        { ok: false, error: 'Message payload is too large.' },
        413
      );
    }
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return jsonResponse({ ok: false, error: 'Unable to read request body.' }, 400);
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return jsonResponse(
      { ok: false, error: 'Message payload is too large.' },
      413
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return jsonResponse({ ok: false, error: 'Malformed JSON body.' }, 400);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return jsonResponse({ ok: false, error: 'Invalid request payload.' }, 400);
  }

  const payload = parsed as Partial<ContactPayload>;

  // Honeypot spam protection: reject automated submissions that fill the hidden field.
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse({ ok: false, error: 'Unable to process this submission.' }, 400);
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax || hasHeaderInjection(name)) {
    return jsonResponse(
      { ok: false, error: `Please enter a valid name (1–${LIMITS.nameMax} characters).` },
      400
    );
  }

  if (
    email.length === 0 ||
    email.length > LIMITS.emailMax ||
    hasHeaderInjection(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    return jsonResponse(
      { ok: false, error: 'Please enter a valid email address.' },
      400
    );
  }

  if (
    subject.length < LIMITS.subjectMin ||
    subject.length > LIMITS.subjectMax ||
    hasHeaderInjection(subject)
  ) {
    return jsonResponse(
      {
        ok: false,
        error: `Please enter a valid subject (${LIMITS.subjectMin}–${LIMITS.subjectMax} characters).`,
      },
      400
    );
  }

  if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) {
    return jsonResponse(
      {
        ok: false,
        error: `Please enter a message between ${LIMITS.messageMin} and ${LIMITS.messageMax.toLocaleString()} characters.`,
      },
      400
    );
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const scriptSecret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim();

  if (
    !scriptUrl ||
    !scriptSecret ||
    scriptSecret.length < MIN_SECRET_LENGTH ||
    !isAllowedAppsScriptUrl(scriptUrl)
  ) {
    return jsonResponse(
      {
        ok: false,
        error:
          'The online contact service is temporarily unavailable. Please email ahgaming0011@gmail.com directly.',
      },
      503
    );
  }

  const clientIp = getClientIp(req);
  if (clientIp !== 'unknown' && isIpRateLimited(clientIp)) {
    return jsonResponse(
      {
        ok: false,
        error:
          'You have sent several messages recently. Please wait a few minutes before trying again or email ahgaming0011@gmail.com directly.',
      },
      429,
      { 'Retry-After': '600' }
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstreamResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        secret: scriptSecret,
        name,
        email,
        subject,
        message,
        website: '',
      }),
      redirect: 'follow',
      signal: controller.signal,
    });

    if (!upstreamResponse.ok) {
      console.error('Google Apps Script delivery failed with status:', upstreamResponse.status);
      return jsonResponse(
        {
          ok: false,
          error:
            'We could not deliver your message right now. Please try again later or email ahgaming0011@gmail.com directly.',
        },
        502
      );
    }

    let upstreamData: AppsScriptResponse | null = null;
    try {
      upstreamData = (await upstreamResponse.json()) as AppsScriptResponse;
    } catch {
      console.error(
        'Google Apps Script returned a non-JSON response. Verify Web App access is set to Anyone.'
      );
      return jsonResponse(
        {
          ok: false,
          error:
            'Email delivery could not be confirmed. Please try again later or email ahgaming0011@gmail.com directly.',
        },
        502
      );
    }

    if (!upstreamData || upstreamData.ok !== true) {
      const code = typeof upstreamData?.code === 'string' ? upstreamData.code : '';
      if (code === 'RATE_LIMITED') {
        return jsonResponse(
          {
            ok: false,
            error:
              'Too many messages received right now. Please wait a few minutes and try again.',
          },
          429,
          { 'Retry-After': '120' }
        );
      }
      if (code === 'DUPLICATE') {
        return jsonResponse(
          {
            ok: false,
            error:
              'This exact message was just sent. Please wait a few minutes before submitting it again.',
          },
          429
        );
      }
      if (code === 'VALIDATION_ERROR') {
        const messageText =
          typeof upstreamData?.error === 'string'
            ? upstreamData.error
            : 'Please check your message details and try again.';
        return jsonResponse({ ok: false, error: messageText }, 400);
      }
      if (code === 'QUOTA_EXCEEDED') {
        return jsonResponse(
          {
            ok: false,
            error:
              'The contact form has reached its daily limit. Please email ahgaming0011@gmail.com directly.',
          },
          503
        );
      }
      console.error('Google Apps Script rejected contact submission with code:', code || 'unknown');
      return jsonResponse(
        {
          ok: false,
          error:
            'We could not deliver your message right now. Please try again later or email ahgaming0011@gmail.com directly.',
        },
        502
      );
    }

    const messageId = typeof upstreamData.id === 'string' ? upstreamData.id.trim() : '';
    if (!messageId) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Email delivery could not be confirmed. Please try again later or email ahgaming0011@gmail.com directly.',
        },
        502
      );
    }

    return jsonResponse({ ok: true, id: messageId }, 200);
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    console.error(
      isAbort
        ? 'Google Apps Script request timed out.'
        : 'Unexpected error calling Google Apps Script.'
    );
    return jsonResponse(
      {
        ok: false,
        error:
          'We could not deliver your message right now. Please try again later or email ahgaming0011@gmail.com directly.',
      },
      isAbort ? 504 : 502
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
