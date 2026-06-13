import { CheckCircle, MoveRight } from 'lucide-react'

const tiers = [
  {
    name: 'Starter',
    price: '0',
    period: '/month',
    desc: 'Perfect for small canteens and tiffin services getting started.',
    popular: false,
    cta: 'Get Started Free',
    features: [
      'Up to 200 orders per day',
      'Basic menu management',
      'Manual order entry',
      'Simple billing',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    price: '2,499',
    period: '/month',
    desc: 'Ideal for schools, colleges, and growing canteen businesses.',
    popular: true,
    cta: 'Start Free Trial',
    features: [
      'Unlimited orders',
      'Advanced menu & inventory',
      'Digital ordering & tokens',
      'Real-time analytics',
      'Staff management',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For large institutions and multi-location canteen operations.',
    popular: false,
    cta: 'Contact Sales',
    features: [
      'Everything in Professional',
      'Multi-location management',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantee',
      '24/7 phone & chat support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600">
            Choose the plan that fits your canteen size. No hidden fees, no
            surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                tier.popular
                  ? 'bg-white border-primary shadow-xl shadow-primary/10 scale-105 md:scale-110'
                  : 'bg-white border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-dark-primary text-white text-xs font-bold rounded-full">
                  Most Popular
                </span>
              )}

              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-text-dark mb-1">
                  {tier.name}
                </h3>
                <div className="mt-3 mb-2">
                  <span className="text-4xl font-extrabold text-text-dark">
                    {tier.price === 'Custom' ? (
                      <span className="text-3xl">Custom</span>
                    ) : (
                      <>₹{tier.price}</>
                    )}
                  </span>
                  {tier.period && (
                    <span className="text-gray-500 text-sm ml-1">
                      {tier.period}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500">{tier.desc}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#demo"
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  tier.popular
                    ? 'bg-gradient-to-r from-primary to-dark-primary text-white hover:from-dark-primary hover:to-darker shadow-lg shadow-primary/25'
                    : 'border-2 border-gray-200 text-text-dark hover:border-primary hover:text-primary'
                }`}
              >
                {tier.cta} <MoveRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
