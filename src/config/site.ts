/**
 * Central site configuration for SmartKit.
 *
 * Manual setup required before production launch:
 * - Replace `contactFormEndpoint` with a real HTTPS form endpoint (e.g. backend API
 *   or form-handling service) if server-side form submission is added in the future.
 */
export const SITE_CONFIG = {
  brandName: 'SmartKit',
  tagline: 'Fast, Free Online Tools in Your Browser.',
  contactEmail: 'ahgaming0011@gmail.com' as string | null,
  contactFormEndpoint: null as string | null,
  lastUpdated: 'December 2026',
} as const;
