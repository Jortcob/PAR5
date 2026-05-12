import React from "react";
import { motion } from "motion/react";
import {
  Target,
  BarChart3,
  Zap,
  ShieldCheck,
  ChevronRight,
  Cpu,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function Tech() {
  const metrics = [
    {
      title: "Club Speed",
      desc: "La velocidad de la cabeza del palo en el impacto.",
      icon: Zap,
    },
    {
      title: "Launch Angle",
      desc: "El ángulo vertical inicial de la bola.",
      icon: Target,
    },
    {
      title: "Spin Rate",
      desc: "Las revoluciones por minuto de la bola en vuelo.",
      icon: Cpu,
    },
    {
      title: "Face Angle",
      desc: "La orientación de la cara del palo respecto a la línea.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Tecnología Trackman 4 | PAR5 Sevilla"
        description="Descubra por qué Trackman 4 es el estándar de oro en el golf profesional. Precisión absoluta en cada golpe en nuestras instalaciones de Sevilla."
        canonical="/tecnologia"
      />

      {/* Hero Section */}
      <section className="relative min-h-[720px] xl:min-h-screen flex items-center bg-forest overflow-hidden pt-32 pb-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80"
            className="w-full h-full object-cover opacity-20"
            alt="Trackman Technology"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-r from-forest via-forest/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.3em] md:tracking-[0.6em] font-black mb-8 md:mb-10 block">
              Estándar de Oro del PGA Tour
            </span>
            <h1 className="text-5xl md:text-8xl xl:text-9xl font-serif text-white mb-10 leading-[0.95] md:leading-[0.9] tracking-tighter">
              La Precisión <br />
              <span className="text-gold italic font-light">del Tour</span>.
            </h1>
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-12 md:mb-16 border-l border-gold/30 pl-6 md:pl-10">
              No es solo un simulador. Es la herramienta de medición más
              precisa del golf moderno, utilizada en academias, fitting y
              entrenamiento de alto rendimiento para perfeccionar su juego.
            </p>
            <Link
              to="/contacto"
              className="kinetic-gradient text-white inline-block w-full sm:w-auto text-center !px-8 md:!px-16 !py-5 !text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-black rounded-full shadow-2xl shadow-gold/20"
            >
              Experimentar Tecnología
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Dual Radar Technology */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-square rounded-[3rem] xl:rounded-[4rem] overflow-hidden shadow-2xl bg-forest">
                <img
                  src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&q=80"
                  className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                  alt="Trackman Radar"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="md:absolute md:-bottom-10 md:-right-10 mt-8 md:mt-0 glass-card p-8 md:p-12 md:max-w-xs shadow-2xl border border-white/20">
                <h4 className="text-gold font-serif text-2xl mb-4 italic">
                  Dual Radar
                </h4>
                <p className="text-mate/60 text-sm font-light">
                  Un sistema de radar doble que rastrea todo: desde el
                  movimiento del palo hasta el vuelo completo de la bola.
                </p>
              </div>
            </motion.div>

            <div className="space-y-10 md:space-y-12 order-1 lg:order-2 text-center lg:text-left">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-black block">
                ¿Por qué Trackman?
              </span>
              <h2 className="text-4xl md:text-7xl font-serif text-forest tracking-tighter leading-tight">
                Datos reales, <br />
                <span className="italic font-light">resultados reales</span>.
              </h2>
              <p className="text-mate/50 text-lg md:text-xl font-light leading-relaxed">
                A diferencia de los simuladores convencionales basados en
                cámaras, Trackman utiliza radar militar para medir lo que
                realmente sucede en el impacto. 40 parámetros de datos
                capturados en cada swing.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 text-left">
                {metrics.map((m, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                      <m.icon className="text-gold" size={20} />
                    </div>
                    <div>
                      <h4 className="text-forest font-serif text-xl mb-1">
                        {m.title}
                      </h4>
                      <p className="text-mate/40 text-xs font-light leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact on Game */}
      <section className="py-24 md:py-32 xl:py-48 bg-forest text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] bg-gold/5 rounded-full blur-[100px] md:blur-[200px] -z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-16 md:space-y-20"
          >
            <h2 className="text-4xl md:text-7xl xl:text-9xl font-serif tracking-tighter leading-[1.1] md:leading-[0.9]">
              Transforme su juego <br />
              <span className="text-gold italic font-light">con ciencia</span>.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              {[
                {
                  title: "Optimización",
                  desc: "Encuentre el material perfecto para su swing.",
                },
                {
                  title: "Consistencia",
                  desc: "Identifique patrones y corrija desviaciones.",
                },
                {
                  title: "Distancia",
                  desc: "Maximice su potencia mediante datos de eficiencia.",
                },
              ].map((item, i) => (
                <div key={i} className="space-y-4 md:space-y-6">
                  <div className="text-gold font-serif text-4xl md:text-5xl opacity-40">
                    0{i + 1}
                  </div>
                  <h4 className="text-2xl md:text-3xl font-serif">
                    {item.title}
                  </h4>
                  <p className="text-white/40 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-10 md:pt-20">
              <Link
                to="/contacto"
                className="kinetic-gradient text-white inline-block w-full sm:w-auto text-center !px-10 md:!px-20 !py-5 md:!py-6 !text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-black rounded-full shadow-2xl"
              >
                Reservar Diagnóstico
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Software Experience */}
      <section className="py-24 md:py-32 xl:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 space-y-10">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-black block">
                Entorno Inmersivo
              </span>
              <h2 className="text-5xl md:text-7xl font-serif text-forest tracking-tighter">
                Campos Legendarios en <br />
                <span className="text-gold italic font-light italic">
                  4K Realista
                </span>
                .
              </h2>
              <p className="text-mate/50 text-xl font-light leading-relaxed">
                Juegue en Pebble Beach, St Andrews o Valderrama sin salir de
                Sevilla. El software Trackman Performance Studio ofrece la
                recreación más fiel del mundo.
              </p>
              <div className="pt-8">
                <Link
                  to="/eventos"
                  className="text-gold font-black text-[10px] uppercase tracking-widest flex items-center gap-4 group"
                >
                  Explorar campos disponibles{" "}
                  <ChevronRight
                    size={14}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="rounded-[4rem] overflow-hidden shadow-2xl border border-forest/5">
                <img
                  src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&q=80"
                  className="w-full h-full object-cover"
                  alt="Golf Course Software"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
