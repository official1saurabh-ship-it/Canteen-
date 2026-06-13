import { Search, BookOpen, MessageCircle, LifeBuoy, ExternalLink, ArrowRight } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const categories = [
  {
    icon: BookOpen,
    title: 'Getting Started',
    desc: 'Learn the basics of setting up and running your canteen on CanteenPro.',
    gradient: 'from-primary to-secondary',
    articles: ['Platform Overview', 'Creating Your First Menu', 'Adding Staff Members', 'Setting Up Payment Methods'],
  },
  {
    icon: MessageCircle,
    title: 'Order Management',
    desc: 'Everything about handling orders, tokens, and deliveries.',
    gradient: 'from-dark-primary to-darker',
    articles: ['Processing Orders', 'Understanding Order Status', 'Managing Tokens', 'Handling Refunds'],
  },
  {
    icon: LifeBuoy,
    title: 'Troubleshooting',
    desc: 'Common issues and how to resolve them quickly.',
    gradient: 'from-secondary to-dark-primary',
    articles: ['Login Issues', 'Payment Failures', 'Sync Errors', 'Browser Compatibility'],
  },
]

export default function HelpCenter() {
  return (
    <LegalLayout title="Help Center">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          This page connects to our backend help desk.{' '}
          <a
            href="https://help.canteenpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend help center
          </a>
        </p>
      </div>

      <div className="relative mb-10">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search for answers..."
          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white shadow-sm"
        />
      </div>

      <div className="space-y-6">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${cat.gradient} rounded-xl flex items-center justify-center shrink-0 shadow-md`}>
                <cat.icon size={22} className="text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-text-dark">{cat.title}</h3>
                <p className="text-sm text-gray-500">{cat.desc}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {cat.articles.map((article) => (
                <a
                  key={article}
                  href="#"
                  className="group flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-all"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary/60 rounded-full shrink-0" />
                    {article}
                  </span>
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl border border-primary/10 text-center">
        <p className="text-sm text-gray-600 mb-3">Still need help? Our support team is just a click away</p>
        <a
          href="https://help.canteenpro.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Visit Backend Help Center <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
