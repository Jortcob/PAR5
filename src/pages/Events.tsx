import { motion } from "motion/react";
import {
  Calendar,
  Users,
  Briefcase,
  Trophy,
  ChevronRight,
  MessageSquare,
  MapPin,
  Clock,
} from "lucide-react";
import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function Events() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  const formats = [
    {
      id: "team-building",
      title: "TEAM BUILDING",
      icon: Briefcase,
      desc: "Rompa la rutina con una actividad que fomenta la cohesión y el espíritu de equipo a través del golf.",
      details: [
        "Competiciones por equipos",
        "Networking guiado",
        "Clínics para principiantes",
      ],
      image: "/58e1cb5e-5698-4afa-825a-de014f8642f1.png",
    },
    {
      id: "torneo-privado",
      title: "TORNEO PRIVADO",
      icon: Trophy,
      desc: "Organizamos su propia competición corporativa con branding personalizado, premios y seguimiento en directo.",
      details: [
        "Branding en pantallas",
        "Entrega de trofeos",
        "Streaming de resultados",
      ],
      image:
        "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2076&auto=format&fit=crop",
    },
    {
      id: "afterwork",
      title: "AFTERWORK & CÓCTEL",
      icon: Users,
      desc: "El cierre perfecto para la jornada laboral. Golf social combinado con nuestro servicio premium de catering.",
      details: [
        "Música y ambiente exclusivo",
        "Canapés y bebidas premium",
        "Reservado de simuladores",
      ],
      image: "/3cb1237b-03ee-431d-96db-c513fe473111.png",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Eventos Corporativos y Empresas | PAR5 Sevilla"
        description="Eventos B2B, Team Building y Torneos Privados en el mejor centro de golf indoor de Sevilla. Soluciones a medida para empresas y grupos."
        canonical="/eventos"
      />

      {/* Hero Section */}
      <section className="relative min-h-[620px] xl:min-h-[80vh] flex items-center justify-center overflow-hidden bg-forest pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2069&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-30 bg-fixed"
            alt="Corporate Events"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.3em] md:tracking-[0.6em] font-black mb-8 block">
              Soluciones B2B
            </span>
            <h1 className="text-4xl md:text-7xl xl:text-8xl font-serif text-white mb-8 tracking-tighter leading-tight">
              Eventos que <br />
              <span className="text-gold italic font-light">
                hacen historia
              </span>
              .
            </h1>
            <p className="text-white/60 text-base md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-12">
              Transformamos la experiencia corporativa uniendo tecnología,
              deporte y networking en el entorno más exclusivo de Sevilla.
            </p>
            <Link
              to="/contacto"
              className="kinetic-gradient text-white !px-16 !py-5 !text-[11px] uppercase tracking-[0.2em] font-black rounded-full shadow-2xl shadow-gold/20"
            >
              Solicitar Propuesta
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32 xl:py-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 xl:gap-16">
          {formats.map((format, idx) => (
            <motion.div
              key={format.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[4/5] rounded-[2.5rem] xl:rounded-[3rem] overflow-hidden mb-8 xl:mb-10 shadow-2xl relative">
                <img
                  src={format.image}
                  alt={format.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest to-transparent opacity-60"></div>
                <div className="absolute bottom-8 left-8 md:bottom-10 md:left-10">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gold rounded-2xl flex items-center justify-center text-forest shadow-xl">
                    <format.icon
                      size={24}
                      className="md:w-[28px] md:h-[28px]"
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif text-forest mb-6 tracking-tight uppercase">
                {format.title}
              </h3>
              <p className="text-mate/50 text-sm leading-relaxed mb-8 font-light">
                {format.desc}
              </p>
              <ul className="space-y-3 mb-10">
                {format.details.map((detail, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-mate/70 text-[9px] md:text-[10px] font-black uppercase tracking-widest leading-tight"
                  >
                    <div className="w-1 h-1 bg-gold rounded-full shrink-0"></div>
                    {detail}
                  </li>
                ))}
              </ul>
              <Link
                to="/contacto"
                className="text-gold font-black text-[10px] uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-3 transition-transform"
              >
                Consultar Disponibilidad <ChevronRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/*{/* Example Agenda */}

      {/*<section className="py-24 md:py-40 bg-offwhite border-y border-forest/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 space-y-12">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-black block text-center lg:text-left">
                La Experiencia
              </span>
              <h2 className="text-4xl md:text-7xl font-serif text-forest tracking-tighter text-center lg:text-left">
                Agenda <br />
                <span className="italic font-light">Tipo PAR5</span>
              </h2>
              <p className="text-mate/50 text-base md:text-lg font-light leading-relaxed text-center lg:text-left">
                Cada evento es único. Aquí un ejemplo de cómo estructuramos una
                jornada corporativa de alto nivel.
              </p>

              <div className="space-y-10">
                {[
                  {
                    time: "18:30",
                    title: "Recepción & Welcome Cocktail",
                    desc: "Acreditaciones y primera toma de contacto con bebidas premium.",
                  },
                  {
                    time: "19:00",
                    title: "Clínic con Pros & Práctica",
                    desc: "Nuestros instructores introducen los fundamentos a los principiantes.",
                  },
                  {
                    time: "20:00",
                    title: "Competición Team Building",
                    desc: "Torneo social por equipos en simuladores Trackman 4.",
                  },
                  {
                    time: "21:30",
                    title: "Entrega de Premios & Cierre",
                    desc: "Momento de networking final y reconocimiento a los ganadores.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 md:gap-8 group">
                    <div className="flex flex-col items-center">
                      <div className="text-gold font-serif text-lg md:text-xl">
                        {item.time}
                      </div>
                      <div className="w-px flex-grow bg-gold/20 mt-4 group-last:hidden"></div>
                    </div>
                    <div className="pb-8">
                      <h4 className="text-forest font-serif text-xl md:text-2xl mb-2 leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-mate/40 text-xs md:text-sm font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 relative w-full max-w-xl mx-auto">
              <div className="aspect-square rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&q=80"
                  className="w-full h-full object-cover"
                  alt="Golf Event"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-6 -right-6 md:-top-12 md:-right-12 w-48 h-48 md:w-80 md:h-80 bg-gold/10 rounded-full blur-[60px] md:blur-[100px] -z-10"></div>
              <div className="md:absolute md:-bottom-10 md:-left-10 mt-8 md:mt-0 glass-card p-8 md:p-12 md:max-w-sm z-20 shadow-2xl border border-white/20">
                <p className="text-lg md:text-xl font-serif text-forest italic leading-relaxed">
                  "Fue el mejor evento de empresa que hemos organizado. La
                  tecnología Trackman dejó a todos impresionados."
                </p>
                <div className="mt-8 flex items-center gap-6">
                  <div className="w-10 h-px bg-gold"></div>
                  <p className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-mate/40">
                    CEO Tech Corp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Final */}
      <section className="py-24 md:py-32 xl:py-48 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-12 md:space-y-16"
        >
          <div className="w-20 h-20 md:w-24 md:h-24 bg-forest rounded-2xl md:rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-forest/20">
            <MessageSquare className="text-gold" size={32} />
          </div>
          <h2 className="text-4xl md:text-7xl xl:text-8xl font-serif text-forest leading-[1.1] md:leading-[0.9] tracking-tighter">
            ¿Hablamos de <br />
            <span className="text-gold italic font-light">
              su próximo evento?
            </span>
          </h2>
          <p className="text-mate/40 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Nuestro equipo de eventos está preparado para diseñar una
            experiencia a la medida de sus objetivos comerciales y sociales.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center items-center">
            <Link
              to="/contacto"
              className="kinetic-gradient text-white w-full sm:w-auto !px-12 md:!px-20 !py-5 md:!py-6 !text-[11px] uppercase tracking-[0.3em] font-black rounded-full shadow-2xl shadow-gold/20 hover:scale-105 transition-transform"
            >
              Contactar Ahora
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
