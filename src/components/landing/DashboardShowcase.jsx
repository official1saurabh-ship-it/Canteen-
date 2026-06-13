import { CheckCircle, ArrowRight } from 'lucide-react'

const bulletPoints = [
  'Live Order Monitoring',
  'Revenue & Sales Reports',
  'Inventory Overview',
  'Staff Performance Tracking',
  'Customer Insights',
]

export default function DashboardShowcase() {
  return (
    <section className="py-16 md:py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark leading-tight">
              Powerful Dashboard for{' '}
              <span className="text-primary">Better Decisions</span>
            </h2>
            <p className="text-lg text-gray-600">
              Get complete visibility into your canteen operations through
              real-time dashboards and analytics.
            </p>

            <ul className="space-y-3">
              {bulletPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle
                    size={20}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>

            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-dark-primary text-white font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all duration-200 shadow-lg shadow-primary/25 mt-2"
            >
              View Dashboard <ArrowRight size={18} />
            </a>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/80 border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-4 py-2.5 flex items-center gap-2 border-b border-gray-100">
                <span className="w-3 h-3 bg-red-400 rounded-full" />
                <span className="w-3 h-3 bg-yellow-400 rounded-full" />
                <span className="w-3 h-3 bg-green-400 rounded-full" />
                <span className="ml-2 text-xs text-gray-400 font-mono">analytics.canteenpro.io</span>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500">Total Revenue</div>
                    <div className="text-2xl font-bold text-text-dark">₹1,24,580</div>
                  </div>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full font-medium">
                    +12.5%
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="h-20 bg-gradient-to-b from-primary/10 to-primary/5 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-primary">486</span>
                    <span className="text-xs text-gray-500">Orders</span>
                  </div>
                  <div className="h-20 bg-gradient-to-b from-secondary/10 to-secondary/5 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-secondary">92%</span>
                    <span className="text-xs text-gray-500">Utilization</span>
                  </div>
                  <div className="h-20 bg-gradient-to-b from-light-accent/10 to-light-accent/5 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-light-accent">4.8</span>
                    <span className="text-xs text-gray-500">Rating</span>
                  </div>
                </div>

                <div className="h-32 bg-gray-50/80 rounded-xl flex items-end justify-around p-3 pt-6 relative">
                  <div className="absolute top-3 left-3 right-3 flex justify-between text-[10px] text-gray-400">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                  </div>
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <div
                      key={i}
                      className="w-7 bg-gradient-to-t from-primary to-secondary rounded-t-md shadow-sm shadow-primary/20 hover:scale-110 transition-transform duration-200"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 w-32 h-20 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center">
              <div className="text-center">
                <div className="text-green-500 text-lg font-bold">98%</div>
                <div className="text-xs text-gray-500">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
