import { Play, ArrowRight, ShoppingCart, Radar, Receipt, Package } from 'lucide-react'

const highlights = [
  { icon: ShoppingCart, label: 'Digital Ordering' },
  { icon: Radar, label: 'Real-Time Tracking' },
  { icon: Receipt, label: 'Smart Billing' },
  { icon: Package, label: 'Inventory Control' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-white to-light-gray"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20">
              Trusted by Schools, Colleges &amp; Corporate Cafeterias
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-dark leading-tight">
              Smart Canteen{' '}
              <span className="text-primary">Management System</span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Transform your canteen operations with a complete digital solution.
              Manage orders, menus, billing, inventory, and customer experience
              from one powerful platform.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#demo"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-dark-primary text-white font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all duration-200 shadow-lg shadow-primary/30"
              >
                Book Free Demo <ArrowRight size={18} />
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-200 text-text-dark font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-200"
              >
                <Play size={18} /> Explore Features
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm font-medium text-gray-600"
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <item.icon size={16} className="text-primary" />
                  </div>
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/80 border border-gray-100 overflow-hidden animate-float">
                <div className="bg-gray-50 px-4 py-2 flex items-center gap-2 border-b border-gray-100">
                  <span className="w-3 h-3 bg-red-400 rounded-full" />
                  <span className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <span className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="ml-2 text-xs text-gray-400 font-mono">dashboard.canteenpro.io</span>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="h-2 bg-gray-100 rounded-full" />
                    ))}
                  </div>
                  <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl mb-3 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">₹12,450</div>
                      <div className="text-xs text-gray-500">Today's Revenue</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-14 bg-gray-50 rounded-lg" />
                    <div className="h-14 bg-gray-50 rounded-lg" />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 w-40 sm:w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-float-delayed">
                <div className="bg-primary p-3 text-white text-center">
                  <div className="text-lg font-bold">128</div>
                  <div className="text-xs opacity-80">Active Orders</div>
                </div>
                <div className="p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                    <span className="text-xs text-gray-600">Order #1042</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-yellow-600 text-xs">⚡</span>
                    </div>
                    <span className="text-xs text-gray-600">Order #1043</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
