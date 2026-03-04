import { useState, useEffect, useRef } from 'react'
import { MessageCircle, Tag } from 'lucide-react'

const menuData = {
  Hamburguesas: [
    {
      name: 'Full Cheese Bacon',
      desc: '4 Medallones, cheddar, mucho bacon y alioli',
      price: '$25.000',
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      badge: 'Clásica',
    },
    {
      name: 'Power G',
      desc: '5 Medallones, cheddar, bacon crocante, cebolla Caramelizada, salsa GARLIC',
      price: '$25.000',
      img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80',
      badge: 'Popular',
    },
    {
      name: 'Triple G',
      desc: 'Triple medallón, cheddar, salsa cuarto de libra',
      price: '$21.000',
      img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&q=80',
      badge: '🔥 Estrella',
    },
    {
      name: 'Doble Cheese Bacon',
      desc: 'Doble Medallon, cheddar, bacon, salsa GARLIC',
      price: '$20.000',
      img: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=80',
      badge: 'Clásica',
    },
    {
      name: 'Escalibur',
      desc: 'Doble medallon, cheddar, bacon, cebolla caramelizada, pepinillos, salsa GARLIC',
      price: '$21.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
    {
      name: 'Full Cheese',
      desc: '4 medallones, cheddar, alioli',
      price: '$23.500',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
     {
      name: 'American',
      desc: 'Doble medallon, cheddar, tomate, lechuga, cebolla y salsa GARLIC',
      price: '$19.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
    {
      name: 'Ranchera',
      desc: 'Doble medallon, cheddar, guacamole, tomate, cebolla, alioli y nachos',
      price: '$21.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
     {
      name: 'Happy',
      desc: 'Medallon, cheddar, salsa cuarto de libra',
      price: '$17.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
      {
      name: 'Roquet',
      desc: 'Doble medallón, queso roquefort, cebolla caramelizada, y salsa',
      price: '$26.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
     {
      name: 'VEGETARIANA',
      desc: 'Doble medallon, not cheddar, tomate, lechuga, cebolla',
      price: '$20.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
    {
      name: 'BMG',
      desc: 'Doble medallon, cheddar, pepinillo, lechuga, cebolla, y salsa estilo BigMac',
      price: '$25.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
     {
      name: 'TUKI',
      desc: 'Doble medallon, cheddar, en tostados',
      price: '$26.000',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',
      badge: 'Suave',
    },
  ],
  Extras: [
   
    {
      name: 'Aros de Cebolla',
      desc: 'Aros rebozados crocantes, perfectos para acompañar, acompañado de 2 DIPS',
      price: '$18.000',
      img: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&q=80',
      badge: 'Extra',
    },
    {
      name: 'Bebidas',
      desc: 'Gaseosas, aguas o jugos — consultá disponibilidad',
      price: '$1.800',
      img: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=600&q=80',
      badge: 'Bebida',
    },
    {
      name: 'DIP salsa GARLIC',
      desc: 'Una salsa increíble para acompañar tus papas',
      price: '$2.000',
      img: 'https://images.unsplash.com/photo-1628520381646-0ab983902c65?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      badge: 'Extra',
    },
    {
      name: 'DIP de CHEDDAR',
      desc: 'DIP apto para vegetarianos, ideal para acompañar tus papas',
      price: '$2.000',
      img: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&q=80',
      badge: 'Extra',
    },
  ],
}

const categories = Object.keys(menuData)

function MenuCard({ item, category }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const waMessage = encodeURIComponent(
    `Hola! Quiero pedir: ${item.name} (${item.price}) 🍔`
  )

  return (
    <div
      ref={ref}
      className={`group bg-garlic-card border border-garlic-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-garlic-red hover:scale-[1.02] hover:shadow-xl hover:shadow-garlic-red/20 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Image container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-garlic-card via-transparent to-transparent" />
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-garlic-red text-white font-dm font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wide">
            {item.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bebas text-2xl text-white leading-none tracking-wide">
            {item.name}
          </h3>
          <span className="font-bebas text-2xl text-garlic-gold shrink-0">
            {item.price}
          </span>
        </div>
        <p className="font-dm text-sm text-garlic-gray leading-relaxed mb-5">
          {item.desc}
        </p>

        <a
          href={`https://wa.me/542915131318?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full border border-garlic-border text-garlic-gray hover:border-garlic-red hover:text-white hover:bg-garlic-red/10 font-dm text-sm font-semibold py-2.5 rounded-xl transition-all duration-200"
        >
          <MessageCircle size={15} />
          Pedir este
        </a>
      </div>
    </div>
  )
}

export default function Menu() {
  const [active, setActive] = useState('Hamburguesas')
  const titleRef = useRef(null)
  const [titleVisible, setTitleVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true) },
      { threshold: 0.2 }
    )
    if (titleRef.current) observer.observe(titleRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="menu" className="bg-garlic-dark py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-garlic-red" />
            <Tag size={20} className="text-garlic-red" />
            <div className="h-px w-16 bg-garlic-red" />
          </div>
          <h2 className="font-bebas text-6xl sm:text-7xl text-white tracking-wide mb-3">
            NUESTRO MENÚ
          </h2>
          <p className="font-dm text-garlic-gray text-lg">
            Hecho con pasión, servido con{' '}
            <span className="text-garlic-red font-semibold">fuego</span>
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-bebas text-xl tracking-widest px-6 py-2.5 rounded-full border transition-all duration-200 ${
                active === cat
                  ? 'bg-garlic-red border-garlic-red text-white scale-105'
                  : 'border-garlic-border text-garlic-gray hover:border-garlic-red hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData[active].map((item) => (
            <MenuCard key={item.name} item={item} category={active} />
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center">
          <p className="font-dm text-sm text-garlic-gray/70 italic">
            * Precios sujetos a cambio. Consultá por WhatsApp para promociones del día.
          </p>
          <a
            href="https://wa.me/542915131318?text=Hola!%20Quiero%20saber%20las%20promos%20del%20día%20🍔"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-garlic-gold hover:text-garlic-gold-dark font-dm font-semibold text-sm transition-colors duration-200 underline underline-offset-4"
          >
            <MessageCircle size={16} />
            Ver promos del día
          </a>
        </div>
      </div>
    </section>
  )
}
