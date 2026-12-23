/**
 * Central site configuration for SmartKit.
 *
 * `contactFormEndpoint` points to the Netlify serverless contact function
 * that delivers messages securely on the server side.
 */
export const SITE_CONFIG = {
  brandName: 'SmartKit',
  tagline: 'Fast, Free Online Tools in Your Browser.',
  contactEmail: 'ahgaming0011@gmail.com' as string | null,
  contactFormEndpoint: '/.netlify/functions/contact' as string | null,
  lastUpdated: 'December 2026',
} as const;
