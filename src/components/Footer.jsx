import { Instagram, MessageCircle, MapPin, Clock, ChevronUp } from 'lucide-react'

const GarlicIconSmall = () => (
  <svg width="24" height="24" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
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

const handleNavClick = (e, href) => {
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

export default function Footer() {
  return (
    <footer className="bg-black border-t-2 border-garlic-red relative">
      {/* Scroll to top button */}
      <div className="flex justify-center -translate-y-5">
        <button
          onClick={scrollToTop}
          className="bg-garlic-red hover:bg-garlic-red-dark text-white p-3 rounded-full shadow-lg shadow-garlic-red/30 transition-all duration-200 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GarlicIconSmall />
              <div>
                <div className="font-bebas text-2xl text-white tracking-widest leading-none">
                  GARLIC BURGER
                </div>
                <div className="font-dm text-garlic-gray text-xs">
                  Hecho con 🧄 y pasión
                </div>
              </div>
            </div>
            <p className="font-dm text-garlic-gray text-sm leading-relaxed mb-6">
              La mejor hamburguesa de la ciudad, hecha desde cero cada noche. Sabor
              que no olvidás.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/garlic.burger"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-garlic-card border border-garlic-border flex items-center justify-center text-garlic-gray hover:text-pink-400 hover:border-pink-400 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/542915131318"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-garlic-card border border-garlic-border flex items-center justify-center text-garlic-gray hover:text-green-400 hover:border-green-400 transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Nav column */}
          <div>
            <h4 className="font-bebas text-xl text-white tracking-widest mb-5">
              NAVEGACIÓN
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="font-dm text-sm text-garlic-gray hover:text-garlic-gold transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-garlic-border group-hover:bg-garlic-red group-hover:w-6 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info column */}
          <div>
            <h4 className="font-bebas text-xl text-white tracking-widest mb-5">
              INFORMACIÓN
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-garlic-red mt-0.5 shrink-0" />
                <div>
                  <div className="font-dm text-white text-sm font-medium">Brandsen 141</div>
                  <div className="font-dm text-garlic-gray text-xs">Bahía Blanca, Buenos Aires</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-garlic-gold mt-0.5 shrink-0" />
                <div>
                  <div className="font-dm text-white text-sm font-medium">Mar – Dom: 20:00 a 23:00hs</div>
                  <div className="font-dm text-garlic-gray text-xs">Lunes cerrado</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle size={16} className="text-green-400 mt-0.5 shrink-0" />
                <a
                  href="https://wa.me/542915131318"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-dm text-white text-sm font-medium hover:text-green-400 transition-colors duration-200"
                >
                  2915131318
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-garlic-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-dm text-garlic-gray text-xs text-center sm:text-left">
            © 2025 Garlic Burger · Todos los derechos reservados
          </p>
          <p className="font-dm text-garlic-gray text-xs">
            Hecho con{' '}
            <span className="text-garlic-red">♥</span> y{' '}
            <span>🧄</span> en Argentina
          </p>
        </div>
      </div>
    </footer>
  )
}
