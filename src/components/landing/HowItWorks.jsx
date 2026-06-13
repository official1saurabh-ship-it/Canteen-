import { ClipboardList, Hash, ChefHat, Bell, CheckCircle } from 'lucide-react'

const steps = [
  { icon: ClipboardList, title: 'Place Order', desc: 'Customers browse the menu and place their order online.' },
  { icon: Hash, title: 'Token Generated', desc: 'The system automatically generates a digital order token.' },
  { icon: ChefHat, title: 'Kitchen Receives Order', desc: 'The kitchen instantly receives order details for preparation.' },
  { icon: Bell, title: 'Food Ready', desc: 'Staff marks the order as ready for pickup.' },
  { icon: CheckCircle, title: 'Order Completed', desc: 'Customer collects the food quickly without waiting in long queues.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            From Order to Pickup in 5 Simple Steps
          </h2>
          <p className="text-lg text-gray-600">
            Our streamlined process ensures fast, accurate, and hassle-free
            canteen service every single time.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden lg:flex items-start justify-between gap-0 relative">
          <div className="absolute top-10 left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10 rounded-full" />
          <div className="absolute top-10 left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary via-primary to-primary rounded-full" />
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex flex-col items-center text-center z-10 w-48 group">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-dark-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-xl group-hover:shadow-primary/30 group-hover:scale-110 transition-all duration-300">
                  <step.icon size={32} className="text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-7 h-7 bg-white border-2 border-primary rounded-full flex items-center justify-center shadow-md">
                  <span className="text-xs font-bold text-primary">{i + 1}</span>
                </div>
              </div>
              <h3 className="text-base font-semibold text-text-dark mt-5 group-hover:text-primary transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1 max-w-[180px]">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile/tablet timeline */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex gap-6 group">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-dark-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/20 shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <step.icon size={24} className="text-white" />
                </div>
                {i < steps.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-primary/40 to-primary/5 mt-2" />
                )}
              </div>
              <div className="pb-8">
                <span className="text-xs font-bold text-white bg-primary px-2 py-0.5 rounded-full">
                  Step {i + 1}
                </span>
                <h3 className="text-base font-semibold text-text-dark mt-1 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
