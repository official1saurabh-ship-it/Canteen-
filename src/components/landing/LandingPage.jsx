import Hero from './Hero'
import Features from './Features'
import HowItWorks from './HowItWorks'
import DashboardShowcase from './DashboardShowcase'
import Statistics from './Statistics'
import WhyChooseUs from './WhyChooseUs'
import Testimonials from './Testimonials'
import Pricing from './Pricing'
import FinalCTA from './FinalCTA'
import Footer from '../shared/Footer'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-text-dark">
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <DashboardShowcase />
        <Statistics />
        <WhyChooseUs />
        <Testimonials />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
