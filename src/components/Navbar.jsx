import { useState, useEffect } from 'react'
import { Menu, X, ShoppingBag } from 'lucide-react'

const GarlicIcon = () => (
  <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="36" rx="18" ry="20" fill="#F5F0E0" stroke="#CC0000" strokeWidth="2"/>
    <ellipse cx="32" cy="36" rx="12" ry="14" fill="#EDE8D8" stroke="#CC0000" strokeWidth="1.5"/>
    <ellipse cx="25" cy="34" rx="6" ry="9" fill="#F0EBD8" stroke="#CC0000" strokeWidth="1"/>
    <ellipse cx="39" cy="34" rx="6" ry="9" fill="#F0EBD8" stroke="#CC0000" strokeWidth="1"/>
    <path d="M28 18 Q32 8 36 18" stroke="#5C8A3C" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M32 18 Q38 6 44 14" stroke="#5C8A3C" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M32 18 Q26 6 20 14" stroke="#5C8A3C" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
  </svg>
)

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Menú', href: '#menu' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-garlic-border shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="flex items-center gap-2 group"
          >
            <GarlicIcon />
            <div className="flex flex-col leading-none">
              <span className="font-bebas text-2xl lg:text-3xl text-white tracking-widest group-hover:text-garlic-gold transition-colors duration-200">
                GARLIC
              </span>
              <span className="font-bebas text-sm lg:text-base text-garlic-red tracking-[0.3em]">
                BURGER
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-dm text-sm font-medium text-gray-300 hover:text-white relative group transition-colors duration-200 tracking-wide uppercase"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-garlic-red group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="https://wa.me/542915131318"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 bg-garlic-red hover:bg-garlic-red-dark text-white font-dm font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-garlic-red/30"
          >
            <ShoppingBag size={16} />
            Pedir por WhatsApp
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 rounded-md hover:bg-garlic-card transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-black/95 backdrop-blur-md border-b border-garlic-border`}
      >
        <nav className="flex flex-col px-4 py-4 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-dm text-base font-medium text-gray-300 hover:text-garlic-gold py-2 border-b border-garlic-border/50 transition-colors duration-200 uppercase tracking-wide"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/542915131318"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-garlic-red text-white font-dm font-semibold px-4 py-3 rounded-full mt-2 transition-all duration-200"
          >
            <ShoppingBag size={18} />
            Pedir por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
