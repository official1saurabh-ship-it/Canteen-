import LegalLayout from '../shared/LegalLayout'

export default function CookiePolicy() {
  return (
    <LegalLayout title="Cookie Policy" badge="Legal">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg text-xs text-gray-500 mb-8 border border-gray-100">
        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
        Last updated: June 1, 2026
      </div>

      <h2>1. What Are Cookies</h2>
      <p>
        Cookies are small text files stored on your device when you visit a
        website. They help us remember your preferences, improve your
        experience, and analyze platform usage.
      </p>

      <h2>2. How We Use Cookies</h2>
      <p>We use the following types of cookies on our platform:</p>
      <ul>
        <li>
          <strong>Essential Cookies:</strong> Required for the platform to
          function properly, including authentication and session management.
        </li>
        <li>
          <strong>Preference Cookies:</strong> Remember your settings,
          language, and display preferences.
        </li>
        <li>
          <strong>Analytics Cookies:</strong> Help us understand how users
          interact with the platform so we can improve its performance.
        </li>
        <li>
          <strong>Functional Cookies:</strong> Enable enhanced features like
          personalized menu recommendations.
        </li>
      </ul>

      <h2>3. Third-Party Cookies</h2>
      <p>
        We may use third-party services such as Google Analytics and payment
        processors that set their own cookies. These third parties have their
        own cookie policies, which we recommend you review.
      </p>

      <h2>4. Managing Cookies</h2>
      <p>
        Most browsers allow you to control cookies through their settings. You
        can choose to disable cookies, but this may affect the functionality of
        our platform. To manage cookies:
      </p>
      <ul>
        <li>
          Chrome: Settings &rarr; Privacy and Security &rarr; Cookies and other
          site data
        </li>
        <li>
          Firefox: Options &rarr; Privacy & Security &rarr; Cookies and Site
          Data
        </li>
        <li>
          Safari: Preferences &rarr; Privacy &rarr; Cookies and website data
        </li>
        <li>
          Edge: Settings &rarr; Cookies and site permissions &rarr; Cookies
        </li>
      </ul>

      <h2>5. Updates to This Policy</h2>
      <p>
        We may update this Cookie Policy periodically. Changes will be posted
        on this page with an updated revision date.
      </p>

      <h2>6. Contact</h2>
      <p>
        If you have questions about our use of cookies, email us.
      </p>

      <div className="mt-8 p-5 bg-bg-accent rounded-2xl border border-primary/10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-text-dark mb-0.5">
              Cookie Questions?
            </p>
            <p className="text-sm text-gray-600">
              Email us at{' '}
              <a href="mailto:privacy@canteenpro.com" className="text-primary font-medium hover:underline">
                privacy@canteenpro.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </LegalLayout>
  )
}
