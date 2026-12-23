/**
 * SmartKit Contact Form – Google Apps Script Backend
 *
 * Flow:
 *   SmartKit Contact Form -> Netlify Function (proxy) -> This Web App -> Gmail
 *
 * Required Script Property (Project Settings -> Script Properties):
 *   - SHARED_SECRET: Random secret string (minimum 16 characters; 32+ recommended).
 *                    Must match GOOGLE_APPS_SCRIPT_SECRET in Netlify.
 *
 * Optional Script Property:
 *   - RECIPIENT_EMAIL: Destination Gmail address (defaults to ahgaming0011@gmail.com).
 *
 * Deployment settings:
 *   - Type: Web app
 *   - Execute as: Me
 *   - Who has access: Anyone (required so Netlify's server can reach /exec)
 */

var DEFAULT_RECIPIENT_EMAIL = 'ahgaming0011@gmail.com';
var MAX_BODY_CHARS = 20000;
var MIN_SECRET_LENGTH = 16;
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

var LIMITS = {
  nameMin: 1,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 5000,
};

// Lightweight abuse protection using CacheService.
var RATE_LIMITS = {
  maxPerMinute: 15,
  maxPerHour: 60,
  duplicateWindowSeconds: 300,
};

/**
 * Helper you can run once manually from the Apps Script editor to:
 *   1. Trigger and approve the Gmail sending authorization prompt.
 *   2. Verify Script Properties are configured (without logging any secret).
 *   3. Check remaining daily Gmail sending quota.
 */
function authorizeMailSending() {
  var props = PropertiesService.getScriptProperties();
  var secret = (props.getProperty('SHARED_SECRET') || '').trim();
  var recipient = getRecipientEmail_(props);
  var remainingQuota = MailApp.getRemainingDailyQuota();

  console.log('SHARED_SECRET configured: ' + (secret.length >= MIN_SECRET_LENGTH ? 'YES' : 'NO (set at least 16 chars)'));
  console.log('Recipient email valid: ' + (isValidEmail_(recipient) ? recipient : 'INVALID'));
  console.log('Remaining daily MailApp quota: ' + remainingQuota);
}

/**
 * Reject GET requests cleanly without exposing configuration details.
 */
function doGet() {
  return jsonOutput_({
    ok: false,
    code: 'METHOD_NOT_ALLOWED',
    error: 'Method not allowed. Use POST.',
  });
}

