import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <SeoHead
        title="Privacy Policy – SmartKit"
        description="Understand how SmartKit handles tool inputs, browser APIs, Google Fonts requests, cookies, future advertising readiness, and your privacy choices."
        path="/privacy-policy"
        schemaType="WebPage"
        schemaName="Privacy Policy – SmartKit"
      />

      <header className="mb-10 pb-8 border-b border-slate-800/80">
        <p className="text-sm font-medium text-blue-400 mb-2">Legal</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Privacy Policy</h1>
        <p className="mt-3 text-sm text-slate-400">
          Last updated: {SITE_CONFIG.lastUpdated}
        </p>
        <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          This Privacy Policy describes how SmartKit handles information when you visit our website and use our browser-based tools. It is written to reflect how the current application actually operates in your browser and over the web.
        </p>
      </header>

      <div className="space-y-9 text-sm sm:text-base text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Information We Process &amp; Collect</h2>
          <p className="mb-3">
            SmartKit does not offer user accounts, registration, or logins, and the current application does not include a backend database or server-side API for collecting tool inputs. However, accessing any website involves standard technical data transfer:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-300">
            <li>
              <strong className="text-slate-100">Standard Hosting &amp; Network Logs:</strong> When you load SmartKit, the web hosting provider or infrastructure serving the site may automatically log technical request details such as your IP address, browser type, operating system, referring URL, requested page path, and request timestamp for security, reliability, and operations.
            </li>
            <li>
              <strong className="text-slate-100">Font Requests (Google Fonts):</strong> SmartKit loads typography stylesheets and font files from Google Fonts (<code className="font-mono text-xs text-blue-300">fonts.googleapis.com</code> and <code className="font-mono text-xs text-blue-300">fonts.gstatic.com</code>). When your browser fetches those files, standard HTTP request metadata (such as your IP address and browser user-agent) is transmitted directly to Google.
            </li>
            <li>
              <strong className="text-slate-100">Contact Form Inputs:</strong> When you submit the Contact Us form, your name, email address, subject, and message are sent over HTTPS to our serverless endpoint (<code className="font-mono text-xs text-blue-300">/.netlify/functions/contact</code>) and forwarded via a private Google Apps Script Web App and Gmail to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-blue-400 hover:text-blue-300 underline underline-offset-4"
              >
                {SITE_CONFIG.contactEmail}
              </a>{' '}
              so we can respond to your inquiry. SmartKit does not store submitted messages in an application database.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. How User-Provided Tool Data Is Handled</h2>
          <p className="mb-3">
            All 17 SmartKit tools—including Calculators, Text Tools, Unit Converters, Generators, and Productivity timers—process inputs locally in your browser using client-side JavaScript and React state. Inputs you enter (such as dates, amounts, text passages, lists, URLs, Wi-Fi details for QR codes, or generated passwords) are not sent to any SmartKit application server.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-300">
            <li>
              <strong className="text-slate-100">Password &amp; Random Number Generators:</strong> Values are generated locally using your browser&apos;s built-in <code className="font-mono text-xs text-blue-300">crypto.getRandomValues</code> Web Crypto API.
            </li>
            <li>
              <strong className="text-slate-100">QR Code Generator:</strong> QR code previews and PNG/SVG downloads are rendered locally inside your browser using a bundled library (<code className="font-mono text-xs text-blue-300">qrcode</code>) without sending payloads to external QR APIs.
            </li>
            <li>
              <strong className="text-slate-100">Countdown Timer Audio:</strong> The optional completion chime is synthesized locally via the browser&apos;s Web Audio API.
            </li>
            <li>
              <strong className="text-slate-100">Copy &amp; Download Actions:</strong> Clipboard copying (<code className="font-mono text-xs text-blue-300">navigator.clipboard</code> with a local fallback) and file downloads (local Blob/data URLs) run only when you explicitly click those buttons.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. Cookies &amp; Browser Storage</h2>
          <p>
            SmartKit&apos;s application code does not currently set first-party tracking cookies and does not write user data to <code className="font-mono text-xs text-blue-300">localStorage</code>, <code className="font-mono text-xs text-blue-300">sessionStorage</code>, or <code className="font-mono text-xs text-blue-300">IndexedDB</code>. Tool inputs are held solely in active page memory and are cleared when you click Reset, navigate away from a tool, or close/refresh the browser tab.
          </p>
          <p className="mt-3">
            Note that your browser itself, your hosting provider, or future enabled third-party services (such as advertising or analytics scripts) may use cookies or similar technologies as described below. You can control or block cookies through your browser settings at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Third-Party Services Currently Used</h2>
          <p className="mb-3">
            Based on the current SmartKit codebase, the external services used by the site are:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-300">
            <li>
              <strong className="text-slate-100">Google Fonts:</strong> Used to deliver the display, body, and monospace web fonts (<code className="font-mono text-xs text-blue-300">Plus Jakarta Sans</code>, <code className="font-mono text-xs text-blue-300">DM Sans</code>, and <code className="font-mono text-xs text-blue-300">JetBrains Mono</code>). Google&apos;s handling of font requests is governed by Google&apos;s privacy policy.
            </li>
            <li>
              <strong className="text-slate-100">Google Apps Script &amp; Gmail (Contact Form Only):</strong> Used solely by our server-side contact function to deliver messages submitted through the Contact Us page to our support email address. Tool inputs from the 17 browser-based utilities are never sent to Google Apps Script or Gmail.
            </li>
          </ul>
          <p className="mt-3">
            SmartKit does not currently embed Google Analytics, social media tracking pixels, or external API calls for tool processing.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">5. Advertising &amp; Google AdSense</h2>
          <p>
            At this time, <strong className="text-slate-100">no live Google AdSense script or third-party advertising code is active on SmartKit</strong>. If we apply for and integrate advertising in the future, clearly labeled ads may be introduced in non-intrusive areas of the site.
          </p>
          <p className="mt-3">
            If Google AdSense or another advertising partner is enabled in the future:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-300 mt-2">
            <li>
              Third-party vendors, including Google, may use cookies or device identifiers to serve ads based on a user&apos;s prior visits to this site or other websites.
            </li>
            <li>
              Users will be able to opt out of personalized advertising by visiting{' '}
              <a
                href="https://myadcenter.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline decoration-blue-500/40 underline-offset-4"
              >
                Google My Ad Center
              </a>{' '}
              or adjusting browser cookie and privacy settings.
            </li>
            <li>
              Where required by applicable law (such as in the EEA, UK, or certain US states), consent notices and updated disclosures will be implemented before personalized ads are served.
            </li>
          </ul>
          <p className="mt-3">
            This Privacy Policy should be updated to reflect the specific ad providers, analytics tools, and consent mechanisms enabled before live monetization begins.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">6. Data Security</h2>
          <p>
            Processing tool inputs locally in your browser reduces exposure compared with uploading sensitive text or numbers to remote servers. When SmartKit is deployed over HTTPS, data transferred to load the site itself is encrypted in transit. Because no software or network can guarantee absolute security, please avoid entering highly sensitive secrets or confidential records on shared or untrusted devices.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">7. Data Retention</h2>
          <p>
            SmartKit does not maintain a database of tool inputs or user accounts, so tool data is retained only in your browser&apos;s temporary memory during your active session. Hosting providers and third-party services (such as Google Fonts, Google Apps Script &amp; Gmail for Contact Us submissions, or any future ad services) retain standard technical logs in accordance with their own retention policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">8. Your Rights &amp; Choices</h2>
          <p className="mb-2">
            Depending on your location (for example under GDPR, UK GDPR, CCPA/CPRA, or similar privacy frameworks), you may have rights regarding personal data held by a website or service provider—such as the right to request access, correction, deletion, or restriction of processing, and to opt out of certain uses like personalized advertising.
          </p>
          <p>
            Because SmartKit does not currently store personal profiles or tool inputs on its own servers, most practical controls happen directly in your browser (clearing history/cache, blocking third-party cookies, using content blockers, or resetting individual tools). For requests regarding messages submitted through our Contact Us form, email{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-blue-400 hover:text-blue-300 underline underline-offset-4 break-all"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            . If SmartKit adds accounts, analytics, or advertising in the future, applicable request channels will be provided here.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">9. External Links &amp; Children&apos;s Privacy</h2>
          <p>
            SmartKit may link to third-party websites or resources; we are not responsible for their content or privacy practices. SmartKit is a general-audience utility platform and is not directed to children under 13 (or the minimum age required in your jurisdiction). We do not knowingly collect personal information from children through accounts or forms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy whenever SmartKit introduces new features, third-party integrations, analytics, or advertising services. Changes take effect when posted on this page with an updated &ldquo;Last updated&rdquo; date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">11. Contact Information</h2>
          <p>
            For privacy questions, email{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-blue-400 hover:text-blue-300 underline underline-offset-4 break-all"
            >
              {SITE_CONFIG.contactEmail}
            </a>{' '}
            or visit our{' '}
            <Link to="/contact" className="text-blue-400 hover:text-blue-300 underline underline-offset-4">
              Contact Us
            </Link>{' '}
            page.
          </p>
        </section>
      </div>
    </div>
  );
}
