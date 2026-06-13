import { Mail } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" badge="Legal">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg text-xs text-gray-500 mb-8 border border-gray-100">
        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
        Last updated: June 1, 2026
      </div>

      <h2>1. Introduction</h2>
      <p>
        CanteenPro ("we," "our," or "us") is committed to protecting your
        privacy. This Privacy Policy explains how we collect, use, disclose, and
        safeguard your information when you use our canteen management platform.
      </p>
      <p>
        By using the platform, you agree to the collection and use of
        information in accordance with this policy.
      </p>

      <h2>2. Information We Collect</h2>
      <p>We may collect the following types of information:</p>
      <ul>
        <li>
          <strong>Personal Information:</strong> Name, email address, phone
          number, and institution details when you register.
        </li>
        <li>
          <strong>Usage Data:</strong> Information about how you use our
          platform, including order history, menu preferences, and login
          activity.
        </li>
        <li>
          <strong>Device Information:</strong> IP address, browser type, and
          operating system for analytics and security purposes.
        </li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>We use the collected information for the following purposes:</p>
      <ul>
        <li>To provide, maintain, and improve our canteen management services.</li>
        <li>To process transactions and generate reports.</li>
        <li>To send updates, security alerts, and support communications.</li>
        <li>To detect, prevent, and address technical issues and fraud.</li>
      </ul>

      <h2>4. Data Sharing and Disclosure</h2>
      <p>
        We do not sell your personal information. We may share data only in the
        following circumstances:
      </p>
      <ul>
        <li>With your consent or at your direction.</li>
        <li>With service providers who assist in operating our platform.</li>
        <li>To comply with legal obligations or protect our rights.</li>
      </ul>

      <h2>5. Data Security</h2>
      <p>
        We implement industry-standard security measures including encryption,
        access controls, and regular security audits to protect your data.
        However, no method of transmission over the Internet is 100% secure.
      </p>

      <h2>6. Data Retention</h2>
      <p>
        We retain your personal information only as long as necessary to fulfill
        the purposes outlined in this policy. You may request deletion of your
        data at any time.
      </p>

      <h2>7. Your Rights</h2>
      <p>
        Depending on your jurisdiction, you may have the right to access,
        correct, delete, or port your personal data. To exercise these rights,
        contact us at privacy@canteenpro.com.
      </p>

      <h2>8. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you
        of any changes by posting the new policy on this page and updating the
        "Last updated" date.
      </p>

      <h2>9. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us.
      </p>

      <div className="mt-8 p-5 bg-bg-accent rounded-2xl border border-primary/10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <Mail size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-dark mb-0.5">
              Privacy Concerns?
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
