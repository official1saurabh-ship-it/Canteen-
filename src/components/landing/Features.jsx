import {
  ClipboardList,
  UtensilsCrossed,
  Package,
  CreditCard,
  BarChart3,
  Users,
} from 'lucide-react'

const features = [
  {
    icon: ClipboardList,
    title: 'Order Management',
    description:
      'Receive, track, and manage customer orders in real time without manual paperwork.',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: UtensilsCrossed,
    title: 'Menu Management',
    description:
      'Add, update, or remove menu items instantly with pricing and availability controls.',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    icon: Package,
    title: 'Inventory Tracking',
    description:
      'Monitor stock levels and receive low-stock alerts before supplies run out.',
    color: 'bg-red-50 text-red-500',
  },
  {
    icon: CreditCard,
    title: 'Billing & Payments',
    description:
      'Generate accurate bills and support multiple payment methods seamlessly.',
    color: 'bg-rose-50 text-rose-500',
  },
  {
    icon: BarChart3,
    title: 'Reports & Analytics',
    description:
      'Track sales performance, customer trends, and operational efficiency through detailed reports.',
    color: 'bg-red-200 text-red-700',
  },
  {
    icon: Users,
    title: 'User Management',
    description:
      'Manage customers, staff members, and permissions from a centralized dashboard.',
    color: 'bg-rose-200 text-rose-700',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Everything You Need to Run Your Canteen Efficiently
          </h2>
          <p className="text-lg text-gray-600">
            Our all-in-one platform helps educational institutions, offices,
            hospitals, and food courts streamline daily canteen operations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}
              >
                <feature.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-text-dark mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
