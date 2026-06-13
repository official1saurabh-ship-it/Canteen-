import { Calendar, MessageCircle, ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-dark-primary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
          Ready to Modernize Your Canteen?
        </h2>
        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
          Join schools, colleges, offices, and institutions already transforming
          their food service operations with our smart canteen management
          platform.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 shadow-xl"
          >
            <Calendar size={18} /> Schedule a Demo <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
          >
            <MessageCircle size={18} /> Contact Sales
          </a>
        </div>
      </div>
    </section>
  )
}
