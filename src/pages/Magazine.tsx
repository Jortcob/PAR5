import { type FormEvent, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import Logo from "../components/Logo";
import SEO from "../components/SEO";
import { sendNewsletterSubscription } from "../services/emailService";
import laraBanner from "../../banner_lara.png";

type MagazineArticle = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
};

const articles: MagazineArticle[] = [
  {
    id: "entrevista-jose-manuel-lara-par5",
    title:
      "José Manuel Lara en PAR5: una conversación sobre golf, experiencia y alto rendimiento",
    excerpt:
      "El golfista valenciano comparte con PAR5 su visión del juego, la evolución del entrenamiento y la importancia de disfrutar cada golpe.",
    image: laraBanner,
    date: "22 Jun, 2026",
    author: "Equipo PAR 5",
    category: "Entrevista",
  },
  {
    id: "trackman-io-tecnologia-pga",
    title:
      "TRACKMAN IO: Por qué los profesionales del PGA Tour confían en esta tecnología",
    excerpt:
      "Descubra cómo los datos de impacto y vuelo de bola en tiempo real pueden transformar su juego de forma radical.",
    image: "/c3d6d873-5691-4760-9459-b8825eec22fd.png",
    date: "28 Mar, 2026",
    author: "Equipo PAR 5",
    category: "Tecnología",
  },
  {
    id: "beneficios-golf-indoor",
    title:
      "5 Beneficios del Golf Indoor que no conocía (y por qué Sevilla es el lugar ideal)",
    excerpt:
      "Desde la consistencia del clima hasta el análisis profundo de cada swing, el golf indoor está redefiniendo el entrenamiento.",
    image: "/info_trackman4.jpg",
    date: "24 Mar, 2026",
    author: "Equipo PAR 5",
    category: "Entrenamiento",
  },
  {
    id: "mejorar-swing-en-casa",
    title:
      "Cómo mejorar su swing este verano: Guía definitiva para golfistas en Sevilla",
    excerpt:
      "No deje que la temporada baja afecte su hándicap. Le mostramos los mejores ejercicios para mantenerse en forma.",
    image: "/Player_swinging.jpg",
    date: "15 Mar, 2026",
    author: "Equipo PAR 5",
    category: "Consejos",
  },
];

const whatsappCommunityUrl =
  "https://chat.whatsapp.com/Dipt1yaT94BG2yYbBkWeIG";

function WhatsAppCommunityLink() {
  return (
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
  );
}

