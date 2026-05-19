import { motion } from "motion/react";
import { Trophy, ShieldCheck, MapPin, Users } from "lucide-react";
import Logo from "../components/Logo";
import SEO from "../components/SEO";

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6 bg-offwhite min-h-screen">
      <SEO
        title="Sobre Nosotros | PAR5 Sevilla"
        description="Conozca PAR 5 Sevilla, centro de golf indoor de alta tecnología en Camas con simuladores TRACKMAN IO y una experiencia premium."
        canonical="/sobre-nosotros"
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="section-title mb-6">Sobre PAR 5 Sevilla</h1>
          <div className="w-12 h-1 bg-gold mx-auto mb-8 rounded-full"></div>
          <p className="text-mate/60 max-w-2xl mx-auto font-sans uppercase tracking-widest text-[10px] font-bold">
            Nuestra misión es democratizar el golf de alta tecnología,
            ofreciendo una experiencia premium en el área de Sevilla.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center mb-24 xl:mb-40">
          <div className="space-y-10">
            <h2 className="text-5xl font-serif text-forest leading-tight">
              Nuestra <br />
              <span className="text-gold italic">Visión</span>
            </h2>
            <p className="text-mate/60 leading-relaxed text-lg font-light">
              Fundada en 2026, PAR 5 Sevilla nace con el firme propósito de
              redefinir el estándar del golf indoor en el sur de España. No
              somos simplemente un centro de práctica; somos una institución
              dedicada a la excelencia técnica y al perfeccionamiento del swing
              a través de la ciencia y la tecnología más avanzada del mercado.
            </p>
            <p className="text-mate/60 leading-relaxed text-lg font-light">
              Ubicados estratégicamente en Camas, Sevilla, hemos diseñado un
              entorno donde la sofisticación y el rendimiento convergen. Nuestro
              proyecto se sustenta en tres pilares fundamentales: precisión
              absoluta, formación de élite y una experiencia de usuario sin
              precedentes en el sector.
            </p>
            <div className="pt-8 grid grid-cols-2 gap-12">
              <div className="relative">
                <div className="absolute -left-4 top-0 w-px h-full bg-gold/30"></div>
                <span className="text-5xl font-serif text-forest block mb-2">
                  2026
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-mate/30">
                  Año de Fundación
                </span>
              </div>
              <div className="relative">
                <div className="absolute -left-4 top-0 w-px h-full bg-gold/30"></div>
                <span className="text-5xl font-serif text-forest block mb-2">
                  2
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-mate/30">
                  Simuladores TRACKMAN IO
                </span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 border border-gold/10 rounded-[4rem] -z-10"></div>
            <div className="aspect-4/5 overflow-hidden rounded-[2.5rem] xl:rounded-[3.5rem] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop"
                alt="Excelencia en Golf Indoor"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24 xl:mb-40">
          {[
            {
              title: "Excelencia",
              icon: Trophy,
              desc: "Buscamos la perfección en cada detalle de su experiencia.",
            },
            {
              title: "Tecnología",
              icon: ShieldCheck,
              desc: "Equipados con TRACKMAN IO, el estándar de oro en el golf.",
            },
            {
              title: "Ubicación",
              icon: MapPin,
              desc: "En Camas, Sevilla, Calle Averroes 1.",
            },
            {
              title: "Comunidad",
              icon: Users,
              desc: "Un punto de encuentro para los amantes del golf.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group text-center space-y-6 xl:space-y-8 p-8 xl:p-12 bg-white rounded-[2.5rem] xl:rounded-[3.5rem] border border-forest/5 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="w-20 h-20 bg-forest/5 flex items-center justify-center mx-auto text-forest rounded-4xl group-hover:bg-forest group-hover:text-white transition-all duration-500">
                <item.icon size={32} />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-serif text-forest">{item.title}</h3>
                <p className="text-mate/60 text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sección de Autoridad SEO */}
        <div className="bg-forest p-10 md:p-16 xl:p-32 rounded-[3rem] xl:rounded-[5rem] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-150 h-150 bg-gold/10 rounded-full blur-[150px] z-0"></div>
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black block">
              Visión de Futuro
            </span>
            <h2 className="text-4xl md:text-6xl xl:text-7xl font-serif leading-tight">
              Impulsando el{" "}
              <span className="text-gold italic">Golf Indoor</span> en Sevilla
            </h2>
            <p className="text-white/50 text-xl leading-relaxed font-light">
              PAR 5 Sevilla nace con la ambición de convertirse en un espacio de
              referencia para el golf indoor en el área de Sevilla. Nuestra
              apuesta por TRACKMAN IO, la formación técnica y una hospitalidad
              cuidada crea un entorno pensado para quienes buscan mejorar su
              juego con datos, comodidad y atención personalizada.
            </p>
            <div className="pt-12 flex flex-wrap justify-center gap-16">
              <div className="text-center space-y-4">
                <div className="text-gold text-5xl font-serif">#1</div>
                <div className="text-[9px] uppercase tracking-widest font-black text-white/40">
                  Tecnología en Sevilla
                </div>
              </div>
              <div className="text-center space-y-4">
                <div className="text-gold text-5xl font-serif">100%</div>
                <div className="text-[9px] uppercase tracking-widest font-black text-white/40">
                  Precisión TRACKMAN IO
                </div>
              </div>
              <div className="text-center space-y-4">
                <div className="text-gold text-5xl font-serif">Élite</div>
                <div className="text-[9px] uppercase tracking-widest font-black text-white/40">
                  Estándar de Servicio
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
