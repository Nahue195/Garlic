import { useEffect, useRef, useState } from 'react'
import { MapPin, Clock, Phone, Instagram, Truck, MessageCircle } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Dirección',
    value: 'Brandsen 141',
    sub: 'Bahía Blanca, Buenos Aires',
    color: 'text-garlic-red',
  },
  {
    icon: Clock,
    label: 'Horario',
    value: 'Mar a Dom · 20:00 – 23:00hs',
    sub: 'Lunes cerrado',
    color: 'text-garlic-gold',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '2915131318',
    sub: 'Pedidos y consultas',
    href: 'https://wa.me/542915131318?text=Hola!%20Quiero%20hacer%20un%20pedido%20🍔',
    color: 'text-green-400',
  },
  {
    icon: Truck,
    label: 'Modalidades',
    value: 'Retiro en local',
    sub: 'Envíos por Pedidos Ya',
    color: 'text-garlic-red',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@garlic.burger',
    sub: 'Seguinos para ver las novedades',
    href: 'https://www.instagram.com/garlic.burger',
    color: 'text-pink-400',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contacto" className="bg-garlic-dark py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-garlic-red" />
            <MapPin size={20} className="text-garlic-red" />
            <div className="h-px w-16 bg-garlic-red" />
          </div>
          <h2 className="font-bebas text-6xl sm:text-7xl text-white tracking-wide mb-3">
            ENCONTRANOS
          </h2>
          <p className="font-dm text-garlic-gray text-lg">
            Estamos en{' '}
            <span className="text-garlic-gold font-semibold">Brandsen 141</span>,
            esperándote cada noche
          </p>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left — Contact info */}
          <div
            className={`transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="space-y-4">
              {contactInfo.map((item, i) => {
                const Icon = item.icon
                const content = (
                  <div
                    key={item.label}
                    className={`flex items-start gap-4 bg-garlic-card border border-garlic-border rounded-2xl p-5 transition-all duration-300 hover:border-garlic-red/50 ${
                      item.href ? 'cursor-pointer hover:bg-garlic-card/80' : ''
                    }`}
                  >
                    <div className={`mt-0.5 p-2.5 rounded-xl bg-garlic-dark ${item.color}`}>
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-dm text-garlic-gray text-xs uppercase tracking-widest mb-0.5">
                        {item.label}
                      </div>
                      <div className="font-dm text-white font-semibold text-base">
                        {item.value}
                      </div>
                      <div className="font-dm text-garlic-gray text-sm">{item.sub}</div>
                    </div>
                    {item.href && (
                      <div className="text-garlic-gray text-sm font-dm self-center shrink-0 hover:text-white transition-colors">
                        →
                      </div>
                    )}
                  </div>
                )

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )
              })}
            </div>
          </div>

          {/* Right — Map */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="h-full min-h-80 rounded-2xl overflow-hidden border-2 border-garlic-border hover:border-garlic-red transition-colors duration-300">
              <iframe
                title="Garlic Burger - Brandsen 141"
                src="https://maps.google.com/maps?q=Brandsen+141,+Bah%C3%ADa+Blanca,+Buenos+Aires,+Argentina&output=embed"
                className="w-full h-full min-h-80"
                style={{ border: 0, filter: 'grayscale(80%) invert(90%) contrast(90%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Quick actions below map */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href="https://wa.me/542915131318?text=Hola!%20Quiero%20hacer%20un%20pedido%20🍔"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-dm font-semibold text-sm px-4 py-3 rounded-xl transition-all duration-200 hover:scale-105"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href="https://www.instagram.com/garlic.burger"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-dm font-semibold text-sm px-4 py-3 rounded-xl transition-all duration-200 hover:scale-105"
              >
                <Instagram size={16} />
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div
          className={`mt-20 text-center transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-block">
            <div className="font-dm text-garlic-gray text-sm mb-4 uppercase tracking-widest">
              ¿Ya sabés lo que querés?
            </div>
            <a
              href="https://wa.me/542915131318?text=Hola!%20Quiero%20hacer%20un%20pedido%20🍔"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-garlic-red hover:bg-garlic-red-dark text-white font-bebas text-3xl sm:text-4xl tracking-widest px-10 sm:px-14 py-5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-garlic-red/40 group"
            >
              <MessageCircle
                size={28}
                className="group-hover:animate-bounce-slow"
              />
              HACER MI PEDIDO AHORA
            </a>
            <p className="font-dm text-garlic-gray text-xs mt-4">
              Te respondemos en minutos · Martes a Domingo · 20:00 – 23:00hs
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
