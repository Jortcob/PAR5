import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { Target, Users, Zap, ChevronRight, Award, X } from "lucide-react";
import Logo from "../components/Logo";
import SEO from "../components/SEO";

const academyInsightCards = [
  {
    label: "Biomechanical Scan",
    title: "Análisis biomecánico del swing",
    image: "/Player_hitting.jpg",
    imageFit: "cover",
    paragraphs: [
      "Estudiamos la postura, la rotación, el plano del palo y la secuencia corporal para detectar qué está limitando la regularidad de su golpe.",
      "El objetivo no es cambiar su swing por completo, sino identificar los ajustes con mayor impacto y convertirlos en sensaciones simples de repetir.",
    ],
  },
  {
    label: "TrackMan 4 Data",
    title: "Precisión en cada golpe",
    image: "/RANGE_SCREENS.jpg",
    imageFit: "cover",
    paragraphs: [
      "TRACKMAN IO mide datos de bola y palo en tiempo real: velocidad, ángulo de lanzamiento, spin, trayectoria, dispersión y eficiencia del impacto.",
      "Esta lectura permite comparar lo que el jugador siente con lo que realmente ocurre en el impacto, reduciendo la incertidumbre y acelerando la toma de decisiones técnicas.",
    ],
  },
  {
    label: "TRACKMAN IO Verified",
    title: "Tecnología de Tour",
    image: "/Trackman4iO-1200x820.png",
    imageFit: "contain",
    paragraphs: [
      "Aplicamos herramientas y criterios de entrenamiento utilizados en entornos de alto rendimiento para diseñar sesiones más precisas, visuales y orientadas a resultados.",
      "Con esta información, cada clase se apoya en evidencias objetivas. Usted ve qué ocurre, por qué ocurre y qué método de entrenamiento debe seguir para progresar.",
    ],
  },
];

const whatsappCommunityUrl =
  import.meta.env.VITE_WHATSAPP_COMMUNITY_URL ||
  "https://wa.me/34604901667?text=Hola%2C%20quiero%20unirme%20a%20la%20comunidad%20de%20WhatsApp%20de%20PAR5";

const certificationImages = [
  {
    src: "/Bioswing-dynamics.png",
    alt: "BioSwing Dynamics",
  },
  {
    src: "/fitleist-performance.png",
    alt: "Titleist Performance Institute",
  },
  {
    src: "/golf-lab-certified.png",
    alt: "Golf Lab Certified",
  },
  {
    src: "/Pga-espana.png",
    alt: "PGA España",
  },
  {
    src: "/RFEDG-escuela-nacional.png",
    alt: "Real Federación Española de Golf Escuela Nacional",
  },
  {
    src: "/samrt2move-certified.png",
    alt: "Smart2Move Certified",
  },
  {
    src: "/Sportsbox-3dgolf.png",
    alt: "Sportsbox 3D Golf",
  },
  {
    src: "/Swing-catalyst.png",
    alt: "Swing Catalyst",
  },
];

const trainingTechnologies = [
  {
    title: "FlightScope",
    logo: "/flightscope.png",
    text: "Radar de medición y análisis del vuelo de bola que permite estudiar parámetros clave del golpe y optimizar el rendimiento del jugador.",
  },
  {
    title: "SportBox AI",
    logo: "/sportboxai.png",
    text: "Sistema de análisis biomecánico en 3D que permite evaluar el movimiento del swing y mejorar la eficiencia del gesto técnico.",
  },
  {
    title: "Smart2Move",
    logo: "/smart2move.png",
    text: "Tecnología de medición de fuerzas y presiones durante el swing para comprender cómo interactúa el jugador con el suelo y mejorar la transferencia de energía.",
  },
];

