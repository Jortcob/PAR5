import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Target,
  Users,
  Zap,
  BookOpen,
  ChevronRight,
  Award,
  Dumbbell,
  BarChart3,
  GraduationCap,
} from "lucide-react";
import SEO from "../components/SEO";

const programs = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Junior Academy",
    description:
      "Formamos a las futuras estrellas del golf desde los 6 hasta los 18 años. Diversión y técnica en un entorno seguro.",
    features: [
      "Clases en grupo reducidos",
      "Metodología lúdica",
      "Seguimiento trimestral",
    ],
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Iniciación Adultos",
    description:
      "El punto de partida perfecto. Aprende los fundamentos del swing con la mejor tecnología desde el primer día.",
    features: [
      "Material incluido",
      "Grupos de máximo 4 personas",
      "Fundamentos de swing y putt",
    ],
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Performance Elite",
    description:
      "Para jugadores con hándicap bajo que buscan optimizar cada detalle de su juego mediante análisis de datos.",
    features: [
      "Análisis Trackman iO",
      "Estudio biomecánico",
      "Gestión de campo y estrategia",
    ],
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Clases Particulares",
    description:
      "Entrenamiento 1 a 1 totalmente personalizado para enfocarnos en tus objetivos específicos.",
    features: [
      "Video análisis HD",
      "Plan de entrenamiento digital",
      "Flexibilidad horaria",
    ],
  },
];

const technologies = [
  {
    title: "Trackman iO",
    description:
      "La tecnología líder mundial en análisis de golpeo, diseñada específicamente para entornos indoor con precisión milimétrica.",
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80",
  },
  {
    title: "Video Análisis 4K",
    description:
      "Cámaras de alta velocidad que capturan cada micro-movimiento de tu swing para una corrección visual inmediata.",
    img: "https://images.unsplash.com/photo-1622322062635-4340d046903f?auto=format&fit=crop&q=80",
  },
];

