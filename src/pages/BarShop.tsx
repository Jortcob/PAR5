import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Coffee,
  ShoppingBag,
  Users,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Wine,
  Gift,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const shopItems = [
  {
    title: "Guantes de Golf",
    image: "/guantes.png",
  },
  {
    title: "Chubasquero Azul",
    image: "/chubasquero_Azul.png",
  },
  {
    title: "Limpiador de Palos",
    image: "/limpiador_de_palos.png",
  },
  {
    title: "Pantalón Verde",
    image: "/Panti_verde.png",
  },
];

export default function BarShop() {
  const [activeShopItem, setActiveShopItem] = useState(0);
  const currentShopItem = shopItems[activeShopItem];

  const goToPreviousShopItem = () => {
    setActiveShopItem((current) =>
      current === 0 ? shopItems.length - 1 : current - 1,
    );
  };

  const goToNextShopItem = () => {
    setActiveShopItem((current) =>
      current === shopItems.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Bar & Shop | PAR5 Sevilla"
        description="Disfrute de nuestro bar premium y tienda exclusiva en PAR5 Sevilla. La mejor hospitalidad post-golf y selección de material especializado."
        canonical="/bar-shop"
      />

      {/* Hero Section */}
      <section className="relative min-h-[680px] xl:h-screen flex items-center bg-forest overflow-hidden pt-28 pb-20 xl:py-0">
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-10 block">
              Hospitality & Lifestyle
            </span>
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-serif text-white mb-10 leading-[0.95] tracking-tighter">
              Hospitalidad <br />&{" "}
              <span className="text-gold italic font-light italic text-5xl md:text-7xl xl:text-8xl">
                Estilo de Vida
              </span>
              .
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
                Tras una sesión intensa con Trackman, relájese en nuestro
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
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80"
                  className="w-full h-full object-cover"
                  alt="Bar Interior"
                  referrerPolicy="no-referrer"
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

      {/* Shop Section */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-forest text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-gold/5 rounded-full blur-[200px] -z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row-reverse gap-16 xl:gap-32 items-center">
            <div className="lg:w-1/2 space-y-8 xl:space-y-12">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-black block">
                PAR5 Shop
              </span>
              <h2 className="text-5xl md:text-7xl font-serif tracking-tighter leading-tight text-white font-light">
                Selección <span className="text-gold italic">Cuidada</span>{" "}
                <br />
                para Golf.
              </h2>
              <p className="text-white/40 text-xl font-light leading-relaxed">
                No somos una tienda de golf convencional. Seleccionamos
                cuidadosamente material, textil y accesorios de las marcas más
                exclusivas para el jugador que aprecia el diseño y el
                rendimiento.
              </p>

              <div className="space-y-10 pt-8">
                {[
                  {
                    title: "Material Técnico",
                    desc: "Lo último de las marcas líderes del Tour.",
                    icon: Trophy,
                  },
                  {
                    title: "Lifestyle & Textil",
                    desc: "Moda golf con estética contemporánea.",
                    icon: ShoppingBag,
                  },
                  {
                    title: "Tarjetas Regalo",
                    desc: "El regalo perfecto para cualquier golfista.",
                    icon: Gift,
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/10 group-hover:bg-gold group-hover:text-forest transition-all">
                      <item.icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-3xl font-serif mb-2">{item.title}</h4>
                      <p className="text-white/30 text-sm font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="aspect-[4/5] rounded-[2.5rem] xl:rounded-[4rem] overflow-hidden shadow-2xl relative border border-white/10 bg-white">
                <motion.img
                  key={currentShopItem.image}
                  src={currentShopItem.image}
                  className="w-full h-full object-contain p-8 md:p-10 bg-white"
                  alt={currentShopItem.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest/95 via-forest/50 to-transparent p-8 md:p-12">
                  <span className="text-gold text-[10px] uppercase font-black tracking-widest block mb-4">
                    PAR5 Shop
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif text-white uppercase tracking-tight">
                    {currentShopItem.title}
                  </h3>
                </div>
                <div className="absolute top-8 right-8 flex gap-3">
                  <button
                    type="button"
                    onClick={goToPreviousShopItem}
                    className="w-11 h-11 rounded-full bg-forest/90 text-gold border border-white/10 flex items-center justify-center hover:bg-gold hover:text-forest transition-all"
                    aria-label="Ver producto anterior"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={goToNextShopItem}
                    className="w-11 h-11 rounded-full bg-forest/90 text-gold border border-white/10 flex items-center justify-center hover:bg-gold hover:text-forest transition-all"
                    aria-label="Ver producto siguiente"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
                <div className="absolute bottom-8 right-8 flex gap-2">
                  {shopItems.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveShopItem(index)}
                      className={`h-1.5 rounded-full transition-all ${
                        activeShopItem === index
                          ? "w-8 bg-gold"
                          : "w-3 bg-white/40"
                      }`}
                      aria-label={`Ver ${item.title}`}
                    />
                  ))}
                </div>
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
            <Link
              to="/reserva"
              className="kinetic-gradient text-white !px-20 !py-6 !text-[11px] uppercase tracking-[0.3em] font-black rounded-full shadow-2xl shadow-gold/20"
            >
              Reservar Tiempo
            </Link>
          </div>
          <p className="text-mate/30 text-[10px] uppercase font-black tracking-[0.4em]">
            Visítenos en Calle Averroes, 1, 41900 Vega de Triana, Sevilla.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
