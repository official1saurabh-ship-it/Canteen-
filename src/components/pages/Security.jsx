import { Lock } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

export default function Security() {
  return (
    <LegalLayout title="Security" badge="Trust">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg text-xs text-gray-500 mb-8 border border-gray-100">
        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
        Last updated: June 1, 2026
      </div>

      <h2>1. Our Commitment to Security</h2>
      <p>
        At CanteenPro, security is foundational to everything we build. We
        employ industry-leading practices to protect your data, maintain
        platform integrity, and ensure your canteen operations run safely.
      </p>

      <h2>2. Data Encryption</h2>
      <ul>
        <li>
          <strong>In Transit:</strong> All data transmitted between your devices
          and our servers is encrypted using TLS 1.3 protocol.
        </li>
        <li>
          <strong>At Rest:</strong> Sensitive data stored on our servers is
          encrypted using AES-256 encryption standards.
        </li>
        <li>
          <strong>Backup Encryption:</strong> All database backups are encrypted
          before being stored in secure off-site locations.
        </li>
      </ul>

      <h2>3. Access Control</h2>
      <ul>
        <li>
          Role-based access control (RBAC) ensures users can only access data
          and features relevant to their role.
        </li>
        <li>
          Multi-factor authentication (MFA) is available for all accounts and
          required for administrator access.
        </li>
        <li>
          Session management with automatic timeout after periods of inactivity.
        </li>
        <li>
          Regular access reviews and audit logs for all account activity.
        </li>
      </ul>

      <h2>4. Infrastructure Security</h2>
      <ul>
        <li>
          Our platform is hosted on SOC 2-compliant cloud infrastructure
          provided by AWS.
        </li>
        <li>
          Network firewalls, intrusion detection systems, and DDoS protection
          are in place at all times.
        </li>
        <li>
          Regular vulnerability assessments and penetration tests are conducted
          by independent third-party security firms.
        </li>
      </ul>

      <h2>5. Application Security</h2>
      <ul>
        <li>
          All code undergoes security review and automated vulnerability
          scanning before deployment.
        </li>
        <li>
          Input validation and output encoding to prevent injection attacks
          (SQLi, XSS, etc.).
        </li>
        <li>
          Regular dependency audits to identify and patch known vulnerabilities.
        </li>
        <li>
          Secure software development lifecycle (SDLC) practices are followed.
        </li>
      </ul>

      <h2>6. Compliance & Certifications</h2>
      <ul>
        <li>GDPR compliant for European Union users.</li>
        <li>SOC 2 Type II certification in progress.</li>
        <li>ISO 27001 compliant security management practices.</li>
        <li>PCI DSS compliant payment processing via our payment partners.</li>
      </ul>

      <h2>7. Incident Response</h2>
      <p>
        We have a documented incident response plan that includes timely
        detection, containment, eradication, and recovery. In the event of a
        security breach, affected users will be notified within 72 hours.
      </p>

      <h2>8. Responsible Disclosure</h2>
      <p>
        If you discover a security vulnerability, please report it to us at
        security@canteenpro.com. We practice responsible disclosure and will
        acknowledge receipt within 48 hours.
      </p>

      <h2>9. Contact</h2>
      <p>
        For security-related inquiries, contact our security team.
      </p>

      <div className="mt-8 p-5 bg-bg-accent rounded-2xl border border-primary/10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <Lock size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-dark mb-0.5">
              Report a Vulnerability
            </p>
            <p className="text-sm text-gray-600">
              Email us at{' '}
              <a href="mailto:security@canteenpro.com" className="text-primary font-medium hover:underline">
                security@canteenpro.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </LegalLayout>
  )
}
