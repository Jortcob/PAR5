import { motion } from "motion/react";
import {
  Trophy,
  Users,
  Briefcase,
  Hotel,
  ChevronRight,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import SEO from "../components/SEO";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <SEO
        title="Golf Indoor Sevilla | El Futuro del Golf"
        description="Centro de golf indoor de élite en Sevilla. Tecnología Trackman 4, simuladores profesionales, academia y eventos exclusivos."
        canonical="/"
      />
      {/* Sección Hero con fondo de vídeo */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-forest">
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-bold mb-8 block">
              Elite Golf Experience
            </span>
            <h1 className="text-6xl md:text-9xl font-black text-white mb-10 uppercase tracking-tighter leading-[0.85]">
              El Futuro <br />{" "}
              <span className="text-gold italic font-serif font-light lowercase">
                del
              </span>{" "}
              Golf.
            </h1>
            <p className="text-white/70 text-lg md:text-xl mb-14 font-light max-w-2xl mx-auto leading-relaxed">
              Tecnología Trackman 4, ambiente exclusivo y la mejor hospitalidad
              de Sevilla en nuestras instalaciones de{" "}
              <span className="text-white font-bold">Camas</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <Link
                to="/reserva"
                className="btn-primary !px-16 !py-5 !text-[10px] border-2 border-gold/30 hover:border-gold shadow-xl shadow-gold/10 transition-all"
              >
                Reservar Ahora
              </Link>
              <Link
                to="/sobre-nosotros"
                className="btn-outline !border-white/20 !text-white hover:!bg-white hover:!text-forest !px-16 !py-5 !text-[10px] backdrop-blur-sm flex items-center gap-2"
              >
                Descubrir PAR 5
              </Link>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Sección de Experiencia */}
      <section className="py-48 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center mb-48">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 space-y-10"
            >
              <div className="space-y-6">
                <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-extrabold block">
                  Eventos & Experiencias
                </span>
                <h2 className="section-title leading-tight">
                  Momentos <br /> inolvidables.
                </h2>
                <div className="w-16 h-1 bg-gold rounded-full"></div>
              </div>
              <p className="text-mate/60 text-xl leading-relaxed font-light">
                Desde torneos competitivos hasta eventos corporativos de alto
                nivel, PAR 5 es el escenario perfecto para tus momentos más
                especiales en Sevilla.
              </p>
              <div className="grid grid-cols-2 gap-16 pt-6">
                <div className="space-y-3 relative">
                  <div className="absolute -left-6 top-0 w-px h-full bg-gold/20"></div>
                  <h4 className="text-6xl font-serif text-forest tracking-tighter">
                    99.9%
                  </h4>
                  <p className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-mate/30">
                    Precisión de Datos
                  </p>
                </div>
                <div className="space-y-3 relative">
                  <div className="absolute -left-6 top-0 w-px h-full bg-gold/20"></div>
                  <h4 className="text-6xl font-serif text-forest tracking-tighter">
                    4
                  </h4>
                  <p className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-mate/30">
                    Simuladores Elite
                  </p>
                </div>
              </div>
              <div className="pt-10">
                <Link
                  to="/eventos"
                  className="group flex items-center gap-6 text-[10px] font-extrabold uppercase tracking-[0.3em] text-forest"
                >
                  Explorar eventos{" "}
                  <div className="w-12 h-px bg-gold group-hover:w-24 transition-all duration-700"></div>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative order-1 lg:order-2"
            >
              <div className="aspect-[4/5] rounded-[4.5rem] overflow-hidden shadow-2xl relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop"
                  alt="Golf Experience"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-[2.5s]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-80 h-80 bg-gold/10 rounded-full blur-[100px] -z-10"></div>
              <div className="absolute -bottom-20 -left-20 glass-card p-14 max-w-sm z-20 hidden xl:block shadow-2xl border border-white/20">
                <p className="text-xl font-serif text-forest italic leading-relaxed">
                  "La mejor instalación de golf indoor que he visto en España.
                  Un estándar de clase mundial."
                </p>
                <div className="mt-8 flex items-center gap-6">
                  <div className="w-10 h-px bg-gold"></div>
                  <p className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-mate/40">
                    Socio Fundador
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Golfistas",
                icon: Trophy,
                desc: "Análisis de datos y práctica profesional con Trackman 4.",
                to: "/academia",
              },
              {
                title: "Amigos",
                icon: Users,
                desc: "Competición social, juegos interactivos y bar premium.",
                to: "/eventos#privados",
              },
              {
                title: "Empresas",
                icon: Briefcase,
                desc: "Networking, team building y eventos corporativos.",
                to: "/eventos#empresas",
              },
              {
                title: "Huéspedes",
                icon: Hotel,
                desc: "Servicio exclusivo para clientes del Hotel Iberflat.",
                to: "/huespedes",
              },
            ].map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link
                  to={card.to}
                  className="bg-offwhite p-12 rounded-[3.5rem] border border-forest/5 shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer flex flex-col h-full"
                >
                  <div className="w-20 h-20 bg-forest/10 rounded-[2rem] flex items-center justify-center mb-12 group-hover:bg-forest group-hover:text-white transition-all duration-500">
                    <card.icon
                      className="text-forest group-hover:text-white transition-colors"
                      size={32}
                    />
                  </div>
                  <h3 className="text-2xl font-serif mb-6 text-forest">
                    {card.title}
                  </h3>
                  <p className="text-mate/50 text-sm leading-relaxed mb-12 font-light">
                    {card.desc}
                  </p>
                  <div className="mt-auto flex items-center text-gold font-extrabold text-[9px] uppercase tracking-[0.2em] group-hover:translate-x-4 transition-all duration-500">
                    Explorar <ChevronRight size={14} className="ml-2" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cita destacada */}
      <section className="py-48 px-6 bg-forest text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gold rounded-full blur-[200px]"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-16"
          >
            <h2 className="text-5xl md:text-8xl font-serif leading-[1.1] tracking-tighter">
              No es solo golf. <br /> Es el{" "}
              <span className="text-gold italic">estándar de oro</span> <br />{" "}
              del ocio en Sevilla.
            </h2>
            <Link
              to="/reserva"
              className="btn-primary !bg-gold !text-white hover:!bg-white hover:!text-forest !px-20 !py-6 !text-[10px] shadow-2xl shadow-gold/20"
            >
              Reservar mi lugar
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Últimas noticias de la sección Magazine */}
      <section className="py-48 px-6 bg-offwhite relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-forest/10 pb-16">
            <div className="space-y-6">
              <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black block">
                Cultura de Golf
              </span>
              <h2 className="text-5xl md:text-8xl font-serif text-forest leading-[0.9] tracking-tighter flex flex-col md:flex-row md:items-end gap-4">
                PAR 5 <span className="text-gold italic">Magazine</span>
              </h2>
            </div>
            <Link
              to="/magazine"
              className="group flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em] text-forest hover:text-gold transition-all"
            >
              Explorar todo el magazine{" "}
              <div className="w-16 h-px bg-gold group-hover:w-24 transition-all duration-700"></div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                id: "trackman-4-tecnologia-pga",
                title: "Trackman 4: Tecnología PGA",
                category: "Tecnología",
                img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop",
              },
              {
                id: "beneficios-golf-indoor",
                title: "Beneficios del Golf Indoor",
                category: "Entrenamiento",
                img: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2076&auto=format&fit=crop",
              },
              {
                id: "mejorar-swing-en-casa",
                title: "Mejora tu swing este invierno",
                category: "Consejos",
                img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
              },
            ].map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <Link to={`/magazine/${post.id}`}>
                  <div className="aspect-[4/5] rounded-[4rem] overflow-hidden mb-10 shadow-2xl relative">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/20 transition-colors duration-500"></div>
                    <div className="absolute top-8 left-8">
                      <span className="bg-white/90 backdrop-blur-xl text-forest text-[9px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-xl">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4 px-4">
                    <h3 className="text-3xl font-serif text-forest group-hover:text-gold transition-colors duration-500 leading-tight tracking-tight">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-4 text-gold text-[10px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500">
                      Leer más <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Ubicación / Mapa */}
      <section className="py-0 relative h-150 w-full overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3170.197475895744!2d-6.02324912347264!3d37.39109017208428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd126c6978696767%3A0x67825624796767!2sC.%20Averroes%2C%201%2C%2041900%20Camas%2C%20Sevilla!5e0!3m2!1ses!2ses!4v1712738400000!5m2!1ses!2ses"
          width="100%"
          height="100%"
          style={{
            border: 0,
            filter: "grayscale(1) contrast(1.2) invert(0.9)",
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0"
        ></iframe>

        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-offwhite via-transparent to-mate/20"></div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl px-6 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center shadow-2xl border border-white/40"
          >
            <div className="w-16 h-16 bg-forest rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
              <MapPin className="text-gold" size={32} />
            </div>
            <h2 className="text-3xl font-serif text-forest mb-4">
              Encuéntranos
            </h2>
            <p className="text-mate/60 font-light mb-8">
              Calle Averroes, 1, 41900 Camas, Sevilla
            </p>
            <a
              href="https://maps.app.goo.gl/t4Ue7UVSDSg7bqcH6"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-12 !py-4 !text-[9px]"
            >
              Cómo llegar
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
