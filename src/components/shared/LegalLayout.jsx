import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import ScrollToTop from './ScrollToTop'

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

export default function LegalLayout({ title, badge, children }) {
  return (
    <div className="min-h-screen bg-white text-text-dark">
      <Navbar />
      <ScrollToTop />
      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-white to-bg-accent">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-text-dark leading-tight">
            {title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="
            [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-bold [&_h2]:text-text-dark
            [&_h2]:mb-5 [&_h2]:mt-14 [&_h2:first-of-type]:mt-0
            [&_h2]:pl-5 [&_h2]:border-l-4 [&_h2]:border-primary/40
            [&_p]:text-gray-600 [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:text-base
            [&_ul]:space-y-2.5 [&_ul]:mb-6 [&_ul]:ml-1
            [&_li]:text-gray-600 [&_li]:text-base [&_li]:leading-relaxed [&_li]:pl-5 [&_li]:relative
            [&_li]:before:content-[''] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-2.5
            [&_li]:before:w-1.5 [&_li]:before:h-1.5 [&_li]:before:bg-primary/60 [&_li]:before:rounded-full
            [&_strong]:text-text-dark [&_strong]:font-semibold
          ">
            {children}
          </div>
        </div>
      </section>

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
    </div>
  )
}