/**
 * Handle server-to-server POST requests from the SmartKit Netlify Function.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || typeof e.postData.contents !== 'string') {
      return jsonOutput_({
        ok: false,
        code: 'BAD_REQUEST',
        error: 'Missing request body.',
      });
    }

    var rawBody = e.postData.contents;
    if (rawBody.length > MAX_BODY_CHARS) {
      return jsonOutput_({
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        error: 'Message payload is too large.',
      });
    }

    var payload;
    try {
      payload = JSON.parse(rawBody);
    } catch (parseErr) {
      return jsonOutput_({
        ok: false,
        code: 'BAD_REQUEST',
        error: 'Malformed JSON body.',
      });
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return jsonOutput_({
        ok: false,
        code: 'BAD_REQUEST',
        error: 'Invalid request payload.',
      });
    }

    // Fail closed if SHARED_SECRET is missing or too short.
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = (props.getProperty('SHARED_SECRET') || '').trim();
    if (expectedSecret.length < MIN_SECRET_LENGTH) {
      console.error('SHARED_SECRET Script Property is missing or shorter than ' + MIN_SECRET_LENGTH + ' characters.');
      return jsonOutput_({
        ok: false,
        code: 'SERVICE_UNAVAILABLE',
        error: 'Contact email service is not configured.',
      });
    }

    var providedSecret = typeof payload.secret === 'string' ? payload.secret.trim() : '';
    if (!providedSecret || !constantTimeEquals_(providedSecret, expectedSecret)) {
      return jsonOutput_({
        ok: false,
        code: 'UNAUTHORIZED',
        error: 'Unauthorized request.',
      });
    }

    // Defense-in-depth honeypot check.
    if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
      return jsonOutput_({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Unable to process this submission.',
      });
    }

    var name = typeof payload.name === 'string' ? payload.name.trim() : '';
    var email = typeof payload.email === 'string' ? payload.email.trim() : '';
    var subject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
    var message = typeof payload.message === 'string' ? payload.message.trim() : '';

    if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax || hasHeaderInjection_(name)) {
      return jsonOutput_({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter a valid name (1-' + LIMITS.nameMax + ' characters).',
      });
    }

    if (!isValidEmail_(email)) {
      return jsonOutput_({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter a valid email address.',
      });
    }

    if (subject.length < LIMITS.subjectMin || subject.length > LIMITS.subjectMax || hasHeaderInjection_(subject)) {
      return jsonOutput_({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter a valid subject (' + LIMITS.subjectMin + '-' + LIMITS.subjectMax + ' characters).',
      });
    }

    if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) {
      return jsonOutput_({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter a message between ' + LIMITS.messageMin + ' and ' + LIMITS.messageMax + ' characters.',
      });
    }

    // Recipient is strictly controlled by Script Properties (default: ahgaming0011@gmail.com)
    // so incoming requests can never redirect emails to arbitrary addresses.
    var recipient = getRecipientEmail_(props);
    if (!isValidEmail_(recipient)) {
      console.error('Configured recipient email is invalid.');
      return jsonOutput_({
        ok: false,
        code: 'SERVICE_UNAVAILABLE',
        error: 'Contact email service is not configured.',
      });
    }

    // Serialize rate-limit check, duplicate suppression, and quota check.
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) {
      return jsonOutput_({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many requests at once. Please try again shortly.',
      });
    }

    try {
      var remainingQuota = MailApp.getRemainingDailyQuota();
      if (remainingQuota <= 0) {
        console.error('MailApp daily quota exhausted.');
        return jsonOutput_({
          ok: false,
          code: 'QUOTA_EXCEEDED',
          error: 'Daily email limit reached. Please email ahgaming0011@gmail.com directly.',
        });
      }

      var cache = CacheService.getScriptCache();
      var now = new Date();
      var minuteKey = 'rl_m_' + Math.floor(now.getTime() / 60000);
      var hourKey = 'rl_h_' + Math.floor(now.getTime() / 3600000);
      var dupHash = sha256Hex_(email.toLowerCase() + '\n' + subject + '\n' + message);
      var dupKey = 'dup_' + dupHash;

      var minuteCount = Number(cache.get(minuteKey) || '0');
      var hourCount = Number(cache.get(hourKey) || '0');
      if (minuteCount >= RATE_LIMITS.maxPerMinute || hourCount >= RATE_LIMITS.maxPerHour) {
        return jsonOutput_({
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Too many messages received right now. Please wait a few minutes and try again.',
        });
      }

      if (cache.get(dupKey)) {
        return jsonOutput_({
          ok: false,
          code: 'DUPLICATE',
          error: 'This exact message was just sent. Please wait a few minutes before submitting it again.',
        });
      }

      var emailSubject = '[SmartKit Contact] ' + subject;
      var submittedAt = now.toISOString();

      var plainTextBody = [
        'New message from the SmartKit Contact form',
        '------------------------------------------',
        'Name: ' + name,
        'Email: ' + email,
        'Subject: ' + subject,
        'Submitted: ' + submittedAt,
        '',
        'Message:',
        message,
      ].join('\n');

      var htmlBody = [
        '<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">',
        '<h2 style="margin: 0 0 12px; font-size: 18px;">New message from SmartKit</h2>',
        '<p style="margin: 4px 0;"><strong>Name:</strong> ' + escapeHtml_(name) + '</p>',
        '<p style="margin: 4px 0;"><strong>Email:</strong> ' + escapeHtml_(email) + '</p>',
        '<p style="margin: 4px 0;"><strong>Subject:</strong> ' + escapeHtml_(subject) + '</p>',
        '<p style="margin: 4px 0; color: #475569; font-size: 12px;"><strong>Submitted:</strong> ' + escapeHtml_(submittedAt) + '</p>',
        '<hr style="margin: 16px 0; border: 0; border-top: 1px solid #cbd5e1;" />',
        '<p style="margin: 0; white-space: pre-wrap;">' + escapeHtml_(message) + '</p>',
        '</div>',
      ].join('');

      MailApp.sendEmail({
        to: recipient,
        replyTo: email,
        name: 'SmartKit Contact Form',
        subject: emailSubject,
        body: plainTextBody,
        htmlBody: htmlBody,
      });

      // Record counters only after MailApp accepts the message.
      cache.put(minuteKey, String(minuteCount + 1), 120);
      cache.put(hourKey, String(hourCount + 1), 3720);
      cache.put(dupKey, '1', RATE_LIMITS.duplicateWindowSeconds);

      var submissionId = Utilities.getUuid();
      return jsonOutput_({
        ok: true,
        id: submissionId,
      });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    console.error('Failed to process contact submission: ' + (err && err.message ? err.message : 'unknown error'));
    return jsonOutput_({
      ok: false,
      code: 'DELIVERY_FAILED',
      error: 'Unable to send your message right now. Please try again later or email ahgaming0011@gmail.com directly.',
    });
  }
}

function getRecipientEmail_(props) {
  var configured = (props.getProperty('RECIPIENT_EMAIL') || '').trim();
  return configured || DEFAULT_RECIPIENT_EMAIL;
}

function hasHeaderInjection_(value) {
  return /[\r\n]/.test(value);
}

function isValidEmail_(value) {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    value.length <= LIMITS.emailMax &&
    !hasHeaderInjection_(value) &&
    EMAIL_REGEX.test(value)
  );
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function constantTimeEquals_(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') {
    return false;
  }
  var len = Math.max(a.length, b.length);
  var mismatch = a.length ^ b.length;
  for (var i = 0; i < len; i++) {
    var ca = i < a.length ? a.charCodeAt(i) : 0;
    var cb = i < b.length ? b.charCodeAt(i) : 0;
    mismatch |= ca ^ cb;
  }
  return mismatch === 0;
}

function sha256Hex_(input) {
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input, Utilities.Charset.UTF_8);
  var hex = '';
  for (var i = 0; i < digest.length; i++) {
    var byteVal = digest[i] < 0 ? digest[i] + 256 : digest[i];
    var part = byteVal.toString(16);
    hex += part.length === 1 ? '0' + part : part;
  }
  return hex;
}

function jsonOutput_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
