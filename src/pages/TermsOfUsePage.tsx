import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';

export function TermsOfUsePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <SeoHead
        title="Terms & Conditions – SmartKit"
        description="Read SmartKit's Terms & Conditions covering acceptable use, tool accuracy limitations, intellectual property, availability, and liability."
        path="/terms-and-conditions"
        schemaType="WebPage"
        schemaName="Terms & Conditions – SmartKit"
      />

      <header className="mb-10 pb-8 border-b border-slate-800/80">
        <p className="text-sm font-medium text-blue-400 mb-2">Legal</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Last updated: {SITE_CONFIG.lastUpdated}
        </p>
        <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          These Terms &amp; Conditions govern your access to and use of the SmartKit website and all online tools offered through it. By using SmartKit, you agree to these terms.
        </p>
      </header>

      <div className="space-y-9 text-sm sm:text-base text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
          <p>
            By accessing, browsing, or using SmartKit, you confirm that you have read and agree to comply with these Terms &amp; Conditions and our{' '}
            <Link to="/privacy-policy" className="text-blue-400 hover:text-blue-300 underline decoration-blue-500/40 underline-offset-4">
              Privacy Policy
            </Link>
            . If you do not agree with any part of these terms, please stop using the website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. Acceptable Use</h2>
          <p className="mb-3">
            You may use SmartKit for lawful personal, educational, and business purposes. When using the website, you agree not to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-300">
            <li>Use SmartKit for any unlawful, fraudulent, harmful, or abusive purpose.</li>
            <li>Attempt to disrupt, overload, probe, or interfere with the security or availability of the website or its hosting infrastructure.</li>
            <li>Scrape, mirror, or redistribute the SmartKit interface or source code as a competing product without permission.</li>
            <li>Misrepresent generated QR codes, text, or calculations in a way that misleads or harms others.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. Website &amp; Tool Usage Conditions</h2>
          <p>
            SmartKit provides free browser-based utilities across five categories: Calculators, Text Tools, Converters, Generators, and Productivity tools. No account or registration is required. You are responsible for the content you enter into any tool, how you store or share exported files (such as text files, CSV lap exports, or QR images), and ensuring your device and browser are secure when generating sensitive items such as passwords.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Accuracy Limitations &amp; Disclaimers</h2>
          <p className="mb-3">
            Although SmartKit tools are built using standard formulas and tested for everyday reliability, all outputs are provided for general informational convenience only:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-300">
            <li>
              <strong className="text-slate-100">Health Tools (BMI Calculator):</strong> Results are general screening estimates for adults and are not medical advice, diagnoses, or substitutes for consultation with a qualified healthcare professional.
            </li>
            <li>
              <strong className="text-slate-100">Tax &amp; Pricing Tools (GST, Discount, Percentage):</strong> Outputs do not constitute tax, accounting, legal, or financial advice. Tax rules, rounding conventions, and regulations vary by jurisdiction—always verify official figures before invoicing or filing.
            </li>
            <li>
              <strong className="text-slate-100">Unit Converters &amp; Date/Age Calculations:</strong> Floating-point rounding, leap years, time zones, and regional definitions can affect precision in specialized contexts.
            </li>
            <li>
              <strong className="text-slate-100">Generators &amp; Timers:</strong> Generated QR codes should be test-scanned before printing or publishing. Timer accuracy and audio alerts depend on your browser tab policies, device hardware, and system sound settings.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">5. Intellectual Property</h2>
          <p>
            The SmartKit name, logo mark, interface design, layout, written content, and original tool implementations are protected by applicable intellectual property laws and remain the property of SmartKit&apos;s operator. Content you enter into the tools—and outputs you generate such as converted text, unique lists, CSV exports, passwords, or QR code images—remain yours to use, subject to applicable law and third-party rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">6. Service Availability &amp; Changes</h2>
          <p>
            SmartKit is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We do not guarantee uninterrupted, error-free, or permanent availability of the website or any specific tool. We may add, modify, suspend, or discontinue features, tools, or layout elements—including future advertising placements—at any time without prior notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, SmartKit and its operator shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages—including loss of data, revenue, profits, or business opportunities—arising from or related to your use of, inability to use, or reliance on any tool, calculation, generated output, or content on this website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">8. Third-Party Links &amp; Advertising</h2>
          <p>
            SmartKit may display links to external sites and may display clearly labeled third-party advertising in the future. We do not control or endorse third-party websites, products, or advertisements, and any interaction with third parties is solely between you and that third party under their respective terms and privacy policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">9. Changes to These Terms</h2>
          <p>
            We may revise these Terms &amp; Conditions from time to time to reflect updates to SmartKit, legal requirements, or new services. Revised terms will be posted on this page with an updated &ldquo;Last updated&rdquo; date. Your continued use of SmartKit after changes are posted constitutes acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">10. Contact Information</h2>
          <p>
            If you have questions about these Terms &amp; Conditions, email{' '}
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
