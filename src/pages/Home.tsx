import { motion } from "motion/react";
import {
  Trophy,
  Briefcase,
  GraduationCap,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import SEO from "../components/SEO";
import { bookingUrl } from "../constants/links";
import laraBanner from "../../banner_lara.png";

const whatsappCommunityUrl =
  "https://chat.whatsapp.com/Dipt1yaT94BG2yYbBkWeIG";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <SEO
        title="Golf Indoor Sevilla | El Futuro del Golf"
        description="Centro de golf indoor de élite en Sevilla. Tecnología TRACKMAN IO, simuladores profesionales y eventos exclusivos."
        canonical="/"
      />
      {/* Sección Hero con fondo de vídeo */}
      <header className="relative min-h-[760px] xl:h-screen flex items-center justify-center overflow-hidden bg-forest pt-32 pb-24 lg:pt-32 xl:pt-40">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 grayscale-[30%]"
        >
          <source
            src="/Titleist _ The Choice of the World s Best_1080p(1).mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-linear-to-b from-forest/60 via-forest/20 to-forest/80 z-[1]"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-[10px] md:text-sm uppercase tracking-[0.5em] md:tracking-[0.8em] font-black mb-10 block opacity-90">
              PAR5 SEVILLA
            </span>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-white mb-10 uppercase tracking-tighter leading-[0.9]">
              La Vanguardia del <br />{" "}
              <span className="text-gold italic font-serif font-light lowercase text-6xl md:text-8xl xl:text-9xl">
                Golf Indoor
              </span>{" "}
              <br /> en Sevilla .
            </h1>
            <p className="text-white/70 text-lg md:text-xl mb-14 font-light max-w-2xl mx-auto leading-relaxed">
              Simuladores TRACKMAN IO y Ocio Premium en nuestras instalaciones
              en <span className="text-white font-bold">Vega de Triana</span>.
            </p>
            <div className="mb-12 flex justify-center">
              <img
                src="/trackmanlogo.png"
                alt="Trackman"
                className="h-12 md:h-16 w-auto object-contain opacity-85"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-gradient inline-flex items-center justify-center text-white !px-12 !py-5 !text-[11px] uppercase tracking-[0.2em] font-black rounded-full shadow-2xl shadow-gold/20 transition-all duration-500 hover:scale-110 hover:-translate-y-1 hover:shadow-gold/40 active:scale-95"
              >
                Reservar Ahora
              </a>
              <Link
                to="/tarifas"
                className="btn-outline !border-white/20 !text-white hover:!bg-white hover:!text-forest !px-12 !py-5 !text-[11px] backdrop-blur-sm"
              >
                Ver Tarifas
              </Link>
              <Link
                to="/eventos"
                className="btn-outline !border-gold/30 !text-gold hover:!bg-gold hover:!text-white !px-12 !py-5 !text-[11px] backdrop-blur-sm"
              >
                Solicitar Evento
              </Link>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Sección: Academia - Protagonismo */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-offwhite relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-4 block">
                  Formación de Calidad
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-forest tracking-tighter leading-tight">
                  Academia <br />
                  <span className="text-gold italic">PAR5</span>
                </h2>
              </div>
              <p className="text-lg text-forest/70 font-light leading-relaxed">
                Método de enseñanza basado en datos, instructores certificados y
                programas diseñados para que cada golpe cuente. En PAR5 el
                progreso es visible desde la primera sesión.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-6 pt-4">
                <Link
                  to="/academia"
                  className="kinetic-gradient text-white !px-16 !py-5 !text-[11px] uppercase tracking-[0.2em] font-black rounded-full shadow-2xl shadow-gold/20 hover:scale-105 active:scale-95 transition-transform"
                >
                  Conocer Academia
                </Link>
                <Link
                  to="/contacto"
                  className="btn-outline !border-white/30 !text-white hover:!bg-white hover:!text-forest !px-14 !py-5 !text-[11px]"
                >
                  Solicitar Información
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <img
                src="/Player_hitting.jpg"
                alt="Academia PAR5"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest/40 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sección: Elija su experiencia */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 xl:mb-32">
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-6 block">
              Personalización
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-forest tracking-tighter">
              Diseñado para <br />
              <span className="italic">su forma de jugar</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Golfista Principiante",
                icon: GraduationCap,
                desc: "Aprende a jugar en un entorno cómodo, divertido y sin presión de campo abierto con nuestros programas especializados.",
                to: "/academia",
                cta: "Comenzar en Academia",
                img: "/Family_playing.jpg",
              },
              {
                title: "Golfista Pro",
                icon: Trophy,
                desc: "Optimice su handicap con TRACKMAN IO y sesiones de alta eficiencia en nuestros simuladores de elite.",
                to: bookingUrl,
                cta: "Reservar Sesión",
                img: "/Press_release_photo.jpg",
              },
              {
                title: "Empresa / Grupo",
                icon: Briefcase,
                desc: "Afterworks, team building y eventos sociales en un ambiente exclusivo.",
                to: "/eventos",
                cta: "Organizar Evento",
                img: "/Player_focus.jpg",
              },
            ].map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[500px] xl:h-[600px] rounded-[2.5rem] xl:rounded-[4rem] overflow-hidden shadow-2xl"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest/90 via-forest/20 to-transparent"></div>
                <div className="absolute inset-0 p-8 xl:p-12 flex flex-col justify-end items-center text-center">
                  <div className="w-16 h-16 bg-gold/90 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                    <card.icon className="text-forest" size={24} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif text-white mb-6 uppercase tracking-tight min-h-[3.5rem] md:min-h-[4.5rem] flex items-center justify-center">
                    {card.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-10 font-light min-h-[4rem] flex items-center justify-center line-clamp-3">
                    {card.desc}
                  </p>
                  {card.to.startsWith("http") ? (
                    <a
                      href={card.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 bg-white/10 hover:bg-gold hover:text-forest border border-white/20 hover:border-gold transition-all rounded-full text-[9px] uppercase tracking-widest font-black text-white"
                    >
                      {card.cta}
                    </a>
                  ) : (
                    <Link
                      to={card.to}
                      className="w-full py-4 bg-white/10 hover:bg-gold hover:text-forest border border-white/20 hover:border-gold transition-all rounded-full text-[9px] uppercase tracking-widest font-black text-white"
                    >
                      {card.cta}
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cita destacada */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-forest text-white text-center relative overflow-hidden">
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
            <h2 className="text-5xl md:text-7xl xl:text-8xl font-serif leading-[1.1] tracking-tighter">
              No es solo golf. <br /> Es el{" "}
              <span className="text-gold italic">estándar de oro</span> <br />{" "}
              del ocio en Sevilla.
            </h2>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !bg-gold !text-white hover:!bg-white hover:!text-forest !px-20 !py-6 !text-[10px] shadow-2xl shadow-gold/20"
            >
              Reservar lugar
            </a>
          </motion.div>
        </div>
      </section>

      {/* Últimas noticias de la sección Comunidad */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-offwhite relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 xl:mb-24 gap-10 xl:gap-12 border-b border-forest/10 pb-12 xl:pb-16">
            <div className="space-y-6">
              <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black block">
                Cultura de Golf
              </span>
              <h2 className="text-5xl md:text-7xl xl:text-8xl font-serif text-forest leading-[0.9] tracking-tighter flex flex-col md:flex-row md:items-end gap-4">
                <Logo className="h-14 md:h-24 w-auto" variant="light" />
                <span className="text-gold italic">Comunidad</span>
              </h2>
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
                <span className="text-[10px] uppercase tracking-widest text-mate/50 group-hover/community:text-gold font-bold leading-tight max-w-[190px] md:max-w-none transition-colors">
                  Únete a la comunidad de WhatsApp de PAR5
                </span>
              </a>
            </div>
            <Link
              to="/comunidad"
              className="group flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em] text-forest hover:text-gold transition-all"
            >
              Explorar toda la comunidad{" "}
              <div className="w-16 h-px bg-gold group-hover:w-24 transition-all duration-700"></div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                id: "entrevista-jose-manuel-lara-par5",
                title: "José Manuel Lara en PAR5",
                category: "Entrevista",
                img: laraBanner,
              },
              {
                id: "beneficios-golf-indoor",
                title: "Beneficios del Golf Indoor",
                category: "Entrenamiento",
                img: "info_trackman4.jpg",
              },
              {
                id: "mejorar-swing-en-casa",
                title: "Mejore su swing este verano",
                category: "Consejos",
                img: "Player_swinging.jpg",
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
                <Link to={`/comunidad/${post.id}`}>
                  <div className="aspect-[4/5] rounded-[2.5rem] xl:rounded-[4rem] overflow-hidden mb-8 xl:mb-10 shadow-2xl relative">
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
          title="Mapa de ubicación de PAR 5 Sevilla"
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
            className="p-12 text-center shadow-2xl border border-white/40 bg-white/95 backdrop-blur-xl rounded-[3rem]"
          >
            <div className="w-16 h-16 bg-forest rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
              <MapPin className="text-gold" size={32} />
            </div>
            <h2 className="text-3xl font-serif text-[#101820] mb-4">
              Encuéntrenos
            </h2>
            <p className="text-[#101820]/70 font-light mb-8">
              Calle Averroes, 1, 41900, Vega de Triana, Sevilla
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
