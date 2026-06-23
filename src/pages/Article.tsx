import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "motion/react";
import {
  ArrowLeft,
  User,
  Instagram,
} from "lucide-react";

import Logo from "../components/Logo";
import SEO from "../components/SEO";
import laraBanner from "../../banner_lara.png";
import { bookingUrl } from "../constants/links";

const getYoutubeEmbedUrl = (value?: string) => {
  const rawValue = value?.trim();

  if (!rawValue) {
    return undefined;
  }

  const getEmbedUrl = (videoId: string) =>
    `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;

  if (/^[a-zA-Z0-9_-]{11}$/.test(rawValue)) {
    return getEmbedUrl(rawValue);
  }

  try {
    const url = new URL(rawValue);
    const hostname = url.hostname.replace(/^www\./, "");
    const pathParts = url.pathname.split("/").filter(Boolean);
    const videoId =
      hostname === "youtu.be"
        ? pathParts[0]
        : url.searchParams.get("v") ??
          (["embed", "shorts", "live"].includes(pathParts[0])
            ? pathParts[1]
            : undefined);

    return videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)
      ? getEmbedUrl(videoId)
      : undefined;
  } catch {
    return undefined;
  }
};

const interviewYoutubeEmbedUrl = getYoutubeEmbedUrl(
  import.meta.env.VITE_INTERVIEW_YOUTUBE_URL ||
    "https://youtu.be/whlRQ8KPOXQ",
);

const articlesContent = {
  "entrevista-jose-manuel-lara-par5": {
    title:
      "José Manuel Lara en PAR5: una conversación sobre golf, experiencia y alto rendimiento",
    image: laraBanner,
    poster: "/entrevista-jose-manuel-lara-poster.png",
    videoEmbedUrl: interviewYoutubeEmbedUrl,
    date: "22 Jun, 2026",
    author: "Equipo PAR 5",
    category: "Entrevista",
    content: `
      <p>PAR5 recibe a <strong>José Manuel Lara</strong>, una de las voces más respetadas del golf español, para una entrevista en la que experiencia, técnica y pasión por el juego se encuentran en un mismo lugar.</p>

      <p>La conversación recorre la mirada de un profesional que conoce el golf desde dentro: la exigencia de competir, la importancia de entrenar con criterio y el valor de mantener una relación honesta con cada golpe.</p>

      <h2>Una mirada profesional al golf actual</h2>
      <p>En un entorno donde la tecnología permite medir con precisión lo que antes solo se intuía, Lara aporta una perspectiva esencial: los datos ayudan, pero el jugador sigue necesitando sensibilidad, rutina y comprensión real de su propio juego.</p>

      <blockquote>"Es espectacular contar con la última tecnología posible como lo es TRACKMAN IO."</blockquote>

      <h2>PAR5 como punto de encuentro</h2>
      <p>Esta entrevista forma parte de la vocación de PAR5 por acercar la cultura del golf a Sevilla: reunir a jugadores, profesionales y aficionados en torno a conversaciones que inspiran y elevan la forma de entrenar, competir y disfrutar del deporte.</p>

      <blockquote>"El golf indoor en Sevilla abre muchas más posibilidades a esos fans que buscan jugar sin tener que depender del clima o del trayecto hacia un campo."</blockquote>

      <p>Le invitamos a ver la entrevista completa y descubrir una reflexión serena, directa y profundamente golfista sobre lo que significa crecer dentro de este deporte.</p>
    `,
  },
  "trackman-io-tecnologia-pga": {
    title:
      "TRACKMAN IO: Por qué los profesionales del PGA Tour confían en esta tecnología",
    image: "/c3d6d873-5691-4760-9459-b8825eec22fd.png",
    date: "28 Mar, 2026",
    author: "Equipo PAR 5",
    category: "Tecnología",
    content: `
      <p>El golf indoor ha dejado de ser una alternativa para los días de lluvia para convertirse en el estándar de oro del entrenamiento profesional. En el corazón de esta revolución se encuentra el <strong>TRACKMAN IO</strong>, el radar de doble tecnología que ha cambiado las reglas del juego.</p>
      
      <h2>¿Qué hace único al TRACKMAN IO?</h2>
      <p>A diferencia de otros simuladores, el TRACKMAN IO utiliza dos radares independientes. Uno se encarga de seguir la bola desde el impacto hasta el aterrizaje, mientras que el otro analiza el movimiento de la cabeza del palo en el momento del impacto. Esta precisión milimétrica es lo que permite a jugadores como Tiger Woods o Rory McIlroy ajustar su swing con total confianza.</p>
      
      <blockquote>"La precisión no es una opción, es la base de la mejora constante en el golf moderno."</blockquote>
      
      <h2>Datos que transforman su hándicap</h2>
      <p>En PAR 5 Sevilla, ponemos a su disposición esta tecnología para que pueda analizar métricas clave como:</p>
      <ul>
        <li><strong>Club Path:</strong> La dirección en la que se mueve el palo en el impacto.</li>
        <li><strong>Face Angle:</strong> El ángulo de la cara del palo respecto a la línea de objetivo.</li>
        <li><strong>Smash Factor:</strong> La eficiencia en la transferencia de energía a la bola.</li>
        <li><strong>Spin Rate:</strong> Crucial para controlar la distancia y el vuelo.</li>
      </ul>
      
      <p>Venga a PAR 5 y experimente una forma más precisa, cómoda y medible de entrenar golf indoor. Su swing se lo agradecerá.</p>
    `,
  },
  "beneficios-golf-indoor": {
    title:
      "5 Beneficios del Golf Indoor que no conocías (y por qué Sevilla es el lugar ideal)",
    image: "/info_trackman4.jpg",
    date: "24 Mar, 2026",
    author: "Equipo PAR 5",
    category: "Entrenamiento",
    content: `
      <p>Sevilla es conocida por su sol, pero también por sus veranos intensos y cambios bruscos de temperatura. El golf indoor en PAR 5 ofrece un refugio de alto rendimiento donde el clima nunca es un obstáculo.</p>
      
      <h2>1. Consistencia en el entrenamiento</h2>
      <p>Poder entrenar a 22 grados centígrados durante todo el año permite una consistencia que el campo tradicional no siempre ofrece. Sin viento, sin calor extremo y con una iluminación perfecta.</p>
      
      <h2>2. Feedback instantáneo</h2>
      <p>En un campo de prácticas convencional, a menudo "adivinas" por qué la bola ha hecho un slice. En PAR 5, lo ves en pantalla con datos reales. El aprendizaje es hasta 3 veces más rápido.</p>
      
      <blockquote>"El golf indoor no es solo práctica; es ciencia aplicada a cada golpe."</blockquote>

      <h2>3. Optimización del tiempo</h2>
      <p>Jugar 18 hoyos en un simulador toma aproximadamente una hora para una persona. Es la solución perfecta para el profesional ocupado en Sevilla que no quiere renunciar a su pasión.</p>
      
      <h2>4. Entorno social y relajado</h2>
      <p>Nuestro bar premium y la atmósfera exclusiva convierten cada sesión en una experiencia social única, lejos de las etiquetas rígidas de algunos clubes tradicionales.</p>
      
      <h2>5. Acceso a campos legendarios</h2>
      <p>¿Quiere jugar en St Andrews o Pebble Beach sin salir de Sevilla? TRACKMAN IO le permite viajar por el mundo desde nuestras instalaciones en Camas.</p>
    `,
  },
  "mejorar-swing-en-casa": {
    title:
      "Cómo mejorar su swing este invierno: Guía definitiva para golfistas en Sevilla",
    image: "/Player_swinging.jpg",
    date: "15 Mar, 2026",
    author: "Equipo PAR 5",
    category: "Consejos",
    content: `
      <p>Mantener el ritmo de juego durante los meses de invierno es el mayor desafío para cualquier golfista. En Sevilla, aunque el invierno es suave, la falta de luz y la humedad pueden afectar su práctica. Aquí tiene nuestra guía para no perder el toque.</p>
      
      <h2>El enfoque en la técnica, no en la distancia</h2>
      <p>El invierno es la temporada ideal para trabajar en los fundamentos. En PAR 5, recomendamos centrarse en el <em>tempo</em> y el equilibrio. Con el feedback de TRACKMAN IO, puede ver si su secuencia de swing se mantiene estable incluso cuando no está en el campo.</p>
      
      <blockquote>"El invierno es la pretemporada donde se ganan los torneos de primavera."</blockquote>

      <h2>Ejercicios recomendados</h2>
      <p>Practique el "half-swing" para asegurar un contacto sólido. Los datos de impacto le dirán si está golpeando el centro de la cara de forma consistente.</p>
      
      <p>Recuerde que en PAR 5 Sevilla estamos abiertos todos los días para ayudarle a que su hándicap no suba con las temperaturas bajas. Le esperamos.</p>
    `,
  },
};

export default function Article() {
  const { id } = useParams();
  const article = articlesContent[id as keyof typeof articlesContent];
  const articleVideoEmbedUrl =
    article && "videoEmbedUrl" in article ? article.videoEmbedUrl : undefined;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (!article) {
    return (
      <div className="pt-48 pb-24 px-6 text-center">
        <h1 className="text-4xl font-serif text-forest mb-8">
          Artículo no encontrado
        </h1>
        <Link
          to="/comunidad"
          className="text-gold uppercase tracking-widest font-bold flex items-center justify-center gap-4"
        >
          <ArrowLeft size={18} /> Volver a la Comunidad
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-offwhite min-h-screen selection:bg-gold/30">
      <SEO
        title={article.title}
        description={`${article.category} PAR 5 Sevilla: ${article.title}`}
        canonical={`/comunidad/${id}`}
        ogType="article"
        ogImage={article.image}
      />

      {/* Barra de progreso de lectura */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gold z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Sección Hero */}
      <section className="relative min-h-[640px] xl:h-[90vh] xl:min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-forest/50"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-transparent to-forest/80"></div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 h-full flex flex-col justify-center">
          {/* Meta superior izquierda (Escritorio) */}
          <div className="hidden xl:flex absolute left-6 top-32 flex-col gap-10 items-start">
            <Link
              to="/comunidad"
              className="inline-flex items-center gap-4 text-white/50 text-[10px] uppercase tracking-[0.5em] font-black hover:text-gold transition-all group"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-2 transition-transform"
              />{" "}
              Volver a la Comunidad
            </Link>
            <div className="space-y-4">
              <p className="text-white/30 text-[9px] uppercase tracking-[0.4em] font-black">
                Categoría
              </p>
              <span className="inline-block bg-gold text-white px-6 py-2 rounded-full text-[9px] uppercase tracking-widest font-black shadow-xl shadow-gold/20">
                {article.category}
              </span>
            </div>
            <div className="space-y-2">
              <p className="text-white/30 text-[9px] uppercase tracking-[0.4em] font-black">
                Publicado el
              </p>
              <p className="text-white/60 text-sm font-serif">{article.date}</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Meta solo para móviles */}
            <div className="lg:hidden flex flex-col items-center gap-8 mb-12">
              <Link
                to="/comunidad"
                className="inline-flex items-center gap-4 text-white/50 text-[10px] uppercase tracking-[0.5em] font-black"
              >
                <ArrowLeft size={14} /> Volver a la Comunidad
              </Link>
              <div className="flex items-center gap-6">
                <span className="bg-gold text-white px-6 py-1.5 rounded-full text-[9px] uppercase tracking-widest font-black shadow-xl shadow-gold/20">
                  {article.category}
                </span>
                <span className="text-white/40 text-[9px] uppercase tracking-widest font-black">
                  {article.date}
                </span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-[1.1] tracking-tighter mb-16 break-words px-4">
              {article.title}
            </h1>

            <div className="flex justify-center">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8 xl:gap-10 px-8 xl:px-12 py-6 xl:py-8 bg-white/5 backdrop-blur-xl rounded-[2rem] md:rounded-full border border-white/10 shadow-2xl w-full max-w-2xl">
                {/* Autor */}
                <div className="flex items-center justify-center md:justify-end gap-5">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/10 shrink-0">
                    <User size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] uppercase tracking-[0.3em] font-black text-white/50">
                      Escrito por
                    </p>
                    <p className="text-lg font-serif text-gold truncate max-w-[150px] flex items-center gap-2">
                      {article.author}
                    </p>
                  </div>
                </div>

                {/* Divisor */}
                <div className="h-8 w-px bg-white/10 hidden md:block"></div>

                {/* Compartir */}
                <div className="flex items-center justify-center md:justify-start gap-6">
                  <p className="text-[9px] uppercase tracking-[0.3em] font-black text-white/30">
                    Compartir
                  </p>
                  <div className="flex gap-3">
                    {[
                      {
                        Icon: Instagram,
                        url: "https://www.instagram.com/par5golfsevilla/",
                      },
                    ].map((social, i) => (
                      <a
                        key={i}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold hover:text-white border border-white/10 flex items-center justify-center text-white/60 transition-all"
                      >
                        <social.Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sección de contenido */}
      <section className="py-24 md:py-32 xl:py-40 px-6 relative">
        {/* Elementos decorativos de fondo */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-50">
          <div className="absolute top-[20%] -left-20 text-[20vw] font-serif text-forest/5 leading-none select-none -rotate-12 flex items-center gap-4">
            <Logo className="h-[15vw]" variant="dark" />
          </div>
          <div className="absolute bottom-[20%] -right-20 text-[20vw] font-serif text-forest/5 leading-none select-none rotate-12">
            SEVILLA
          </div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {articleVideoEmbedUrl && (
              <div className="mb-16 xl:mb-24 overflow-hidden bg-forest shadow-[0_40px_90px_-30px_rgba(5,59,46,0.45)] border border-forest/10">
                <iframe
                  title={article.title}
                  src={articleVideoEmbedUrl}
                  className="w-full aspect-video object-cover bg-forest"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            )}

            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <div className="mt-20 xl:mt-32 pt-12 xl:pt-20 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-12 xl:gap-16">
              <div className="space-y-6">
                <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/35">
                  Temas relacionados
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "GolfIndoor",
                    "Tecnología",
                    "Sevilla",
                    "TRACKMAN IO",
                    "EliteTraining",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] uppercase tracking-widest font-bold text-white/80 bg-white/5 px-6 py-3 rounded-full hover:bg-gold hover:text-white transition-all cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center md:items-end gap-6">
                <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/35">
                  ¿Le ha gustado?
                </p>
                <div className="flex gap-4">
                  {[
                    {
                      Icon: Instagram,
                      url: "https://www.instagram.com/par5golfsevilla/",
                    },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:bg-gold hover:text-white transition-all shadow-xl shadow-forest/5"
                    >
                      <social.Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tarjeta de llamada a la acción (CTA) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 xl:mt-40 p-10 md:p-16 xl:p-32 bg-forest rounded-[3rem] xl:rounded-[5rem] text-white text-center space-y-10 xl:space-y-12 relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(5,59,46,0.3)]"
          >
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[150px]"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>

            <div className="relative z-10 space-y-10">
              <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black block">
                Únase a la élite
              </span>
              <h3 className="text-5xl md:text-7xl xl:text-8xl font-serif leading-[0.9] tracking-tighter">
                Su mejor <br /> <span className="text-gold italic">swing</span>{" "}
                <br /> empieza aquí.
              </h3>
              <p className="text-white/40 max-w-2xl mx-auto text-xl font-light leading-relaxed">
                No deje que su juego se detenga. Reserve hoy mismo su sesión con
                TRACKMAN IO y experimente una nueva forma de entrenar golf indoor
                en Sevilla.
              </p>
              <div className="pt-10">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-gold text-white px-20 py-8 rounded-full text-xs font-black uppercase tracking-[0.4em] hover:bg-white hover:text-forest transition-all duration-500 shadow-2xl shadow-gold/20 active:scale-95"
                >
                  Reservar sesión
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
