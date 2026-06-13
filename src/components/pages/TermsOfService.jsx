import { Mail } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

export default function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service" badge="Legal">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg text-xs text-gray-500 mb-8 border border-gray-100">
        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
        Last updated: June 1, 2026
      </div>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing or using the CanteenPro platform, you agree to be bound by
        these Terms of Service. If you do not agree, you may not use the
        platform.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        CanteenPro provides a cloud-based canteen management platform that
        includes digital ordering, menu management, inventory tracking, billing,
        analytics, and related features for educational institutions, offices,
        and food service providers.
      </p>

      <h2>3. User Responsibilities</h2>
      <ul>
        <li>Provide accurate and complete registration information.</li>
        <li>Maintain the confidentiality of your account credentials.</li>
        <li>
          Use the platform in compliance with all applicable laws and
          regulations.
        </li>
        <li>
          Not engage in any activity that disrupts or interferes with the
          platform.
        </li>
      </ul>

      <h2>4. Account Registration</h2>
      <p>
        You must create an account to use our services. You are responsible for
        all activities that occur under your account. Notify us immediately of
        any unauthorized use.
      </p>

      <h2>5. Payment Terms</h2>
      <p>
        Paid plans are billed in advance on a monthly or annual basis. All fees
        are non-refundable except as expressly stated in our refund policy. We
        reserve the right to change pricing with 30 days' notice.
      </p>

      <h2>6. Intellectual Property</h2>
      <p>
        The platform, including its code, design, and content, is owned by
        CanteenPro and protected by intellectual property laws. You may not
        copy, modify, or distribute any part of the platform without our
        written consent.
      </p>

      <h2>7. Limitation of Liability</h2>
      <p>
        CanteenPro shall not be liable for any indirect, incidental, special,
        consequential, or punitive damages arising from your use of the
        platform. Our total liability is limited to the amount you paid us
        during the 12 months preceding the claim.
      </p>

      <h2>8. Termination</h2>
      <p>
        We reserve the right to suspend or terminate your access to the platform
        for violation of these terms. You may terminate your account at any time
        by contacting our support team.
      </p>

      <h2>9. Governing Law</h2>
      <p>
        These terms shall be governed by and construed in accordance with the
        laws of India. Any disputes shall be resolved in the courts of Lucknow,
        Uttar Pradesh.
      </p>

      <h2>10. Contact</h2>
      <p>
        For questions about these terms, contact us.
      </p>

      <div className="mt-8 p-5 bg-bg-accent rounded-2xl border border-primary/10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <Mail size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-dark mb-0.5">
              Legal Inquiries
            </p>
            <p className="text-sm text-gray-600">
              Email us at{' '}
              <a href="mailto:legal@canteenpro.com" className="text-primary font-medium hover:underline">
                legal@canteenpro.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </LegalLayout>
  )
}
