import { ExternalLink, Handshake, Globe, BarChart3, Headphones } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const tiers = [
  { icon: Handshake, title: 'Technology Partners', desc: 'Integrate your platform with CanteenPro and reach thousands of canteens.', perks: ['API access', 'Joint marketing', 'Co-branded materials'] },
  { icon: Globe, title: 'Implementation Partners', desc: 'Help clients deploy and optimize CanteenPro for their operations.', perks: ['Certification', 'Lead sharing', 'Dedicated support'] },
  { icon: BarChart3, title: 'Reseller Partners', desc: 'Resell CanteenPro to your network with competitive margins.', perks: ['Wholesale pricing', 'Sales enablement', 'Partner portal'] },
  { icon: Headphones, title: 'Affiliate Program', desc: 'Earn commissions by referring customers to CanteenPro.', perks: ['Recurring commissions', 'Tracking dashboard', 'Marketing assets'] },
]

export default function PartnersPage() {
  return (
    <LegalLayout title="Partners">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          Partner applications are managed on our backend.{' '}
          <a
            href="https://partners.canteenpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend partner portal
          </a>
        </p>
      </div>

      <p className="text-gray-600 mb-8">
        Grow your business by partnering with CanteenPro. Choose the program that fits you best.
      </p>

      <div className="space-y-5">
        {tiers.map((tier) => (
          <div
            key={tier.title}
            className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-primary/20 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <tier.icon size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-text-dark">{tier.title}</h3>
                <p className="text-sm text-gray-500">{tier.desc}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {tier.perks.map((perk) => (
                <span key={perk} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full">
                  {perk}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
        <p className="text-sm text-gray-600 mb-3">Apply to become a partner on our backend portal</p>
        <a
          href="https://partners.canteenpro.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Open Backend Partner Portal <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
