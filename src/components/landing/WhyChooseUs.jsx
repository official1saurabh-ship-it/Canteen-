import { Clock, BadgePercent, Users, BarChart3, RefreshCw, Building2 } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: 'Reduce Customer Waiting Time',
    desc: 'Digital tokens and real-time order tracking cut wait times by up to 60%.',
    stat: '60%',
    statLabel: 'Faster Service',
    color: 'from-primary to-secondary',
  },
  {
    icon: BadgePercent,
    title: 'Eliminate Manual Billing Errors',
    desc: 'Automated billing ensures every transaction is accurate and transparent.',
    stat: '100%',
    statLabel: 'Error-Free',
    color: 'from-secondary to-primary',
  },
  {
    icon: Users,
    title: 'Improve Staff Productivity',
    desc: 'Automate routine tasks so your team can focus on serving customers better.',
    stat: '3x',
    statLabel: 'More Efficient',
    color: 'from-primary to-dark-primary',
  },
  {
    icon: BarChart3,
    title: 'Monitor Inventory Efficiently',
    desc: 'Real-time stock tracking and low-stock alerts prevent shortages and waste.',
    stat: '40%',
    statLabel: 'Less Waste',
    color: 'from-dark-primary to-darker',
  },
  {
    icon: RefreshCw,
    title: 'Generate Business Insights Instantly',
    desc: 'Comprehensive reports and analytics help you make data-driven decisions.',
    stat: '24/7',
    statLabel: 'Live Insights',
    color: 'from-secondary to-dark-primary',
  },
  {
    icon: Building2,
    title: 'Scale Across Multiple Locations',
    desc: 'Manage multiple canteens from a single dashboard with consistent oversight.',
    stat: 'Unlimited',
    statLabel: 'Locations',
    color: 'from-primary to-darker',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            Why CanteenPro
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Built to Transform Your Canteen Operations
          </h2>
          <p className="text-lg text-gray-600">
            Every feature designed to solve real problems — from faster service
            to smarter management.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="group relative p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/[0.04] to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <b.icon size={24} className="text-primary" />
                </div>
                <div className="text-right">
                  <div className={`text-xl font-extrabold bg-gradient-to-r ${b.color} bg-clip-text text-transparent`}>
                    {b.stat}
                  </div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider">{b.statLabel}</div>
                </div>
              </div>

              <h3 className="text-base font-semibold text-text-dark mb-1.5 group-hover:text-primary transition-colors">
                {b.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {b.desc}
              </p>

              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${b.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
