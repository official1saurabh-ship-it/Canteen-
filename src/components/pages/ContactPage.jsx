import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Address',
    lines: ['3rd Floor, Office No-624/20A, Kotwali Rd', 'Matiyaari, Chinhat, Lucknow', 'Uttar Pradesh-226028'],
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+1 (555) 123-4567', '+91 80 4123 4567'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['hello@canteenpro.com', 'support@canteenpro.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Monday – Friday: 9:00 AM – 6:00 PM', 'Saturday: 10:00 AM – 4:00 PM'],
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-white text-text-dark">
      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-white to-bg-accent">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20 mb-6">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-dark leading-tight mb-6">
            We'd Love to{' '}
            <span className="text-primary">Hear From You</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question, want a demo, or need help with your canteen?
            Our team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Contact form + info */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="p-10 bg-bg-accent rounded-2xl border border-primary/20 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-dark mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for reaching out. Our team will get back to you
                    within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-dark-primary transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl sm:text-3xl font-bold text-text-dark mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Fill out the form below and we'll get back to you as soon as
                    possible.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">
                          Subject *
                        </label>
                        <select
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                        >
                          <option value="">Select a subject</option>
                          <option value="demo">Book a Demo</option>
                          <option value="sales">Sales Inquiry</option>
                          <option value="support">Technical Support</option>
                          <option value="partnership">Partnership</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us how we can help..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-dark-primary text-white font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all duration-200 shadow-lg shadow-primary/25"
                    >
                      Send Message <Send size={16} />
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-8">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text-dark mb-1">
                      {item.title}
                    </h3>
                    {item.lines.map((line) => (
                      <p key={line} className="text-sm text-gray-600">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-text-dark mb-3">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  {['LinkedIn', 'Twitter', 'Facebook', 'Instagram'].map(
                    (social) => (
                      <a
                        key={social}
                        href="#"
                        className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-primary hover:text-white transition-all"
                      >
                        {social}
                      </a>
                    ),
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-text-dark mb-3">
                  Ready to get started?
                </h3>
                <Link
                  to="/#demo"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
                >
                  Book a Demo <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-text-dark mb-4">
              Visit Our Office
            </h2>
            <p className="text-gray-600">
              We'd love to meet you in person. Drop by our headquarters for a
              cup of coffee and a demo.
            </p>
          </div>
          <div className="h-80 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps?q=3rd+Floor+Office+No-624/20A+Kotwali+Rd+Matiyaari+Chinhat+Lucknow+Uttar+Pradesh+226028&output=embed"
              width="100%"
              height="100%"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Can't find what you're looking for? Check out our help center or
            reach out directly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-200 text-text-dark font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-200"
            >
              Visit Help Center
            </a>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-dark-primary text-white font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all duration-200 shadow-lg shadow-primary/30"
            >
              Learn About Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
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

            {[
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
            ].map((group) => (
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
    </div>
  )
}