export default function Magazine() {
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleNewsletterSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "");
    if (!email) return;

    setNewsletterStatus("loading");
    try {
      await sendNewsletterSubscription(email);
      e.currentTarget.reset();
      setNewsletterStatus("success");
      setTimeout(() => setNewsletterStatus("idle"), 5000);
    } catch (error) {
      setNewsletterStatus("error");
      setTimeout(() => setNewsletterStatus("idle"), 5000);
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-24 xl:pb-40 px-6 bg-offwhite min-h-screen selection:bg-gold/30">
      <SEO
        title="Comunidad | PAR5 Sevilla"
        description="Artículos, consejos técnicos y cultura de golf indoor de PAR 5 Sevilla. Tecnología, entrenamiento y comunidad golfista en Camas."
        canonical="/comunidad"
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 xl:gap-12 mb-20 xl:mb-32 border-b border-forest/10 pb-12 xl:pb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-8 block">
              Edición 2026
            </span>
            <h1 className="text-4xl md:text-7xl xl:text-8xl font-serif text-forest leading-[1.1] tracking-tighter">
              Cultura <br /> <span className="text-gold italic">Golf</span> &{" "}
              <br /> Vanguardia
            </h1>
            <div className="mt-10">
              <WhatsAppCommunityLink />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-xs text-right hidden md:block"
          >
            <p className="text-mate/60 text-lg leading-relaxed font-light italic">
              "Explorando la intersección entre la tecnología de élite y el
              estilo de vida del golfista moderno."
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] font-black text-gold">
              Directores de PAR5
            </p>
          </motion.div>
        </div>

        {/* Artículo destacado */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] md:aspect-[21/8] xl:aspect-[21/7] rounded-[3rem] xl:rounded-[5rem] mb-20 xl:mb-32 group shadow-[0_50px_100px_-20px_rgba(5,59,46,0.2)] overflow-hidden"
        >
          <div className="absolute inset-0 rounded-[3rem] xl:rounded-[5rem] overflow-hidden">
            <img
              src={articles[0].image}
              alt={articles[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4s] ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent"></div>
          </div>

          <div className="absolute inset-0 flex flex-col justify-between pt-4 md:pt-10 xl:pt-12 px-8 md:px-16 xl:px-24 pb-12 md:pb-16 xl:pb-24 z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 text-white/40 text-[10px] uppercase tracking-[0.3em] font-black">
                <span>{articles[0].date}</span>
                <div className="w-1 h-1 rounded-full bg-gold"></div>
                <span className="flex items-center gap-2">
                  {articles[0].author}
                </span>
              </div>
              <span className="bg-gold text-white text-[9px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-2xl shadow-gold/20 inline-block">
                {articles[0].category}
              </span>
            </motion.div>

            <div className="space-y-6 md:space-y-10">
              <h2 className="text-2xl md:text-5xl xl:text-6xl font-serif text-white leading-[1.1] tracking-tighter break-words">
                {articles[0].title}
              </h2>
              <Link
                to={`/comunidad/${articles[0].id}`}
                className="group/btn inline-flex items-center gap-6 text-gold text-xs font-black uppercase tracking-[0.4em] transition-all"
              >
                <span className="border-b-2 border-gold/0 group-hover/btn:border-gold transition-all pb-1">
                  Ver entrevista completa
                </span>
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center group-hover/btn:bg-gold group-hover/btn:text-white transition-all">
                  <ArrowRight size={20} />
                </div>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Cuadrícula de artículos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 xl:gap-20">
          {articles.slice(1).map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link to={`/comunidad/${article.id}`}>
                <div className="aspect-[4/5] rounded-[2.5rem] xl:rounded-[4rem] overflow-hidden mb-8 xl:mb-12 shadow-2xl relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/20 transition-colors duration-500"></div>
                  <div className="absolute top-8 left-8">
                    <span className="bg-white/90 backdrop-blur-xl text-forest text-[9px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-xl">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="space-y-6 px-4">
                  <div className="flex items-center gap-4 text-mate/30 text-[10px] uppercase tracking-[0.3em] font-black">
                    <span>{article.date}</span>
                    <div className="w-1 h-1 rounded-full bg-gold"></div>
                    <span className="flex items-center gap-2">
                      {article.author}
                    </span>
                  </div>
                  <h3 className="text-3xl font-serif text-forest leading-[1.1] tracking-tight group-hover:text-gold transition-colors duration-500">
                    {article.title}
                  </h3>
                  <p className="text-mate/60 text-lg leading-relaxed font-light line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="pt-4 flex items-center gap-4 text-gold text-[10px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500">
                    Seguir leyendo <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Tarjeta de Newsletter / Membresía */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-forest p-8 xl:p-16 rounded-[2.5rem] xl:rounded-[4rem] text-white flex flex-col justify-between relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(5,59,46,0.3)]"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[80px]"></div>
            <div className="relative z-10 space-y-10">
              <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black block">
                Newsletter
              </span>
              <h3 className="text-4xl font-serif leading-[0.9] tracking-tighter">
                Suscríbase a la <br />{" "}
                <span className="text-gold italic">élite</span> del golf.
              </h3>
              <p className="text-white/40 text-lg leading-relaxed font-light">
                Reciba consejos técnicos, noticias exclusivas y ofertas
                especiales directamente en su bandeja de entrada.
              </p>
              <div className="pt-8">
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <div className="relative">
                    <input
                      name="email"
                      type="email"
                      placeholder="Su email"
                      required
                      disabled={
                        newsletterStatus === "loading" ||
                        newsletterStatus === "success"
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-full px-8 py-6 pr-32 text-sm focus:outline-none focus:border-gold transition-all disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={
                        newsletterStatus === "loading" ||
                        newsletterStatus === "success"
                      }
                      className="absolute right-2 top-2 bottom-2 bg-gold text-white px-8 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-forest transition-all disabled:opacity-50 flex items-center justify-center min-w-24"
                    >
                      {newsletterStatus === "loading" ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : newsletterStatus === "success" ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        "Unirse"
                      )}
                    </button>
                  </div>
                  <AnimatePresence>
                    {newsletterStatus === "success" && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-[10px] text-gold font-bold uppercase tracking-widest"
                      >
                        ¡Suscrito con éxito!
                      </motion.p>
                    )}
                    {newsletterStatus === "error" && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-[10px] text-red-400 font-bold uppercase tracking-widest"
                      >
                        Error al suscribirse.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
