import { motion } from "motion/react";
import { Coffee, Users, Wine, Star } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import SEO from "../components/SEO";
import barHeroImage from "../../banner_bar.jpg";
import cocktailImage from "../../Coctel_par5.png";
import { bookingUrl } from "../constants/links";

export default function BarShop() {
  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Bar | PAR5 Sevilla"
        description="Disfrute de nuestro bar premium en PAR5 Sevilla. La mejor hospitalidad post-golf para celebrar, desconectar y compartir comunidad."
        canonical="/bar-shop"
      />

      {/* Hero Section */}
      <section className="relative min-h-[680px] xl:h-screen flex items-center bg-forest overflow-hidden pt-28 pb-20 xl:py-0">
        <div className="absolute inset-0">
          <img
            src={barHeroImage}
            className="h-full w-full object-cover opacity-45 grayscale-[35%]"
            alt="Bar PAR5"
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-900/65 via-forest/45 to-forest/85" />
          <div className="absolute inset-0 bg-forest/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-10 block">
              Hospitality
            </span>
            <h1 className="mb-10 flex flex-col items-center justify-center gap-5 md:flex-row md:gap-8">
              <span className="font-serif text-6xl leading-none tracking-tighter text-white md:text-8xl xl:text-9xl">
                Bar
              </span>
              <Logo
                className="h-14 w-auto drop-shadow-2xl md:h-20 xl:h-24"
                variant="light"
              />
            </h1>
            <p className="text-white/60 text-xl font-light leading-relaxed max-w-2xl mx-auto mb-16 italic">
              "Donde los grandes golpes se celebran y la comunidad se fortalece.
              La esencia social del golf junto a Sevilla."
            </p>
            <Link
              to="/contacto"
              className="kinetic-gradient text-white !px-16 !py-5 !text-[11px] uppercase tracking-[0.3em] font-black rounded-full shadow-2xl shadow-gold/20"
            >
              Conocer el Club
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Bar Section */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-32 items-center">
            <div className="lg:w-1/2 space-y-8 xl:space-y-12 shrink-0">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-black block">
                Gastronomía & Drinks
              </span>
              <h2 className="text-5xl md:text-7xl font-serif text-forest tracking-tighter leading-tight">
                Bar Premium <br />
                <span className="italic font-light italic">POST-GOLF</span>
              </h2>
              <p className="text-mate/50 text-xl font-light leading-relaxed">
                Tras una sesión intensa con TRACKMAN IO, relájese en nuestro
                espacio lounge. Una selección curada de bebidas, cafés de
                especialidad y aperitivos premium diseñados para el deportista
                exigente.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8">
                {[
                  {
                    title: "Café de Especialidad",
                    desc: "Recargue energía con nuestra selección de origen.",
                    icon: Coffee,
                  },
                  {
                    title: "Cervezas & Cócteles",
                    desc: "Celebre sus resultados con nuestra carta exclusiva.",
                    icon: Wine,
                  },
                  {
                    title: "Social Hub",
                    desc: "Pantallas gigantes con torneos en directo.",
                    icon: Users,
                  },
                  {
                    title: "Eventos Sociales",
                    desc: "Catas, afterworks y comunidad de golfistas.",
                    icon: Star,
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="text-gold" size={20} />
                    </div>
                    <div>
                      <h4 className="text-forest font-serif text-xl mb-1">
                        {item.title}
                      </h4>
                      <p className="text-mate/40 text-xs font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="aspect-[4/5] rounded-[2.5rem] xl:rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                <img
                  src={cocktailImage}
                  className="w-full h-full object-cover"
                  alt="Coctel PAR5"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-80 h-80 bg-gold/10 rounded-full blur-[100px] -z-10"></div>
              <div className="absolute -bottom-10 -left-10 glass-card p-12 max-w-sm z-20 shadow-2xl border border-white/20">
                <p className="text-xl font-serif text-forest italic leading-relaxed">
                  "El ambiente perfecto para comentar la jugada con amigos. Un
                  centro social de referencia."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 md:py-32 xl:py-48 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-16"
        >
          <h2 className="text-5xl md:text-7xl xl:text-8xl font-serif text-forest leading-[1.1] tracking-tighter uppercase">
            Más que golf. <br />
            <span className="text-gold italic font-light italic">
              Un estilo de vida.
            </span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kinetic-gradient text-white !px-20 !py-6 !text-[11px] uppercase tracking-[0.3em] font-black rounded-full shadow-2xl shadow-gold/20"
            >
              Reservar Tiempo
            </a>
          </div>
          <p className="text-mate/30 text-[10px] uppercase font-black tracking-[0.4em]">
            Visítenos en Calle Averroes, 1, 41900 Vega de Triana, Sevilla.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
