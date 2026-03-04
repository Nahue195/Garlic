import { useEffect, useState } from 'react'
import { ChevronDown, MessageCircle, UtensilsCrossed } from 'lucide-react'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  const getStatus = () => {
    const now = new Date()
    const day = now.getDay() // 0=Dom, 1=Lun, ..., 6=Sab
    const hour = now.getHours()
    if (day === 1) return 'closed-day'
    if (hour >= 20 && hour < 23) return 'open'
    return 'closed-hours'
  }
  const status = getStatus()

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToMenu = (e) => {
    e.preventDefault()
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600&q=80')",
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

      {/* Red accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-garlic-red to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Open badge */}
          <div
            className={`inline-flex items-center gap-2 bg-black/50 border border-garlic-border backdrop-blur-sm px-4 py-2 rounded-full mb-8 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <span className={`w-2 h-2 rounded-full ${
              status === 'open' ? 'bg-green-400 animate-pulse' :
              status === 'closed-day' ? 'bg-red-500' :
              'bg-gray-500'
            }`} />
            <span className="font-dm text-sm text-gray-300 tracking-wide">
              {status === 'open' && <>Abierto ahora &middot; <span className="text-white font-semibold">20:00 a 23:00hs</span></>}
              {status === 'closed-day' && <><span className="text-white font-semibold">Cerrado hoy</span> &middot; Volvemos mañana</>}
              {status === 'closed-hours' && <>Abre hoy a las <span className="text-white font-semibold">20:00hs</span></>}
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`font-bebas text-6xl sm:text-7xl lg:text-9xl text-white leading-none tracking-wide mb-4 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '250ms' }}
          >
            LAS MEJORES
            <br />
            <span className="text-garlic-red">HAMBURGUESAS</span>
            <br />
            DE LA CIUDAD
          </h1>

          {/* Divider */}
          <div
            className={`flex items-center gap-4 mb-6 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="h-px w-12 bg-garlic-red" />
            <span className="font-bebas text-garlic-gold text-xl tracking-widest">
              BRANDSEN 141
            </span>
            <div className="h-px flex-1 bg-garlic-border" />
          </div>

          {/* Subheadline */}
          <p
            className={`font-dm text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-xl transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            Ingredientes frescos. Sabor que no olvidás.{' '}
            <span className="text-white font-medium">Cada noche de martes a domingo.</span>
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '650ms' }}
          >
            <button
              onClick={scrollToMenu}
              className="flex items-center justify-center gap-2 border-2 border-white text-white font-dm font-semibold px-8 py-4 rounded-full text-base hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 group"
            >
              <UtensilsCrossed size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              Ver Menú
            </button>

            <a
              href="https://wa.me/542915131318?text=Hola!%20Quiero%20hacer%20un%20pedido%20🍔"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-garlic-red hover:bg-garlic-red-dark text-white font-dm font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-garlic-red/40"
            >
              <MessageCircle size={20} />
              Hacer Pedido
            </a>
          </div>

          {/* Schedule badges */}
          <div
            className={`flex flex-wrap gap-4 mt-10 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            {[
              { label: 'Martes a Domingo', value: 'Abierto' },
              { label: 'Retiro en local', value: 'Disponible' },
              { label: 'Pedidos Ya', value: 'Activo' },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-black/40 border border-garlic-border backdrop-blur-sm px-4 py-2 rounded-lg"
              >
                <div className="font-dm text-xs text-garlic-gray uppercase tracking-wider">{item.label}</div>
                <div className="font-dm text-sm text-garlic-gold font-semibold">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
        <span className="font-dm text-xs text-garlic-gray uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} className="text-garlic-red" />
      </div>
    </section>
  )
}
