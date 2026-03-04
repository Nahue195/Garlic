import { useEffect, useRef, useState } from 'react'
import { Flame, Users, Star, MapPin, Instagram } from 'lucide-react'

const stats = [
  {
    icon: Flame,
    value: '+270',
    label: 'Publicaciones',
    sub: 'en Instagram',
    color: 'text-garlic-red',
  },
  {
    icon: Users,
    value: '53K',
    label: 'Seguidores',
    sub: 'en redes',
    color: 'text-garlic-gold',
  },
  {
    icon: Star,
    value: '100%',
    label: 'Artesanal',
    sub: 'cada noche',
    color: 'text-garlic-red',
  },
  {
    icon: MapPin,
    value: 'Bsdn',
    label: '141',
    sub: 'encontranos',
    color: 'text-garlic-gold',
  },
]

function StatCard({ stat, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const Icon = stat.icon

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`bg-garlic-dark border border-garlic-border rounded-2xl p-6 text-center transition-all duration-500 hover:border-garlic-red/50 hover:scale-105 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`flex justify-center mb-3 ${stat.color}`}>
        <Icon size={28} />
      </div>
      <div className={`font-bebas text-4xl sm:text-5xl ${stat.color} leading-none mb-1`}>
        {stat.value}
      </div>
      <div className="font-dm text-white font-semibold text-sm">{stat.label}</div>
      <div className="font-dm text-garlic-gray text-xs">{stat.sub}</div>
    </div>
  )
}

export default function About() {
  const textRef = useRef(null)
  const [textVisible, setTextVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTextVisible(true) },
      { threshold: 0.15 }
    )
    if (textRef.current) observer.observe(textRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="nosotros" className="bg-garlic-card py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-garlic-red/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-garlic-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text column */}
          <div
            ref={textRef}
            className={`transition-all duration-700 ${
              textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-garlic-red" />
              <span className="font-dm text-garlic-red text-sm font-semibold uppercase tracking-widest">
                Nuestra historia
              </span>
            </div>

            <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white leading-none tracking-wide mb-8">
              ¿QUIÉNES
              <br />
              <span className="text-garlic-red">SOMOS?</span>
            </h2>

            <div className="space-y-5 font-dm text-gray-300 text-base sm:text-lg leading-relaxed">
              <p>
                Garlic Burger nació con una misión simple:{' '}
                <span className="text-white font-semibold">
                  hacer la mejor hamburguesa que hayas probado en tu vida.
                </span>{' '}
                Nada de congelados, nada de atajos.
              </p>
              <p>
                Cada noche preparamos todo{' '}
                <span className="text-garlic-gold font-medium">desde cero</span> para que
                cuando llegue a tu mesa —o a tu puerta— sea perfecto. Sin excepciones.
              </p>
              <p>
                Somos un emprendimiento{' '}
                <span className="text-white font-semibold">100% argentino</span>, con alma
                de barrio y ambición de grande. Seguinos en Instagram y sé parte de la
                familia Garlic.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a
                href="https://www.instagram.com/garlic.burger"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-dm font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
              >
                <Instagram size={18} />
                Seguinos en Instagram
              </a>
            </div>

            {/* Decorative quote */}
            <div className="mt-10 border-l-4 border-garlic-red pl-5">
              <p className="font-bebas text-2xl text-garlic-red/80 tracking-wide">
                "Todo fresco. Todo artesanal. Cada noche."
              </p>
            </div>
          </div>

          {/* Stats column */}
          <div
            className={`transition-all duration-700 delay-200 ${
              textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} index={i} />
              ))}
            </div>

            {/* Instagram preview card */}
            <div className="mt-6 bg-garlic-dark border border-garlic-border rounded-2xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shrink-0">
                <Instagram size={24} className="text-white" />
              </div>
              <div>
                <div className="font-dm font-bold text-white text-sm">@garlic.burger</div>
                <div className="font-dm text-garlic-gray text-xs mt-0.5">
                  53K seguidores · +270 publicaciones
                </div>
                <div className="font-dm text-garlic-gold text-xs mt-1 font-medium">
                  🔥 Seguinos para ver el menú del día
                </div>
              </div>
              <a
                href="https://www.instagram.com/garlic.burger"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto shrink-0 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-dm font-bold text-xs px-4 py-2 rounded-full hover:scale-105 transition-transform duration-200"
              >
                Seguir
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
