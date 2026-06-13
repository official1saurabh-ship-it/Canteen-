import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rohan Sharma',
    role: 'College Administrator',
    image: 'RS',
    gradient: 'from-primary to-secondary',
    text: 'The platform reduced canteen queues significantly and improved overall student satisfaction. Digital tokens were a game-changer for our campus.',
    rating: 5,
  },
  {
    name: 'Priya Verma',
    role: 'Operations Manager',
    image: 'PV',
    gradient: 'from-dark-primary to-darker',
    text: 'Inventory management and reporting have become effortless since we switched to this system. We cut food waste by 35% in the first quarter alone.',
    rating: 5,
  },
  {
    name: 'Amit Gupta',
    role: 'Facility Manager',
    image: 'AG',
    gradient: 'from-secondary to-dark-primary',
    text: 'Easy to use, highly reliable, and perfect for managing daily food service operations. Our team adopted it within days, not weeks.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-light-gray relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/[0.04] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600">
            Hear from the canteen operators who trust CanteenPro to power their
            daily operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${t.gradient} rounded-t-2xl`} />

              <Quote size={28} className="text-primary/10 absolute top-4 right-4" />

              <div className="flex items-center gap-1 mb-4 mt-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 bg-gradient-to-br ${t.gradient} rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-md`}
                >
                  {t.image}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-dark">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
