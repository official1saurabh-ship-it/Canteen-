import { Shield } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

export default function GDPR() {
  return (
    <LegalLayout title="GDPR Compliance" badge="Legal">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg text-xs text-gray-500 mb-8 border border-gray-100">
        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
        Last updated: June 1, 2026
      </div>

      <h2>1. Overview</h2>
      <p>
        CanteenPro is committed to protecting the privacy and data rights of
        individuals within the European Union (EU) and European Economic Area
        (EEA). This page outlines our compliance with the General Data
        Protection Regulation (GDPR).
      </p>

      <h2>2. Data Controller</h2>
      <p>
        CanteenPro acts as the data controller for the personal information we
        collect. Our registered address is 3rd Floor, Office No-624/20A,
        Kotwali Rd, Matiyaari, Chinhat, Lucknow, Uttar Pradesh-226028.
      </p>

      <h2>3. Legal Basis for Processing</h2>
      <p>We process personal data under the following legal bases:</p>
      <ul>
        <li>
          <strong>Consent:</strong> When you have given clear consent for us to
          process your data for a specific purpose.
        </li>
        <li>
          <strong>Contract:</strong> When processing is necessary to fulfill our
          contractual obligations to you.
        </li>
        <li>
          <strong>Legal Obligation:</strong> When we need to comply with legal
          requirements.
        </li>
        <li>
          <strong>Legitimate Interests:</strong> When processing is necessary
          for our legitimate business interests and does not override your
          rights.
        </li>
      </ul>

      <h2>4. Your GDPR Rights</h2>
      <p>Under GDPR, you have the following rights:</p>
      <ul>
        <li>
          <strong>Right to Access:</strong> Request a copy of the personal data
          we hold about you.
        </li>
        <li>
          <strong>Right to Rectification:</strong> Request correction of
          inaccurate or incomplete data.
        </li>
        <li>
          <strong>Right to Erasure:</strong> Request deletion of your data
          ("right to be forgotten").
        </li>
        <li>
          <strong>Right to Restrict Processing:</strong> Request limitation of
          how we use your data.
        </li>
        <li>
          <strong>Right to Data Portability:</strong> Request transfer of your
          data to another service provider.
        </li>
        <li>
          <strong>Right to Object:</strong> Object to processing based on
          legitimate interests or direct marketing.
        </li>
      </ul>

      <h2>5. Data Transfers</h2>
      <p>
        Your data may be transferred to and processed in countries outside the
        EU/EEA. We ensure appropriate safeguards are in place, including
        Standard Contractual Clauses (SCCs), to protect your data.
      </p>

      <h2>6. Data Retention</h2>
      <p>
        We retain personal data only as long as necessary for the purposes for
        which it was collected, or as required by law. You can request deletion
        at any time.
      </p>

      <h2>7. Data Protection Officer</h2>
      <p>
        We have appointed a Data Protection Officer (DPO) who can be contacted
        at dpo@canteenpro.com for any GDPR-related inquiries.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you believe your data protection rights have been violated, you have
        the right to lodge a complaint with your local supervisory authority.
      </p>

      <h2>9. Contact</h2>
      <p>
        For GDPR-related inquiries, contact our DPO.
      </p>

      <div className="mt-8 p-5 bg-bg-accent rounded-2xl border border-primary/10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <Shield size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-dark mb-0.5">
              Data Protection Officer
            </p>
            <p className="text-sm text-gray-600">
              Email us at{' '}
              <a href="mailto:dpo@canteenpro.com" className="text-primary font-medium hover:underline">
                dpo@canteenpro.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </LegalLayout>
  )
}
