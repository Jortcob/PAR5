import React from "react";
import { motion } from "motion/react";
import {
  Clock,
  Coffee,
  ShieldCheck,
  Trophy,
  ChevronRight,
  Zap,
  Target,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const features = [
  {
    icon: <Clock className="w-8 h-8 text-gold" />,
    title: "Sin esperas",
    description: "Simulador configurado y listo al segundo de su llegada.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-gold" />,
    title: "Material Premium",
    description: "Palos de alta gama preparados si no trae los suyos.",
  },
  {
    icon: <Coffee className="w-8 h-8 text-gold" />,
    title: "Ritual Ejecutivo",
    description: "Bebida de cortesía servida en su puesto de juego.",
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-gold" />,
    title: "Métricas al Instante",
    description: "Informe de su sesión enviado directamente a su dispositivo.",
  },
];

export default function ExecutiveGolf() {
  return (
    <div className="bg-white">
      <SEO
        title="Executive Golf 55'"
        description="Golf de élite para agendas llenas en Sevilla. Llegue, juegue, mida y salga en 55 minutos con todo preparado."
        canonical="/executive-golf"
      />

      {/* Hero Section */}
      <section className="relative min-h-[720px] xl:min-h-[90vh] flex items-center bg-forest overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1587174486073-ae5e5cff475f?q=80&w=2076&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-30"
            alt="Executive Golf Simulator"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-forest/80 via-forest/40 to-forest"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-gold font-black tracking-[0.6em] text-[10px] uppercase mb-10 block">
              Experiencia Exclusive
            </span>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-serif text-white mb-10 tracking-tighter leading-[0.95]">
              El Santuario del <br />
              <span className="text-gold italic font-light">
                Golfista Ejecutivo
              </span>
              .
            </h1>
            <p className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed mb-16">
              Diseñado para el ejecutivo que no quiere renunciar a su swing.
              Llegue, juegue, mida y salga. Todo preparado antes de su entrada.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Link
                to="/reserva"
                className="kinetic-gradient text-white px-16 py-5 rounded-full font-black uppercase tracking-widest text-[11px] shadow-2xl"
              >
                Reservar Sesión
              </Link>
              <Link
                to="/contacto"
                className="btn-outline !border-white/20 !text-white hover:!bg-white hover:!text-forest !px-16 !py-5 !text-[11px]"
              >
                Solicitar Factura Empresa
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 xl:mb-32">
            <h2 className="text-5xl md:text-7xl font-serif text-forest tracking-tighter mb-8">
              Elegancia & <span className="text-gold italic">Eficiencia</span>
            </h2>
            <p className="text-mate/40 max-w-xl mx-auto font-light leading-relaxed">
              Optimizamos cada segundo para que su entrenamiento sea de la
              máxima calidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 xl:p-12 rounded-[2.5rem] xl:rounded-[3.5rem] border border-forest/5 shadow-sm hover:shadow-2xl transition-all h-full"
              >
                <div className="inline-block p-4 bg-forest/5 rounded-2xl mb-8">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-serif text-forest mb-4 tracking-tight">
                  {f.title}
                </h3>
                <p className="text-mate/50 text-sm font-light leading-relaxed">
                  {f.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ritual Section */}
      <section className="py-24 md:py-32 xl:py-48 bg-forest text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] -z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10 xl:space-y-16"
            >
              <div className="space-y-6">
                <span className="text-gold font-black uppercase tracking-[0.4em] text-[10px] block">
                  El Protocolo
                </span>
                <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">
                  El Ritual <br />
                  <span className="text-gold italic font-light text-4xl md:text-6xl">
                    Elite Performance
                  </span>
                </h2>
              </div>
              <ul className="space-y-6 xl:space-y-10">
                {[
                  "Acceso preferente y parking VIP.",
                  "Simulador pre-configurado con su perfil Trackman.",
                  "Palos limpios y bolas premium listas.",
                  "Servicio de bar directo a su puesto de juego.",
                  "Resumen de métricas automático.",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-8 group">
                    <span className="text-4xl font-serif text-gold opacity-30 group-hover:opacity-100 transition-opacity">
                      0{i + 1}
                    </span>
                    <span className="text-xl md:text-2xl text-white/60 font-light group-hover:text-white transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] xl:rounded-[4rem] overflow-hidden shadow-2xl relative border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2000&auto=format&fit=crop"
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-[2s]"
                  alt="Executive Indoor Golf Experience"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest/40 to-transparent pointer-events-none"></div>
              </div>
              <div className="absolute -bottom-12 -left-12 bg-gold text-forest p-14 rounded-[3rem] shadow-2xl flex flex-col items-center">
                <div className="flex gap-4 items-center">
                  <Zap className="text-forest shadow-2xl" size={24} />
                  <p className="text-4xl font-serif leading-none italic">55'</p>
                </div>
                <p className="text-[10px] uppercase font-black tracking-widest mt-4 opacity-60">
                  High Performance Pack
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 md:py-32 xl:py-48 px-6 text-center bg-offwhite">
        <div className="max-w-4xl mx-auto space-y-16">
          <h2 className="text-4xl md:text-7xl font-serif text-forest tracking-tighter leading-tight">
            Optimice su tiempo.
            <br />
            <span className="text-gold italic font-light italic">
              Invierta en su juego.
            </span>
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <Link
              to="/reserva"
              className="kinetic-gradient text-white px-20 py-6 rounded-full font-black uppercase tracking-widest text-[11px] hover:scale-105 transition-transform shadow-2xl"
            >
              Ver Disponibilidad Ejecutiva
            </Link>
          </div>
          <p className="text-mate/30 text-[10px] uppercase font-black tracking-[0.4em]">
            Sesiones sujetas a reserva previa. Plazas limitadas en horas peak.
          </p>
        </div>
      </section>
    </div>
  );
}
