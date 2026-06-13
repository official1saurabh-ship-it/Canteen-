import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Target,
  Eye,
  Shield,
  Zap,
  HeartHandshake,
  Lightbulb,
  Users,
  ShoppingBag,
  Building2,
  Quote,
} from 'lucide-react'

const values = [
  {
    icon: Shield,
    title: 'Reliability',
    desc: 'We build systems that canteens can depend on every single day without fail.',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: Zap,
    title: 'Innovation',
    desc: 'We constantly evolve our platform with the latest technology to stay ahead.',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    icon: HeartHandshake,
    title: 'Customer First',
    desc: 'Every feature we build starts with a real problem our customers face.',
    color: 'bg-red-50 text-red-500',
  },
  {
    icon: Lightbulb,
    title: 'Simplicity',
    desc: 'Powerful tools should be easy to use. We prioritize clean, intuitive design.',
    color: 'bg-rose-50 text-rose-500',
  },
]

const team = [
  { name: 'Arjun Mehta', role: 'CEO & Co-Founder', initials: 'AM', color: 'bg-primary' },
  { name: 'Sneha Kapoor', role: 'CTO & Co-Founder', initials: 'SK', color: 'bg-dark-primary' },
  { name: 'Vikram Raj', role: 'Head of Product', initials: 'VR', color: 'bg-darker' },
  { name: 'Neha Singh', role: 'Head of Design', initials: 'NS', color: 'bg-secondary' },
]

const stats = [
  { icon: Users, value: 1000, suffix: '+', label: 'Active Users' },
  { icon: ShoppingBag, value: 50, suffix: 'K+', label: 'Orders Processed', multiplier: 1000 },
  { icon: Building2, value: 100, suffix: '+', label: 'Institutions Served' },
  { icon: Quote, value: 98, suffix: '%', label: 'Client Retention' },
]

function AnimatedCounter({ target, suffix, multiplier = 1 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const realTarget = target * multiplier
          const duration = 2000
          const steps = 60
          const increment = realTarget / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= realTarget) {
              setCount(realTarget)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, multiplier])

  const displayValue = multiplier > 1 ? Math.floor(count / 1000) : count

  return (
    <div ref={ref}>
      <div className="text-4xl sm:text-5xl font-extrabold text-white">
        {displayValue}
        {suffix}
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-text-dark">
      {/* Navbar is rendered by the router layout */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-white to-bg-accent">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20 mb-6">
            About Us
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-dark leading-tight mb-6">
            Empowering Canteens with{' '}
            <span className="text-primary">Smart Technology</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are on a mission to digitize every canteen across the country —
            making food service faster, smarter, and more enjoyable for everyone.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mt-4 mb-6">
                From a College Problem to a{' '}
                <span className="text-primary">Nationwide Solution</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  CanteenPro was born in 2020 when our founders noticed how much
                  time students wasted standing in long canteen queues. What
                  started as a simple digital token system for a single college
                  quickly grew into something much bigger.
                </p>
                <p>
                  Today, we power over 100 institutions across the country —
                  from school cafeterias to corporate food courts. Our platform
                  processes thousands of orders daily, reducing wait times by up
                  to 60% and helping canteens operate more efficiently.
                </p>
                <p>
                  We are backed by a passionate team of engineers, designers,
                  and food service experts who believe that great food service
                  should be accessible to everyone.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">2020</div>
                  <div className="text-sm text-gray-500">Founded</div>
                </div>
              </div>
              <div className="h-48 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl flex items-center justify-center mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">100+</div>
                  <div className="text-sm text-gray-500">Institutions</div>
                </div>
              </div>
              <div className="h-48 bg-gradient-to-br from-light-accent/10 to-light-accent/5 rounded-2xl flex items-center justify-center -mt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-gray-500">Daily Orders</div>
                </div>
              </div>
              <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <div className="text-sm text-gray-500">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Target size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To simplify canteen operations through smart technology, enabling
                food service providers to focus on what matters most — serving
                great food and creating delightful experiences.
              </p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                <Eye size={24} className="text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the most trusted canteen management platform globally,
                powering every educational institution, workplace, and food court
                with seamless digital solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              What We Stand For
            </h2>
            <p className="text-lg text-gray-600">
              Our core values drive every decision we make and every feature we
              build.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 ${v.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <v.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-text-dark mb-2">
                  {v.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600">
              Passionate people building the future of canteen management.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div
                  className={`w-20 h-20 ${member.color} rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold`}
                >
                  {member.initials}
                </div>
                <h3 className="text-base font-semibold text-text-dark">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-dark-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div className="flex justify-center">
                  <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <stat.icon size={28} className="text-white" />
                  </div>
                </div>
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  multiplier={stat.multiplier ?? 1}
                />
                <div className="text-white/80 text-base font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Want to Know More?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            We would love to hear from you. Reach out to learn how CanteenPro
            can transform your canteen operations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/#demo"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-dark-primary text-white font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all duration-200 shadow-lg shadow-primary/30"
            >
              Book a Demo <ArrowRight size={18} />
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-200 text-text-dark font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-200"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}

// Inline Footer at bottom so the page is self-contained
function Footer() {
  const footerGroups = [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/#features' },
        { label: 'Pricing', href: '/#pricing' },
        { label: 'How It Works', href: '/#how-it-works' },

      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Press Kit', href: '/press-kit' },
        { label: 'Partners', href: '/partners' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '/help-center' },
        { label: 'Documentation', href: '/documentation' },
        { label: 'API Reference', href: '/api-reference' },
        { label: 'Contact', href: '/contact' },
        { label: 'Status', href: '/status' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms of Service', href: '/terms-of-service' },
        { label: 'Cookie Policy', href: '/cookie-policy' },
        { label: 'GDPR', href: '/gdpr' },
        { label: 'Security', href: '/security' },
      ],
    },
  ]

  return (
    <footer className="bg-text-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="text-xl font-bold text-white">
                Canteen<span className="text-primary">Pro</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              The smart canteen management platform that helps you streamline
              operations, reduce waste, and delight your customers.
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} CanteenPro. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
