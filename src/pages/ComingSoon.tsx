import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Flag,
  Trophy,
  Target,
  ChevronRight,
  Instagram,
  Mail,
  Hammer,
  MapPin,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { sendNewsletterSubscription } from "../services/emailService";

import Logo from "../components/Logo";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      await sendNewsletterSubscription(email);
      setStatus("success");
      setMessage("Gracias. Le avisaremos muy pronto.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage("Hubo un error. Por favor, inténtelo de nuevo.");
    }
  };

  return (
    <div className="min-h-screen bg-forest text-white flex flex-col items-center p-6 relative overflow-hidden selection:bg-gold/30">
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="/Happy_golfers.jpg"
          alt=""
          className="h-full w-full object-cover grayscale-[25%]"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 z-0 bg-linear-to-b from-forest/80 via-forest/60 to-forest" />
      {/* Elementos decorativos de fondo eliminados para un look más limpio */}

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-4xl z-10 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center w-full"
        >
          <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-gold mb-8">
            Apertura muy pronto
          </h2>

          <div className="flex justify-center mb-12">
            <Logo className="h-28 md:h-36 w-auto" variant="light" />
          </div>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-serif leading-[0.95] tracking-tighter mb-10">
            Golf Indoor <br />
            <span className="text-gold italic font-light">en Sevilla</span>
          </h1>

          <p className="text-lg md:text-2xl text-white/70 mb-16 font-light max-w-2xl mx-auto leading-relaxed">
            Estamos preparando una experiencia premium con tecnologia TrackMan,
            academia, eventos y comunidad en Vega de Triana.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: Target,
                label: "Simuladores Pro",
                desc: "Precisión milimétrica",
              },
              {
                icon: Trophy,
                label: "Torneos",
                desc: "Compite con los mejores",
              },
              { icon: Flag, label: "Eventos", desc: "Su club en la ciudad" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 rounded-[2rem] flex flex-col items-center text-center group hover:border-gold/40 transition-all duration-500 backdrop-blur-sm"
              >
                <item.icon className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-serif text-white text-xl mb-2">
                  {item.label}
                </h3>
                <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] font-black">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-6 text-white/30">
              <span className="w-16 h-px bg-white/10" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-black text-gold">
                Ajustando el swing
              </span>
              <span className="w-16 h-px bg-white/10" />
            </div>

            <div className="max-w-md w-full">
              <form onSubmit={handleSubmit} className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Su correo electrónico"
                  required
                  disabled={status === "loading" || status === "success"}
                  className="w-full bg-white/10 border border-white/15 rounded-full px-8 py-6 text-white placeholder:text-white/30 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/10 transition-all text-sm disabled:opacity-50 shadow-inner"
                />
                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className="absolute right-2 top-2 bottom-2 kinetic-gradient text-white px-8 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 border border-gold/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : status === "success" ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <>
                      Notificarme <ChevronRight size={14} />
                    </>
                  )}
                </button>
              </form>

              <AnimatePresence>
                {message && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 text-[10px] uppercase tracking-widest font-bold ${status === "success" ? "text-gold" : "text-red-400"}`}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="w-full flex flex-col items-center gap-8 z-20 pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center justify-center gap-10">
            <a
              href="https://www.instagram.com/par5golfsevilla/"
              className="text-white/40 hover:text-gold transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href="mailto:info@par5golf.es"
              className="text-white/40 hover:text-gold transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
          <a
            href="https://maps.app.goo.gl/t4Ue7UVSDSg7bqcH6"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-white/30 hover:text-gold transition-all text-[9px] uppercase tracking-[0.3em] font-black bg-white/5 px-6 py-3 rounded-full border border-white/5"
          >
            <MapPin size={14} className="text-gold" />
            Calle Averroes, 1, Vega de Triana, Sevilla
          </a>
        </motion.div>

        <div className="flex flex-col items-center gap-5 border-y border-white/10 py-8">
          <span className="text-[9px] uppercase tracking-[0.35em] text-gold font-black">
            Partners
          </span>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-8 md:gap-12">
            <img
              src="/trackmanlogo.png"
              alt="Trackman"
              className="h-16 md:h-20 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
            />
            {[
              { name: "Cruzcampo", logo: "/cruzcampo.png" },
              { name: "Coca-Cola", logo: "/cocacola.png" },
              { name: "Sotocafé", logo: "/sotocafe.png" },
            ].map((brand) => (
              <img
                key={brand.name}
                src={brand.logo}
                alt={brand.name}
                className="h-14 md:h-16 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Logo className="h-6 opacity-40 grayscale" variant="light" />
          <div className="text-[9px] text-white/20 font-black uppercase tracking-[0.3em]">
            &copy; {new Date().getFullYear()} PAR5 Sevilla
          </div>
        </div>
      </footer>

      {/* Textura de fondo */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>
    </div>
  );
}
