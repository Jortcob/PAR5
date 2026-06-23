import { motion } from "motion/react";
import { ArrowRight, Heart, Sparkles, Trophy, Users } from "lucide-react";
import SEO from "../components/SEO";
import { bookingUrl } from "../constants/links";

const values = [
  {
    title: "Excelencia",
    icon: Trophy,
    desc: "Instalaciones, tecnología y atención cuidadas al detalle.",
  },
  {
    title: "Inclusión",
    icon: Users,
    desc: "Golf abierto a jugadores expertos, principiantes, empresas y grupos.",
  },
  {
    title: "Diversidad",
    icon: Sparkles,
    desc: "Una comunidad con distintas edades, niveles y formas de disfrutar.",
  },
  {
    title: "Compromiso",
    icon: Heart,
    desc: "Mejora continua y servicio cercano para una nueva cultura del golf.",
  },
];

export default function About() {
  return (
    <div className="overflow-hidden bg-white">
      <SEO
        title="Sobre Nosotros | PAR5 Sevilla"
        description="PAR5 acerca el golf a Sevilla con una experiencia indoor premium, tecnológica, cercana y abierta."
        canonical="/sobre-nosotros"
      />

      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest px-6 pb-20 pt-36 md:pb-24 md:pt-40">
        <div className="absolute inset-0">
          <img
            src="/Player_hitting.jpg"
            alt="Jugador practicando golf indoor en PAR5"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-r from-forest via-forest/70 to-forest/20" />
          <div className="absolute inset-0 bg-linear-to-t from-forest via-transparent to-forest/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="mb-8 block text-[10px] font-black uppercase tracking-[0.5em] text-gold">
              Sobre nosotros
            </span>
            <h1 className="mb-10 font-serif text-5xl leading-[0.98] tracking-tighter text-white md:text-7xl xl:text-8xl">
              Una nueva forma de vivir el{" "}
              <span className="text-gold italic">golf</span>.
            </h1>
            <p className="max-w-2xl border-l border-gold/35 pl-6 text-lg font-light leading-relaxed text-white/65 md:pl-10 md:text-xl">
              PAR5 nace para acercar el golf a la ciudad con un espacio indoor
              en Sevilla donde entrenar, aprender, competir o desconectar con
              tecnología, hospitalidad y una experiencia cuidada.
            </p>
          </motion.div>
        </div>
      </section>

      <main>
        <section className="bg-offwhite px-6 py-24 md:py-32 xl:py-40">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 xl:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <span className="block text-[10px] font-black uppercase tracking-[0.45em] text-gold">
                Nuestro enfoque
              </span>
              <h2 className="font-serif text-4xl leading-tight tracking-tighter text-forest md:text-6xl">
                Premium, cercano y abierto.
              </h2>
              <div className="space-y-6 text-base font-light leading-relaxed text-mate/60 md:text-lg">
                <p>
                  Creemos que lo premium no debe sentirse distante. Para
                  nosotros significa cuidar la tecnología, el ambiente, el
                  servicio y la forma en la que cada persona se siente cuando
                  entra por la puerta.
                </p>
                <p>
                  PAR5 está pensado para jugadores que quieren mejorar su
                  rendimiento y también para quienes se acercan por primera vez
                  a un palo de golf, sin barreras y acompañados desde el primer
                  momento.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[3rem] shadow-2xl lg:aspect-[5/4] xl:rounded-[4rem]">
                <img
                  src="/Happy_golfers.jpg"
                  alt="Grupo disfrutando una experiencia de golf en PAR5"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-forest px-6 py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <span className="mb-6 block text-[10px] font-black uppercase tracking-[0.45em] text-gold">
                Fundadores
              </span>
              <h2 className="font-serif text-4xl leading-tight tracking-tighter md:text-5xl xl:text-6xl">
                Isidro Cabrera y Antonio Narváez.
              </h2>
            </div>
            <div className="space-y-6 border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 xl:pl-16">
              <p className="text-lg font-light leading-relaxed text-white/62">
                PAR5 está impulsado por dos perfiles complementarios con una
                profunda vinculación al golf y una visión clara de cómo acercar
                este deporte a nuevos públicos sin renunciar a su exigencia, su
                elegancia y su capacidad para crear relaciones.
              </p>
              <p className="text-base font-light leading-relaxed text-white/48">
                Isidro aporta experiencia en gestión de instalaciones,
                operaciones y dirección de equipos. Antonio suma trayectoria en
                tecnología, transformación digital y desarrollo de proyectos
                orientados al cliente.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-offwhite px-6 py-24 md:py-32 xl:py-40">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-3xl">
              <span className="mb-6 block text-[10px] font-black uppercase tracking-[0.45em] text-gold">
                Valores
              </span>
              <h2 className="font-serif text-4xl leading-tight tracking-tighter text-forest md:text-6xl">
                Lo que guía la experiencia PAR5.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
              {values.map((value, idx) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  className="border-t border-forest/10 pt-8"
                >
                  <value.icon className="mb-6 text-gold" size={30} />
                  <h3 className="mb-4 font-serif text-2xl text-forest">
                    {value.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-mate/55">
                    {value.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden px-6 py-24 text-center md:py-32">
          <img
            src="/RANGE_SCREENS.jpg"
            alt="Simuladores de golf indoor PAR5"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/85" />
          <div className="relative z-10 mx-auto max-w-4xl">
            <span className="mb-6 block text-[10px] font-black uppercase tracking-[0.45em] text-gold">
              Nuestro propósito
            </span>
            <h2 className="mb-8 font-serif text-4xl leading-tight tracking-tighter text-white md:text-6xl">
              Acercar el golf a la ciudad sin perder su esencia.
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-lg font-light leading-relaxed text-white/62">
              Un lugar para mejorar, compartir, celebrar o simplemente
              desconectar durante una hora. Bienvenido a PAR5, donde el golf se
              convierte en experiencia.
            </p>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kinetic-gradient inline-flex items-center justify-center gap-3 rounded-full px-10 py-4 text-[10px] font-black uppercase tracking-[0.25em] text-white shadow-2xl shadow-gold/20 transition-transform hover:scale-105 active:scale-95"
            >
              Reserva tu experiencia
              <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
