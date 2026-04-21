import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Instagram,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";
import { sendNewsletterSubscription } from "../services/emailService";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const location = useLocation();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setNewsletterStatus("loading");
    try {
      await sendNewsletterSubscription(newsletterEmail);
      setNewsletterStatus("success");
      setNewsletterEmail("");
      setTimeout(() => setNewsletterStatus("idle"), 5000);
    } catch (error) {
      setNewsletterStatus("error");
      setTimeout(() => setNewsletterStatus("idle"), 5000);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cerrar el menú al cambiar de ruta
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Academia", path: "/academia" },
    { name: "Eventos", path: "/eventos" },
    { name: "Tarifas", path: "/tarifas" },
    { name: "Magazine", path: "/magazine" },
    { name: "Galería", path: "/galeria" },
    { name: "Sobre Nosotros", path: "/sobre-nosotros" },
  ];

  const isHome = location.pathname === "/";
  const isAcademy = location.pathname === "/academia";
  const isArticle = location.pathname.startsWith("/magazine/");

  const useTransparentNav = isHome || isAcademy || isArticle;

  return (
    <div className="min-h-screen font-sans bg-offwhite text-mate">
      {/* Barra de navegación */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl py-3 shadow-2xl border-b border-forest/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-1 group">
            <Logo
              className="h-8 md:h-10 w-auto"
              variant={scrolled || !useTransparentNav ? "dark" : "light"}
            />
          </Link>

          {/* Enlaces de escritorio */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 text-[10px] uppercase tracking-[0.3em] font-black transition-all duration-500 ${
                  location.pathname === link.path
                    ? "text-gold"
                    : scrolled || !useTransparentNav
                      ? "text-forest/60 hover:text-forest"
                      : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold"
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/reserva"
              className="kinetic-gradient text-white px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-gold/20"
            >
              Reservar Ahora
            </Link>
            <button
              className={`md:hidden transition-colors duration-500 ${scrolled || !useTransparentNav ? "text-forest" : "text-white"}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white border-b border-forest/5 p-8 md:hidden shadow-2xl"
            >
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-sm uppercase tracking-[0.2em] font-black transition-colors ${
                      location.pathname === link.path
                        ? "text-gold"
                        : "text-forest"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-forest/5" />
                <Link
                  to="/reserva"
                  onClick={() => setIsMenuOpen(false)}
                  className="kinetic-gradient text-white text-center py-4 rounded-full font-bold uppercase tracking-widest text-xs"
                >
                  Reservar Ahora
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className={useTransparentNav ? "" : "pt-32"}>{children}</main>

      {/* Pie de página */}
      <footer className="bg-mate text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-6">
            <Logo className="h-8" variant="light" />
            <p className="text-white/40 text-sm leading-relaxed">
              La vanguardia del golf indoor en el corazón de Sevilla.
              Tecnología, exclusividad y pasión por el deporte.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-mate transition-all"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gold">
              Ubicación
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 text-sm text-white/60">
                <MapPin size={18} className="text-gold shrink-0" />
                <span>
                  Calle Averroes, 1, <br />
                  41900 Camas, Sevilla
                </span>
              </div>
              <div className="flex gap-3 text-sm text-white/60">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+34 954 00 00 00</span>
              </div>
              <div className="flex gap-3 text-sm text-white/60">
                <Mail size={18} className="text-gold shrink-0" />
                <span>info@par5golf.es</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gold">
              Horario
            </h4>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex justify-between">
                <span>Lunes - Jueves</span>
                <span>10:00 - 22:00</span>
              </div>
              <div className="flex justify-between">
                <span>Viernes - Sábado</span>
                <span>10:00 - 00:00</span>
              </div>
              <div className="flex justify-between">
                <span>Domingo</span>
                <span>10:00 - 20:00</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gold">
              Newsletter
            </h4>
            <p className="text-white/40 text-xs">
              Recibe ofertas exclusivas y novedades de torneos.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col gap-2"
            >
              <div className="flex">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Tu email"
                  required
                  disabled={
                    newsletterStatus === "loading" ||
                    newsletterStatus === "success"
                  }
                  className="bg-white/5 border border-white/10 py-3 px-4 text-sm focus:ring-2 focus:ring-gold outline-none w-full disabled:opacity-50 transition-all placeholder:text-white/20"
                />
                <button
                  type="submit"
                  disabled={
                    newsletterStatus === "loading" ||
                    newsletterStatus === "success"
                  }
                  className="bg-gold px-4 hover:bg-gold-hover transition-colors disabled:opacity-50 flex items-center justify-center min-w-12"
                >
                  {newsletterStatus === "loading" ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : newsletterStatus === "success" ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <ChevronRight size={20} />
                  )}
                </button>
              </div>
              <AnimatePresence>
                {newsletterStatus === "success" && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[10px] text-gold font-bold uppercase tracking-widest"
                  >
                    ¡Suscrito con éxito!
                  </motion.p>
                )}
                {newsletterStatus === "error" && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[10px] text-red-400 font-bold uppercase tracking-widest"
                  >
                    Error al suscribirse.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/20">
          <p>© 2026 PAR 5 Sevilla. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">
              Aviso Legal
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacidad
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
