"use client";

import { useState, useEffect, useCallback } from "react";

/* ──────────────── Data ──────────────── */

const services = [
  {
    id: "peluqueria",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8 2 6 6 6 8c0 2 1 4 2 5v7c0 1 1 2 2 2s2-1 2-2v-4h0v4c0 1 1 2 2 2s2-1 2-2v-7c1-1 2-3 2-5 0-2-2-6-6-6z"/>
        <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: "Peluquería",
    tagline: "Estilo que transforma",
    items: [
      "Corte para dama, caballero y niño",
      "Blower",
      "Peinados para toda ocasión",
      "Diseño de color",
      "Color base completa",
      "Cirugía capilar",
      "Keratina",
      "Maquillaje social o artístico",
      "Barbería",
      "Asesoría de imagen",
    ],
  },
  {
    id: "unas",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v5M7 7l3 3M17 7l-3 3M8 12h8c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2z"/>
        <circle cx="12" cy="16" r="1" fill="currentColor"/>
      </svg>
    ),
    title: "Spa de Uñas",
    tagline: "Manos que hablan de ti",
    items: [
      "Manicure tradicional",
      "Manicure semipermanente",
      "Pedicure tradicional",
      "Pedicure semipermanente",
      "Spa de manos y pies",
      "Recubrimiento de uñas",
      "Nail Art",
      "Uñas acrílicas",
      "Poly Gel",
      "Jelly Tips",
    ],
  },
  {
    id: "cejas",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12c0-1 1-3 3-4s3-1 5-1 3 0 5 1 3 3 3 4"/>
        <path d="M6 11c.5-.5 1.5-1 2.5-1M18 11c-.5-.5-1.5-1-2.5-1"/>
        <circle cx="9" cy="12" r="1" fill="currentColor"/>
        <circle cx="15" cy="12" r="1" fill="currentColor"/>
      </svg>
    ),
    title: "Cejas",
    tagline: "La expresión de tu mirada",
    items: [
      "Diseño de cejas",
      "Depilación con hilo",
      "Sombreado con henna",
      "Micropigmentación",
      "Pelo a pelo",
      "Mixtas",
      "Sombreadas",
      "Laminación de cejas",
    ],
  },
  {
    id: "pestanas",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 10c2-2 6-2 8 0M7 14c1.5-1 4-1 5 0M9 18c1-1 3-1 4 0"/>
        <circle cx="7" cy="8" r="1.5" fill="currentColor"/>
        <circle cx="17" cy="8" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: "Pestañas",
    tagline: "Profundidad que enamora",
    items: [
      "Extensión pelo a pelo",
      "Efecto natural",
      "Efecto pestañina",
      "Volumen",
      "Lifting",
      "Pestañas punto a punto",
    ],
  },
];

