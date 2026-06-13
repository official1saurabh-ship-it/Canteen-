import { useState, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/', section: null },
  { label: 'Features', href: '/', section: 'features' },
  { label: 'How It Works', href: '/', section: 'how-it-works' },
  { label: 'Pricing', href: '/', section: 'pricing' },
  { label: 'About Us', href: '/about', section: null },
  { label: 'Contact', href: '/contact', section: null },
]

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    const offset = 80
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const handleClick = useCallback(
    (e, link) => {
      setOpen(false)

      if (!link.section) return

      e.preventDefault()
      if (pathname === '/') {
        scrollToSection(link.section)
        window.history.replaceState(null, '', `/#${link.section}`)
      } else {
        navigate(`/#${link.section}`)
      }
    },
    [pathname, navigate],
  )

  const handleDemoClick = (e) => {
    setOpen(false)
    e.preventDefault()
    if (pathname === '/') {
      scrollToSection('demo')
      window.history.replaceState(null, '', '/#demo')
    } else {
      navigate('/#demo')
    }
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="text-xl font-bold text-text-dark">
              Canteen<span className="text-primary">Pro</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.section === null
                  ? pathname === link.href
                  : pathname === '/' && window.location.hash === `#${link.section}`
              return (
                <a
                  key={link.label}
                  href={link.section ? `/#${link.section}` : link.href}
                  onClick={(e) => handleClick(e, link)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </div>

          <div className="hidden lg:block">
            <a
              href="/#demo"
              onClick={handleDemoClick}
              className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all duration-200 shadow-lg shadow-primary/25"
            >
              Book Demo
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.section ? `/#${link.section}` : link.href}
                onClick={(e) => handleClick(e, link)}
                className="block text-sm font-medium text-gray-600 hover:text-primary transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#demo"
              onClick={handleDemoClick}
              className="block text-center px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all"
            >
              Book Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