export default function Academy() {
  return (
    <div className="bg-offwhite">
      <SEO
        title="Academia de Golf Indoor"
        description="Mejora tu swing con instructores profesionales y tecnología Trackman 4. Clases individuales y grupales en Sevilla."
        canonical="/academia"
      />
      {/* Hero Section - Elite Professional Focus */}
      <section className="relative min-h-screen flex items-center bg-forest py-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1540304453412-25492f392261?auto=format&fit=crop&q=80"
            alt="Elite Professional Golfer"
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Capas de degradado para profundidad y legibilidad elitista */}
          <div className="absolute inset-0 bg-linear-to-r from-forest via-forest/40 to-transparent opacity-90" />
          <div className="absolute inset-0 bg-linear-to-t from-forest via-transparent to-transparent opacity-70" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="pt-16 md:pt-24"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-gold" />
                <span className="text-gold font-bold uppercase tracking-[0.6em] text-[10px]">
                  Centro de Alto Rendimiento
                </span>
              </div>
              <h1 className="text-6xl md:text-9xl font-serif text-white mb-10 leading-[0.95] tracking-tighter">
                Diseñando <br />
                <span className="text-gold font-light italic">
                  Tu Nuevo Swing
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-12 max-w-2xl border-l border-gold/30 pl-8">
                Descubre un método completamente distinto en la enseñanza de
                golf en Sevilla. Dirigida por nuestro equipo de expertos, la
                academia PAR 5 combina formación continuada y el feedback
                constante de TrackMan para llevar tu juego a otro nivel.
              </p>
              <div className="flex flex-wrap gap-8 items-center">
                <button
                  onClick={() => (window.location.href = "/sobre-nosotros")}
                  className="btn-primary hover:scale-105 transition-transform"
                >
                  Conocer Nuestra Historia
                </button>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-4 shrink-0">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://picsum.photos/seed/golf${i}/100/100`}
                        className="w-12 h-12 rounded-full border-2 border-forest ring-1 ring-gold/20"
                        alt="Pro Player"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                    <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-forest text-[10px] font-black border-2 border-forest">
                      +100
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold">
                    Jugadores con hándicap bajo confían en nosotros
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Methodology Section - Structured & Professional */}
      <section className="py-40 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5">
            <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
              El Método
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-forest mb-12 leading-tight tracking-tighter">
              Análisis del <br />
              <span className="italic">Swing Pro</span>
            </h2>
            <p className="text-xl text-mate/60 font-light mb-16 leading-relaxed">
              En PAR 5 Sevilla hemos encontrado la mezcla perfecta de un
              aprendizaje metódico, sencillo y eficiente. Bajo la dirección
              técnica, nuestro equipo humano le asegura que la experiencia
              merecerá la pena.
            </p>

            <div className="grid grid-cols-1 gap-12">
              <div className="group">
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-4xl font-serif text-gold opacity-30 group-hover:opacity-100 transition-opacity">
                    01
                  </span>
                  <h4 className="font-serif text-2xl text-forest">
                    Feedback TrackMan
                  </h4>
                </div>
                <p className="text-mate/50 pl-16 border-l border-forest/5 group-hover:border-gold transition-colors py-4">
                  Entender mucho más rápido y de manera más sencilla lo que
                  necesitamos para vuestro golf gracias a los datos en tiempo
                  real.
                </p>
              </div>
              <div className="group">
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-4xl font-serif text-gold opacity-30 group-hover:opacity-100 transition-opacity">
                    02
                  </span>
                  <h4 className="font-serif text-2xl text-forest">
                    Formación Continuada
                  </h4>
                </div>
                <p className="text-mate/50 pl-16 border-l border-forest/5 group-hover:border-gold transition-colors py-4">
                  Un grupo de profesionales cualificados y en constante
                  actualización técnica para ofrecerte lo último en pedagogía
                  deportiva.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative grid grid-cols-2 gap-6 h-150">
              <div className="bg-forest rounded-[3rem] overflow-hidden group shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&q=80"
                  className="w-full h-full object-cover grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100"
                  alt="Swing Analysis Detail"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-10 left-10">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gold rounded-full animate-pulse shadow-[0_0_10px_#d4af37]" />
                    <span className="text-[8px] text-gold font-black uppercase tracking-[0.4em]">
                      Biomechanical Scan
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 border border-white/5 rounded-[3rem] pointer-events-none" />
              </div>
              <div className="flex flex-col gap-6">
                <div className="h-2/3 rounded-[3rem] overflow-hidden shadow-2xl relative">
                  <img
                    src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80"
                    className="w-full h-full object-cover"
                    alt="Precision"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gold/20 mix-blend-multiply" />
                </div>
                <div className="h-1/3 bg-gold rounded-[3rem] p-10 flex flex-col justify-end text-forest group hover:bg-forest hover:text-gold transition-all duration-500">
                  <span className="text-[10px] uppercase font-bold tracking-[0.3em]">
                    Trackman Verified
                  </span>
                  <h4 className="text-3xl font-serif leading-none mt-2">
                    Tecnología <br />
                    de Tour
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs - Elevated Bento Grid */}
      <section className="py-40 bg-forest relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
                Experiencia Exclusiva
              </span>
              <h2 className="text-5xl md:text-7xl font-serif text-white tracking-tighter">
                Programas de <br />
                <span className="text-gold italic font-light">Alto Valor</span>
              </h2>
            </div>
            <p className="text-white/40 max-w-sm mb-4 border-l border-white/10 pl-8 text-sm italic">
              "La diferencia entre un jugador amateur y uno de élite reside en
              la consistencia de su sistema de entrenamiento."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-200">
            {/* Group Classes - Large Card Link */}
            <Link
              to="/tarifas"
              className="md:col-span-8 group relative overflow-hidden rounded-[4rem] bg-white/5 border border-white/10 p-16 flex flex-col justify-between hover:bg-white/10 transition-all duration-500 shadow-xl hover:shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&q=80"
                alt="Formación Grupal"
                className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="relative">
                <div className="flex items-center gap-4 text-gold mb-8">
                  <Users className="w-8 h-8" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">
                    Entrenamiento Grupal
                  </span>
                </div>
                <h3 className="text-5xl font-serif text-white mb-6">
                  Clases en <br />
                  Grupo
                </h3>
                <p className="text-white/50 max-w-md leading-relaxed text-lg">
                  Una solución exclusiva para clases grupales: un espacio
                  optimizado con 2 simuladores de alta precisión y áreas Well
                  Putt para perfeccionar todas las áreas del juego en un entorno
                  controlado y profesional.
                </p>
              </div>
              <div className="relative flex justify-between items-end">
                <ul className="grid grid-cols-2 gap-x-12 gap-y-4">
                  {[
                    "Entorno Seguro",
                    "Metodología Divertida",
                    "Mezcla Metódica",
                    "Eficiencia Técnica",
                  ].map((f, i) => (
                    <li
                      key={i}
                      className="text-[10px] text-white/70 uppercase tracking-widest flex items-center gap-2"
                    >
                      <span className="w-1 h-1 bg-gold rounded-full" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-forest transition-all">
                  <ChevronRight />
                </div>
              </div>
            </Link>

            {/* Private Sessions - Vertical Card Link */}
            <Link
              to="/tarifas"
              className="md:col-span-4 group relative overflow-hidden rounded-[4rem] bg-gold p-12 flex flex-col justify-between text-forest hover:bg-[#c5a02d] transition-all duration-500 shadow-xl hover:shadow-2xl"
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-forest/10 flex items-center justify-center mb-8 group-hover:bg-forest/20 transition-colors">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-4xl font-serif mb-6 leading-tight">
                  Clases Individuales
                </h3>
                <p className="text-forest/80 text-sm leading-relaxed mb-4">
                  Sesiones 1:1 de máximo rendimiento. Un pro, un alumno, un
                  objetivo: la perfección.
                </p>
                <div className="flex items-center gap-2 text-forest/40 uppercase tracking-widest text-[8px] font-black group-hover:text-forest transition-colors">
                  <span>Ver todas las tarifas</span>
                  <ChevronRight
                    size={12}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
              <div className="relative pt-12 mt-12 border-t border-forest/10">
                <span className="text-[8px] uppercase font-bold tracking-widest block mb-1 opacity-60">
                  Starting from
                </span>
                <span className="text-3xl font-serif">
                  75€ <span className="text-sm">/ sesión</span>
                </span>
              </div>
            </Link>

            {/* Other Programs - Wide Cards Link */}
            <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                to="/tarifas"
                className="group relative overflow-hidden rounded-[4rem] bg-white/5 border border-white/10 p-12 hover:bg-white/10 transition-all shadow-lg hover:shadow-xl"
              >
                <Target className="w-8 h-8 text-gold mb-6" />
                <h4 className="text-2xl font-serif text-white mb-2">
                  Iniciación Executive
                </h4>
                <p className="text-white/40 text-sm italic mb-6">
                  Optimizado para agendas apretadas. Aprende los fundamentos en
                  tiempo récord.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gold uppercase font-bold tracking-widest">
                    Ver Detalles y Precios
                  </span>
                  <ChevronRight className="text-white/20 group-hover:text-gold transition-colors transform group-hover:translate-x-1" />
                </div>
              </Link>
              <Link
                to="/tarifas"
                className="group relative overflow-hidden rounded-[4rem] bg-white/5 border border-white/10 p-12 hover:bg-white/10 transition-all shadow-lg hover:shadow-xl"
              >
                <Award className="w-8 h-8 text-gold mb-6" />
                <h4 className="text-2xl font-serif text-white mb-2">
                  Performance Elite
                </h4>
                <p className="text-white/40 text-sm italic mb-6">
                  Auditoría completa de juego bajo presión y gestión de
                  hándicap.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gold uppercase font-bold tracking-widest">
                    Ver Detalles y Precios
                  </span>
                  <ChevronRight className="text-white/20 group-hover:text-gold transition-colors transform group-hover:translate-x-1" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section - Minimalist & Elitist */}
      <section className="py-40 bg-offwhite">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center border-y border-forest/10 py-24">
            <h2 className="text-5xl md:text-8xl font-serif text-forest mb-12 tracking-tighter">
              Descubra <br />{" "}
              <span className="text-gold italic font-light">
                Nuestra Esencia
              </span>
            </h2>
            <p className="text-xl text-mate/40 max-w-2xl mx-auto mb-16 font-light">
              Detrás de cada golpe hay una filosofía. Le invitamos a conocer el
              origen del proyecto PAR 5 Sevilla y los valores que definen
              nuestra manera de entender el golf de alto rendimiento.
            </p>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              <button
                onClick={() => (window.location.href = "/sobre-nosotros")}
                className="btn-primary px-16"
              >
                Saber Más Sobre Nosotros
              </button>
              <div className="text-left md:border-l md:pl-8 border-forest/10">
                <p className="text-[10px] uppercase font-bold tracking-widest text-forest">
                  Dirección Técnica
                </p>
                <p className="text-[10px] uppercase tracking-widest text-mate/40 italic">
                  PAR 5 Academy Sevilla
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