export default function Academy() {
  const [selectedInsight, setSelectedInsight] = useState<
    (typeof academyInsightCards)[number] | null
  >(null);

  return (
    <div className="bg-offwhite min-h-screen">
      <SEO
        title="Academia PAR5 Sevilla | Su Camino al Siguiente Nivel"
        description="Método de enseñanza basado en datos, instructores certificados y programas para todas las edades. PAR5 START, IMPROVE y Alto Rendimiento."
        canonical="/academia"
      />
      {/* Hero Section - Elite Professional Focus */}
      <section className="relative min-h-[760px] xl:min-h-screen flex items-center bg-forest pt-32 pb-20 md:py-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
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
              className="pt-8 md:pt-24"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-gold" />
                <span className="text-gold font-bold uppercase tracking-[0.3em] md:tracking-[0.6em] text-[10px]">
                  Su camino al siguiente nivel
                </span>
              </div>
              <h1 className="text-5xl md:text-8xl xl:text-9xl font-serif text-white mb-10 leading-[0.95] tracking-tighter">
                Academia <br />
                <span className="mt-4 flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-5">
                  <Logo
                    className="h-12 md:h-20 xl:h-24 w-auto"
                    variant="light"
                  />
                  <span className="text-gold font-light italic text-4xl md:text-7xl xl:text-8xl">
                    Sevilla
                  </span>
                </span>
              </h1>
              <p className="text-lg md:text-2xl text-white/80 font-light leading-relaxed mb-12 max-w-2xl border-l border-gold/30 pl-6 md:pl-8">
                Método de enseñanza basado en datos, instructores certificados y
                programas diseñados para que cada golpe cuente. En PAR5 el
                progreso es visible desde la primera sesión.
              </p>
              <div className="flex flex-wrap gap-8 items-center">
                <Link
                  to="/contacto"
                  className="kinetic-gradient text-white !px-12 !py-5 !text-[11px] uppercase tracking-[0.2em] font-black rounded-full shadow-2xl shadow-gold/20"
                >
                  Mejorar su Swing
                </Link>
                <a
                  href={whatsappCommunityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Unirse a la comunidad de WhatsApp de PAR5"
                  className="flex items-center gap-4 w-full md:w-auto group/community"
                >
                  <div className="flex -space-x-4 shrink-0">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://picsum.photos/seed/golf${i}/100/100`}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-forest ring-1 ring-gold/20"
                        alt="Pro Player"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gold flex items-center justify-center text-forest text-[10px] font-black border-2 border-forest">
                      +100
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-white/50 group-hover/community:text-gold font-bold leading-tight max-w-[150px] md:max-w-none transition-colors">
                    Jugadores han transformado su juego
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instructor - Daniel Herce */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-start">
            <div className="lg:col-span-6 xl:col-span-7">
              <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-4 block">
                Profesor de la Academia PAR5
              </span>
              <h3 className="text-4xl md:text-6xl font-serif text-forest mb-4">
                Daniel Herce
              </h3>
              <p className="text-gold text-[10px] uppercase tracking-[0.25em] font-black mb-8">
                PGA Professional · Director y Head Coach de Metas Golf Academy
              </p>
              <div className="space-y-5 text-mate/70 leading-relaxed mb-8">
                <p>
                  Daniel Herce es el profesor de nuestra academia. Profesional
                  PGA y Técnico Deportivo de Golf por la Real Federación
                  Española de Golf, aporta a PAR5 una metodología de enseñanza
                  basada en planificación, análisis técnico y mejora medible.
                </p>
                <p>
                  Su trabajo acompaña a jugadores de todos los niveles, desde
                  iniciación hasta alto rendimiento, con programas adaptados a
                  niños, jóvenes, adultos, amateurs y golfistas de competición.
                </p>
                <p>
                  En sus sesiones integra biomecánica, análisis del movimiento y
                  tecnología aplicada para que cada alumno entienda qué ocurre
                  en su swing, qué debe cambiar y cómo convertirlo en progreso
                  real dentro del campo.
                </p>
              </div>
              <Link
                to="/contacto?asunto=academia"
                className="kinetic-gradient inline-flex text-white !px-8 !py-3 rounded-full hover:scale-105 transition-transform text-center font-black uppercase tracking-widest text-[10px]"
              >
                Solicitar Clase con Daniel
              </Link>
            </div>
            <div className="lg:col-span-6 xl:col-span-5 rounded-[2rem] border border-forest/10 bg-forest p-8 md:p-10 text-white shadow-2xl">
              <span className="text-gold text-[10px] uppercase tracking-[0.35em] font-black mb-4 block">
                Tecnología aplicada al entrenamiento de golf
              </span>
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                Para el análisis y mejora del swing, Daniel Herce utiliza
                tecnología avanzada empleada en el entrenamiento profesional.
              </p>
              <div className="space-y-6">
                {trainingTechnologies.map((tool) => (
                  <div
                    key={tool.title}
                    className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
                  >
                    <div className="mb-2 flex items-center gap-4">
                      <img
                        src={tool.logo}
                        alt={`${tool.title} logo`}
                        className="h-9 w-9 shrink-0 object-contain"
                        loading="lazy"
                      />
                      <h4 className="font-serif text-2xl text-gold">
                        {tool.title}
                      </h4>
                    </div>
                    <p className="text-white/55 text-sm leading-relaxed">
                      {tool.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section - Structured & Professional */}
      <section className="py-24 md:py-32 xl:py-40 container mx-auto px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-stretch">
          <div className="lg:col-span-5">
            <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block text-center lg:text-left">
              El Método
            </span>
            <h2 className="text-4xl md:text-7xl font-serif text-forest mb-12 leading-tight tracking-tighter text-center lg:text-left">
              Análisis del <br />
              <span className="italic font-light">Swing Pro</span>
            </h2>
            <p className="text-lg md:text-xl text-mate/60 font-light mb-16 leading-relaxed text-center lg:text-left">
              En PAR 5 Sevilla hemos encontrado la mezcla perfecta de un
              aprendizaje metódico, sencillo y eficiente. Bajo la dirección
              técnica, nuestro equipo humano le asegura que la experiencia
              merecerá la pena.
            </p>

            <div className="grid grid-cols-1 gap-12">
              <div className="group">
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-3xl md:text-4xl font-serif text-gold opacity-30 group-hover:opacity-100 transition-opacity">
                    01
                  </span>
                  <h4 className="font-serif text-xl md:text-2xl text-forest uppercase">
                    Feedback TrackMan
                  </h4>
                </div>
                <div className="pl-16 border-l border-forest/5 group-hover:border-gold transition-colors py-4 space-y-5">
                  <p className="text-mate/55 text-sm leading-relaxed">
                    TrackMan nos permite convertir cada golpe en información
                    útil: trayectoria, velocidad, ángulo de ataque, spin,
                    dispersión y eficiencia del impacto. Con esos datos
                    identificamos qué está ocurriendo en su swing y qué ajuste
                    tendrá mayor efecto en su juego.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Diagnóstico objetivo desde la primera sesión.",
                      "Correcciones claras, medibles y fáciles de repetir.",
                      "Seguimiento de evolución para confirmar cada mejora.",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[10px] uppercase tracking-widest font-bold text-mate/45 leading-relaxed"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-gold shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="group">
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-3xl md:text-4xl font-serif text-gold opacity-30 group-hover:opacity-100 transition-opacity">
                    02
                  </span>
                  <h4 className="font-serif text-xl md:text-2xl text-forest uppercase">
                    Formación Continuada
                  </h4>
                </div>
                <div className="pl-16 border-l border-forest/5 group-hover:border-gold transition-colors py-4 space-y-5">
                  <p className="text-mate/55 text-sm leading-relaxed">
                    Nuestro equipo trabaja con una metodología viva: revisión
                    técnica, criterios comunes de enseñanza y actualización
                    constante en tecnología, biomecánica y pedagogía deportiva.
                    Así cada alumno recibe una explicación coherente, práctica y
                    adaptada a su nivel.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Plan de trabajo personalizado según objetivos.",
                      "Ejercicios progresivos para consolidar sensaciones.",
                      "Comunicación sencilla entre dato técnico y práctica real.",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[10px] uppercase tracking-widest font-bold text-mate/45 leading-relaxed"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-gold shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex items-end pb-8">
            <div className="relative mx-auto grid max-w-[560px] grid-cols-4 grid-rows-4 gap-7 md:gap-9">
              <button
                type="button"
                onClick={() => setSelectedInsight(academyInsightCards[0])}
                className="col-span-3 row-span-3 aspect-square bg-forest rounded-[2rem] overflow-hidden group shadow-2xl relative text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Ver información sobre análisis biomecánico"
              >
                <img
                  src="/Player_hitting.jpg"
                  className="w-full h-full object-cover grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100"
                  alt="Swing Analysis Detail"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-8 left-8 md:top-10 md:left-10">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gold rounded-full animate-pulse shadow-[0_0_10px_#00C389]" />
                    <span className="text-[8px] text-gold font-black uppercase tracking-[0.2em] md:tracking-[0.4em] leading-none">
                      Biomechanical Scan
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 border border-white/5 rounded-[2rem] md:rounded-[3rem] pointer-events-none" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedInsight(academyInsightCards[1])}
                className="col-start-2 col-span-3 row-start-2 row-span-3 aspect-square rounded-[2rem] overflow-hidden shadow-2xl relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Ver información sobre tecnología TRACKMAN IO"
              >
                <img
                  src="/RANGE_SCREENS.jpg"
                  className="w-full h-full object-cover"
                  alt="Precision"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gold/20 mix-blend-multiply" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Programs - Elevated Bento Grid */}
      <section className="py-24 md:py-32 xl:py-40 bg-forest relative overflow-hidden text-center md:text-left">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-20 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
                Experiencia Exclusiva
              </span>
              <h2 className="text-4xl md:text-6xl xl:text-7xl font-serif text-white tracking-tighter">
                Programas de <br />
                <span className="text-gold italic font-light">Alto Valor</span>
              </h2>
            </div>
            <div className="hidden md:block max-w-sm mb-4 border-l border-white/10 pl-8">
              <p className="text-white/40 text-sm italic">
                "La diferencia entre un jugador amateur y uno de élite reside en
                la consistencia de su sistema de entrenamiento."
              </p>
              <p className="mt-4 text-[9px] uppercase tracking-[0.3em] font-black text-gold">
                Directores de PAR5
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto">
            {/* Group Classes - Large Card Link */}
            <Link
              to="/contacto?asunto=academia"
              className="col-span-12 md:col-span-8 group relative overflow-hidden rounded-[2.5rem] xl:rounded-[4rem] bg-white/5 border border-white/10 p-8 md:p-12 xl:p-16 flex flex-col justify-between hover:bg-white/10 transition-all duration-500 shadow-xl hover:shadow-2xl"
            >
              <img
                src="/BALL_AND_IRON.jpg"
                alt="Formación Grupal"
                className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="relative mb-12">
                <div className="flex items-center justify-center md:justify-start gap-4 text-gold mb-8">
                  <Users className="w-6 h-6 md:w-8 md:h-8" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">
                    Entrenamiento Grupal
                  </span>
                </div>
                <h3 className="text-4xl xl:text-5xl font-serif text-white mb-6 leading-tight">
                  Clases en <br />
                  Grupo
                </h3>
                <p className="text-white/50 max-w-md leading-relaxed text-base md:text-lg">
                  Una solución exclusiva para clases grupales: un espacio
                  optimizado con 2 simuladores de alta precisión y áreas Well
                  Putt para perfeccionar todas las áreas del juego.
                </p>
              </div>
              <div className="relative flex flex-col md:flex-row justify-between items-center md:items-end gap-12 mt-auto">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4 text-left w-full md:w-auto">
                  {[
                    "Entorno Seguro",
                    "Metodología Divertida",
                    "Mezcla Metódica",
                    "Eficiencia Técnica",
                  ].map((f, i) => (
                    <li
                      key={i}
                      className="text-[9px] md:text-[10px] text-white/70 uppercase tracking-widest flex items-center gap-3"
                    >
                      <span className="w-1 h-1 bg-gold rounded-full shrink-0" />{" "}
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-gold flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-forest transition-all shrink-0">
                  <ChevronRight size={24} />
                </div>
              </div>
            </Link>

            {/* Private Sessions - Vertical Card Link */}
            <Link
              to="/contacto?asunto=academia"
              className="col-span-12 md:col-span-4 group relative overflow-hidden rounded-[2.5rem] xl:rounded-[4rem] bg-gold p-8 md:p-10 xl:p-12 flex flex-col justify-between text-forest hover:bg-gold-hover transition-all duration-500 shadow-xl hover:shadow-2xl"
            >
              <div className="relative mb-12">
                <div className="w-12 h-12 rounded-2xl bg-forest/10 flex items-center justify-center mb-10 group-hover:bg-forest/20 transition-colors mx-auto md:mx-0">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
                  Clases Individuales
                </h3>
                <p className="text-forest/80 text-sm leading-relaxed mb-6">
                  Sesiones 1:1 de máximo rendimiento. Un pro, un alumno, un
                  objetivo: la perfección.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2 text-forest/60 uppercase tracking-widest text-[9px] font-black group-hover:text-forest transition-colors">
                  <span>Dar de alta en academia</span>
                  <ChevronRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
              <div className="relative pt-10 mt-auto border-t border-forest/10">
                <span className="text-[9px] uppercase font-bold tracking-widest block mb-2 opacity-60">
                  Plan personalizado
                </span>
                <span className="text-2xl md:text-3xl font-serif leading-tight">
                  Solicitar información
                </span>
              </div>
            </Link>

            {/* Other Programs - Wide Cards Link */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 pb-20 md:pb-0">
              <Link
                to="/contacto?asunto=academia"
                className="group relative overflow-hidden rounded-[2.5rem] xl:rounded-[4rem] bg-white/5 border border-white/10 p-8 md:p-10 xl:p-12 hover:bg-white/10 transition-all shadow-lg hover:shadow-xl text-left flex flex-col justify-between min-h-[260px] xl:min-h-[300px]"
              >
                <div>
                  <Target className="w-8 h-8 text-gold mb-8" />
                  <h4 className="text-2xl font-serif text-white mb-4">
                    Iniciación Executive
                  </h4>
                  <p className="text-white/40 text-sm italic mb-8">
                    Optimizado para agendas apretadas. Aprenda los fundamentos
                    en tiempo récord.
                  </p>
                </div>
                <div className="flex justify-between items-center mt-auto pt-6 border-t border-white/5">
                  <span className="text-[10px] text-gold uppercase font-bold tracking-widest">
                    Solicitar Información
                  </span>
                  <ChevronRight className="text-white/20 group-hover:text-gold transition-colors transform group-hover:translate-x-1" />
                </div>
              </Link>
              <Link
                to="/contacto?asunto=academia"
                className="group relative overflow-hidden rounded-[2.5rem] xl:rounded-[4rem] bg-white/5 border border-white/10 p-8 md:p-10 xl:p-12 hover:bg-white/10 transition-all shadow-lg hover:shadow-xl text-left flex flex-col justify-between min-h-[260px] xl:min-h-[300px]"
              >
                <div>
                  <Award className="w-8 h-8 text-gold mb-8" />
                  <h4 className="text-2xl font-serif text-white mb-4">
                    Performance Élite
                  </h4>
                  <p className="text-white/40 text-sm italic mb-8">
                    Auditoría completa de juego bajo presión y gestión de
                    hándicap.
                  </p>
                </div>
                <div className="flex justify-between items-center mt-auto pt-6 border-t border-white/5">
                  <span className="text-[10px] text-gold uppercase font-bold tracking-widest">
                    Solicitar Información
                  </span>
                  <ChevronRight className="text-white/20 group-hover:text-gold transition-colors transform group-hover:translate-x-1" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section - Minimalist & Elitist */}
      <section className="py-24 md:py-32 xl:py-40 bg-offwhite">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center border-y border-forest/10 py-24 px-4 md:px-0">
            <h2 className="text-4xl md:text-7xl xl:text-8xl font-serif text-forest mb-12 tracking-tighter leading-tight">
              Descubra <br />{" "}
              <span className="text-gold italic font-light">
                Nuestra Esencia
              </span>
            </h2>
            <p className="text-lg md:text-xl text-mate/40 max-w-2xl mx-auto mb-16 font-light italic">
              Detrás de cada golpe hay una filosofía. Le invitamos a conocer el
              origen del proyecto PAR 5 Sevilla y los valores que definen
              nuestra manera de entender el golf de alto rendimiento.
            </p>
            <div className="flex flex-col md:flex-row gap-12 justify-center items-center">
              <button
                onClick={() => (window.location.href = "/sobre-nosotros")}
                className="kinetic-gradient text-white !px-12 !py-6 !text-[11px] uppercase tracking-[0.2em] font-black rounded-full shadow-2xl shadow-gold/20 w-full sm:w-auto"
              >
                Saber Más Sobre Nosotros
              </button>
              <div className="text-center md:text-left md:border-l md:pl-8 border-forest/10">
                <p className="text-[10px] uppercase font-black tracking-widest text-forest">
                  Dirección Técnica
                </p>
                <p className="text-[10px] uppercase tracking-widest text-mate/40 italic mt-1 font-medium">
                  Daniel Herce · PAR5 Academy Sevilla
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications - Daniel Herce */}
      <section className="py-20 md:py-28 bg-forest text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto overflow-hidden">
            <div className="mb-12">
              <span className="text-gold text-[10px] uppercase tracking-[0.5em] font-black mb-4 block">
                Certificaciones
              </span>
              <h2 className="text-4xl md:text-6xl font-serif tracking-tighter">
                Formación que sostiene el método
              </h2>
            </div>

            <div className="relative">
              <div className="flex w-max gap-6 animate-[certificationCarousel_26s_linear_infinite] hover:[animation-play-state:paused]">
                {[...certificationImages, ...certificationImages].map(
                  (certification, index) => (
                    <div
                      key={`${certification.src}-${index}`}
                      className="h-36 w-56 md:h-44 md:w-72 shrink-0 p-4 flex items-center justify-center"
                    >
                      <img
                        src={certification.src}
                        alt={certification.alt}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedInsight && (
          <motion.div
            className="fixed inset-0 z-[100] bg-forest/80 backdrop-blur-sm px-6 py-10 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInsight(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              className="bg-offwhite rounded-[2rem] md:rounded-[3rem] overflow-hidden max-w-4xl w-full shadow-2xl relative"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/90 text-forest flex items-center justify-center shadow-xl hover:bg-gold transition-colors"
                aria-label="Cerrar información"
              >
                <X size={20} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-72 md:h-auto bg-forest">
                  <img
                    src={selectedInsight.image}
                    alt={selectedInsight.title}
                    className={`w-full h-full ${
                      selectedInsight.imageFit === "contain"
                        ? "object-contain bg-white p-6 md:p-10"
                        : "object-cover"
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 md:p-12">
                  <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-black block mb-6">
                    {selectedInsight.label}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-serif text-forest leading-tight mb-8">
                    {selectedInsight.title}
                  </h3>
                  <div className="space-y-5">
                    {selectedInsight.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-mate/60 text-sm md:text-base leading-relaxed font-light"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