/* ──────────────── Components ──────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-luxury-black/95 backdrop-blur-xl border-b border-luxury-gold/20 shadow-2xl shadow-luxury-gold/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2 group"
          >
            <span className="text-lg lg:text-xl font-serif font-semibold tracking-widest text-luxury-white group-hover:gold-text transition-all duration-500">
              ROMEO
            </span>
            <span className="hidden sm:inline w-px h-5 bg-luxury-gold/40" />
            <span className="hidden sm:inline text-[11px] lg:text-xs tracking-[0.2em] uppercase text-luxury-gray-mid group-hover:text-luxury-gold transition-colors duration-500">
              Beauty Experts
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {[
              { label: "Servicios", id: "servicios" },
              { label: "Ubicación", id: "ubicacion" },
              { label: "Contacto", id: "contacto" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-xs tracking-[0.2em] uppercase text-luxury-gray-mid hover:text-luxury-gold gold-underline transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://wa.me/573195279494"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 text-xs tracking-[0.15em] uppercase font-medium text-luxury-black bg-luxury-gold hover:bg-luxury-gold-bright rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-luxury-gold/25"
            >
              Reserva Ahora
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 group"
            aria-label="Menú"
          >
            <span
              className={`block w-5 h-px bg-luxury-gold transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[3px]" : ""
              }`}
            />
            <span
              className={`block w-4 h-px bg-luxury-gold transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-px bg-luxury-gold transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2 bg-luxury-black/98 backdrop-blur-xl border-t border-luxury-gold/10 space-y-4">
          {[
            { label: "Servicios", id: "servicios" },
            { label: "Ubicación", id: "ubicacion" },
            { label: "Contacto", id: "contacto" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-left py-2 text-sm tracking-[0.15em] uppercase text-luxury-gray-mid hover:text-luxury-gold transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://wa.me/573195279494"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-3 text-xs tracking-[0.15em] uppercase font-medium text-luxury-black bg-luxury-gold rounded-full"
          >
            Reserva Ahora
          </a>
        </div>
      </div>
    </nav>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  return (
    <div
      className="group relative animate-fade-in-up"
      style={{ animationDelay: `${0.15 * index}s`, opacity: 0, animationFillMode: "forwards" }}
    >
      {/* Gold line top */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />

      <div className="p-8 lg:p-10 h-full flex flex-col">
        {/* Icon */}
        <div className="w-14 h-14 flex items-center justify-center rounded-full border border-luxury-gold/30 text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-500 mb-6">
          {service.icon}
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl lg:text-3xl text-luxury-white mb-2 group-hover:gold-text transition-all duration-500">
          {service.title}
        </h3>

        {/* Tagline */}
        <p className="text-sm tracking-wide text-luxury-gold/70 italic font-serif mb-6">
          {service.tagline}
        </p>

        {/* Divider */}
        <div className="w-12 h-px bg-luxury-gold/30 mb-6 group-hover:w-24 transition-all duration-500" />

        {/* Service items */}
        <ul className="space-y-3 flex-1">
          {service.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-luxury-gray-mid group-hover:text-luxury-gray-light transition-colors duration-300"
            >
              <span className="mt-1.5 w-1 h-1 rounded-full bg-luxury-gold/60 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ──────────────── Page ──────────────── */

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ═══════════ HERO ═══════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-luxury-black">
          {/* Subtle radial glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-luxury-gold/5 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full bg-luxury-gold/3 blur-[100px]" />
          {/* Grid texture */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(200,155,60,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,155,60,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Decorative lines */}
        <div className="absolute top-32 left-8 w-px h-48 bg-gradient-to-b from-transparent via-luxury-gold/30 to-transparent hidden lg:block" />
        <div className="absolute bottom-32 right-8 w-px h-48 bg-gradient-to-b from-transparent via-luxury-gold/30 to-transparent hidden lg:block" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto py-32">
          {/* Pretitle */}
          <p className="animate-fade-in-up text-xs lg:text-sm tracking-[0.35em] uppercase text-luxury-gold/80 mb-8 font-medium">
            Centro de Belleza Integral
          </p>

          {/* Main heading */}
          <h1 className="animate-fade-in-up-delay-1 font-serif text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-luxury-white mb-6">
            ROMEO
            <br />
            <span className="gold-text">Beauty Experts</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up-delay-2 text-base lg:text-lg text-luxury-gray-mid max-w-xl mx-auto mb-6 leading-relaxed">
            Donde el arte y la belleza se encuentran. Descubre una experiencia
            única de cuidado personal en Madrid, Cundinamarca.
          </p>

          {/* Location */}
          <p className="animate-fade-in-up-delay-2 text-sm text-luxury-gray-light/60 mb-10">
            CC Casablanca Local 074 · Madrid, Cundinamarca
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/573195279494"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.15em] uppercase font-semibold text-luxury-black bg-luxury-gold hover:bg-luxury-gold-bright rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-luxury-gold/30 hover:scale-105 active:scale-95"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
              </svg>
              Agenda tu Cita por WhatsApp
            </a>
            <button
              onClick={() =>
                document
                  .getElementById("servicios")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 px-8 py-4 text-sm tracking-[0.15em] uppercase font-medium text-luxury-white border border-luxury-gold/40 hover:border-luxury-gold rounded-full transition-all duration-300 hover:bg-luxury-gold/10"
            >
              Conoce Nuestros Servicios
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-gray-mid">
            Descubre
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-luxury-gold/60">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section id="servicios" className="relative py-24 lg:py-32">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-luxury-gold/3 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16 lg:mb-24">
            <p className="text-xs tracking-[0.3em] uppercase text-luxury-gold/70 mb-4">
              Nuestros Servicios
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-luxury-white mb-6">
              Excelencia en{" "}
              <span className="gold-text">cada detalle</span>
            </h2>
            <p className="text-luxury-gray-mid max-w-xl mx-auto leading-relaxed">
              Cuatro especialidades, una promesa: realzar tu belleza natural con
              los más altos estándares de calidad y profesionalismo.
            </p>
          </div>

          {/* Service cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-luxury-gold/10">
            {services.map((service, i) => (
              <div key={service.id} className="bg-luxury-black">
                <ServiceCard service={service} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ LOCATION ═══════════ */}
      <section id="ubicacion" className="relative py-24 lg:py-32">
        {/* Background */}
        <div className="absolute inset-0 bg-luxury-gray-dark/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-luxury-gold/3 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left: Info */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-luxury-gold/70 mb-4">
                Visítanos
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-luxury-white mb-8">
                Encuéntranos en{" "}
                <span className="gold-text">Madrid</span>
              </h2>

              <div className="space-y-8">
                {/* Address */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-luxury-gold/30 text-luxury-gold shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-luxury-white mb-1">
                      CC Casablanca
                    </h3>
                    <p className="text-luxury-gray-mid text-sm leading-relaxed">
                      Local 074
                      <br />
                      Madrid, Cundinamarca
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-luxury-gold/30 text-luxury-gold shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-luxury-white mb-1">
                      Teléfono
                    </h3>
                    <a
                      href="tel:+573195279494"
                      className="text-luxury-gold text-sm hover:text-luxury-gold-bright transition-colors"
                    >
                      319 527 9494
                    </a>
                  </div>
                </div>

                {/* Social */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-luxury-gold/30 text-luxury-gold shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-luxury-white mb-1">
                      Redes Sociales
                    </h3>
                    <div className="flex items-center gap-4">
                      <a
                        href="https://instagram.com/romeobeautyexperts"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-luxury-gray-mid hover:text-luxury-gold transition-colors text-sm"
                      >
                        @romeobeautyexperts
                      </a>
                      <span className="text-luxury-gold/30">·</span>
                      <a
                        href="#"
                        className="text-luxury-gray-mid hover:text-luxury-gold transition-colors text-sm"
                      >
                        Facebook
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Decorative card */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl border border-luxury-gold/20 bg-luxury-gray-dark/40 backdrop-blur-sm overflow-hidden p-8 lg:p-12 flex flex-col justify-center">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 border-l border-b border-luxury-gold/20 rounded-bl-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 border-r border-t border-luxury-gold/20 rounded-tr-3xl" />

                <div className="relative text-center">
                  <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 flex items-center justify-center">
                    <span className="font-serif text-3xl gold-text">R</span>
                  </div>

                  <h3 className="font-serif text-2xl text-luxury-white mb-4">
                    Horario de Atención
                  </h3>

                  <div className="space-y-4 text-sm">
                    {[
                      { day: "Lunes a Viernes", time: "9:00 AM - 7:00 PM" },
                      { day: "Sábados", time: "9:00 AM - 5:00 PM" },
                      { day: "Domingos", time: "10:00 AM - 3:00 PM" },
                    ].map(({ day, time }) => (
                      <div
                        key={day}
                        className="flex justify-between items-center py-2 border-b border-luxury-gold/10"
                      >
                        <span className="text-luxury-gray-mid">{day}</span>
                        <span className="text-luxury-gold font-medium">{time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-luxury-gold/10">
                    <p className="text-xs text-luxury-gray-mid tracking-wide uppercase">
                      Agendamiento previo recomendado
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section id="contacto" className="relative py-24 lg:py-32 overflow-hidden">
        {/* Gold glow background */}
        <div className="absolute inset-0 bg-luxury-black">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-luxury-gold/5 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-luxury-gold/3 blur-[120px]" />
        </div>

        {/* Decorative top border */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/40 to-transparent" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl lg:text-6xl text-luxury-white mb-6">
            ¿Lista para{" "}
            <span className="gold-text">transformarte</span>?
          </h2>

          <p className="text-lg text-luxury-gray-mid max-w-lg mx-auto mb-12 leading-relaxed">
            Déjanos consentirte. Reserva tu cita hoy y descubre por qué somos el
            centro de belleza preferido en Madrid.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="https://wa.me/573195279494"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-5 text-sm tracking-[0.15em] uppercase font-semibold text-luxury-black bg-luxury-gold hover:bg-luxury-gold-bright rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-luxury-gold/40 hover:scale-105 active:scale-95"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="group-hover:scale-110 transition-transform"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
              </svg>
              Escríbenos por WhatsApp
            </a>

            <a
              href="tel:+573195279494"
              className="inline-flex items-center gap-3 px-10 py-5 text-sm tracking-[0.15em] uppercase font-medium text-luxury-white border border-luxury-gold/40 hover:border-luxury-gold rounded-full transition-all duration-300 hover:bg-luxury-gold/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Llámanos
            </a>
          </div>
        </div>

        {/* Decorative bottom border */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/40 to-transparent" />
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="relative py-12 lg:py-16 bg-luxury-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <p className="font-serif text-xl tracking-widest text-luxury-white mb-1">
                ROMEO
              </p>
              <p className="text-xs tracking-[0.25em] uppercase text-luxury-gold/70">
                Beauty Experts
              </p>
            </div>

            {/* Center info */}
            <div className="text-center text-sm text-luxury-gray-mid space-y-1">
              <p>CC Casablanca Local 074 · Madrid, Cundinamarca</p>
              <p>
                <a
                  href="tel:+573195279494"
                  className="text-luxury-gold hover:text-luxury-gold-bright transition-colors"
                >
                  319 527 9494
                </a>
              </p>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com/romeobeautyexperts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-luxury-gray-mid hover:text-luxury-gold transition-colors"
                aria-label="Instagram"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-luxury-gray-mid hover:text-luxury-gold transition-colors"
                aria-label="Facebook"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-8 border-t border-luxury-gold/10 text-center">
            <p className="text-xs text-luxury-gray-mid/60">
              © {new Date().getFullYear()} Romeo Beauty Experts. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
