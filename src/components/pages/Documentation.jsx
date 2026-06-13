import { ExternalLink, BookText, Settings, Users, BarChart3, CreditCard } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const sections = [
  {
    icon: BookText,
    title: 'Getting Started Guide',
    desc: 'Step-by-step walkthrough from signup to your first live order.',
    links: ['Quick Start Guide', 'Account Setup', 'Creating Your Menu', 'Going Live'],
  },
  {
    icon: Settings,
    title: 'Platform Configuration',
    desc: 'Configure your canteen settings, roles, and integrations.',
    links: ['General Settings', 'Staff Roles & Permissions', 'Payment Gateway Setup', 'Integration Guides'],
  },
  {
    icon: Users,
    title: 'User Management',
    desc: 'Manage customers, staff, and their access across locations.',
    links: ['Adding Users', 'Role Management', 'Customer Profiles', 'Multi-Location Setup'],
  },
  {
    icon: BarChart3,
    title: 'Reports & Analytics',
    desc: 'Understand your data with detailed reports and dashboards.',
    links: ['Sales Reports', 'Inventory Reports', 'Custom Dashboards', 'Exporting Data'],
  },
  {
    icon: CreditCard,
    title: 'Billing & Payments',
    desc: 'Manage subscriptions, invoices, and payment methods.',
    links: ['Subscription Plans', 'Invoice History', 'Payment Methods', 'Refund Policy'],
  },
]

export default function Documentation() {
  return (
    <LegalLayout title="Documentation">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          This page connects to our backend documentation server.{' '}
          <a
            href="https://docs.canteenpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend documentation
          </a>
        </p>
      </div>

      <p className="text-gray-600 mb-10">
        Comprehensive guides and references to help you get the most out of
        CanteenPro. Browse by category below.
      </p>

      <div className="space-y-8">
        {sections.map((section) => (
          <div
            key={section.title}
            className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <section.icon size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-text-dark">{section.title}</h3>
                <p className="text-sm text-gray-500">{section.desc}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {section.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-all"
                >
                  <span className="w-1.5 h-1.5 bg-primary/60 rounded-full shrink-0" />
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
        <p className="text-sm text-gray-600 mb-3">Browse full documentation on our backend server</p>
        <a
          href="https://docs.canteenpro.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Open Backend Docs <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
