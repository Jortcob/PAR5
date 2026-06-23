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
import CookieConsent from "./CookieConsent";
import { sendNewsletterSubscription } from "../services/emailService";
import { bookingUrl } from "../constants/links";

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
    { name: "Inicio", path: "/" },
    { name: "Academia", path: "/academia" },
    { name: "Empresa&nbsp;y<br/>eventos", path: "/eventos" },
    { name: "Tarifas&nbsp;y<br/>membresías", path: "/tarifas" },
    { name: "Tecnología", path: "/tecnologia" },
    { name: "Bar", path: "/bar-shop" },
    { name: "Comunidad", path: "/comunidad" },
    { name: "Sobre<br/>nosotros", path: "/sobre-nosotros" },
    { name: "Contacto", path: "/contacto" },
  ];

  const mapsUrl = "https://maps.app.goo.gl/t4Ue7UVSDSg7bqcH6";
  const partnerBrands = [
    { name: "Cruzcampo", logo: "/cruzcampo.png" },
    { name: "Coca-Cola", logo: "/cocacola.png" },
    { name: "Sotocafé", logo: "/sotocafe.png" },
  ];
  const useTransparentNav = !scrolled;

  return (
    <div className="min-h-screen font-sans bg-offwhite text-mate">
      {/* Barra de navegación */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl py-3 shadow-2xl border-b border-forest/5"
            : useTransparentNav
              ? "bg-transparent py-4 lg:py-8"
              : "bg-white py-4 shadow-md"
        }`}
      >
        <div className="max-w-[1700px] mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-1 group shrink-0 lg:mr-4 xl:mr-8"
          >
            <Logo
              className="h-9 md:h-11 w-auto"
              variant={scrolled || !useTransparentNav ? "dark" : "light"}
            />
          </Link>

          {/* Enlaces de escritorio */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-6 flex-1 justify-center px-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 text-[8.5px] xl:text-[9.5px] uppercase tracking-[0.1em] xl:tracking-[0.2em] font-black transition-all duration-500 text-center leading-[1.2] flex flex-col items-center justify-center min-h-[40px] whitespace-nowrap ${
                  location.pathname === link.path
                    ? "text-gold"
                    : scrolled || !useTransparentNav
                      ? "text-forest/70 hover:text-forest"
                      : "text-white/80 hover:text-white"
                }`}
              >
                <span
                  className="block"
                  dangerouslySetInnerHTML={{ __html: link.name }}
                />
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold"
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 md:gap-4 shrink-0 lg:ml-4 xl:ml-8 reserve-wrap">
            <img
              src={
                scrolled || !useTransparentNav
                  ? "/trackmanlogo-black-text.png"
                  : "/trackmanlogo.png"
              }
              alt="Trackman"
              className="h-12 md:h-16 w-auto object-contain opacity-85 shrink-0 transition-opacity duration-500"
            />
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kinetic-gradient reserve-pulse text-white inline-flex items-center justify-center px-5 md:px-8 xl:px-10 py-2.5 md:py-3.5 xl:py-4 rounded-full text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-gold/20"
            >
              Reservar
            </a>
            <button
              className={`lg:hidden p-2 rounded-full border transition-all duration-500 ${
                scrolled || !useTransparentNav
                  ? "text-forest border-forest/10 hover:bg-forest/5"
                  : "text-white border-white/20 hover:bg-white/10"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menú"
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
              className="absolute top-full left-0 w-full bg-white border-b border-forest/5 p-8 lg:hidden shadow-2xl"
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
                    <span
                      dangerouslySetInnerHTML={{
                        __html: link.name.replace("<br/>", " "),
                      }}
                    />
                  </Link>
                ))}
                <hr className="border-forest/5" />
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="kinetic-gradient text-white text-center py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-transform"
                >
                  Reservar Ahora
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className={useTransparentNav || scrolled ? "" : "pt-20 lg:pt-32"}>
        {children}
      </main>

      {/* Pie de página */}
      <footer className="bg-mate text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-6">
            <Logo className="h-8" variant="light" />
            <p className="text-white/40 text-sm leading-relaxed">
              La vanguardia del golf indoor en el entorno de Sevilla.
              Tecnología, exclusividad y pasión por el deporte.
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
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-white transition-all text-white/60"
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gold">
              Ubicación
            </h4>
            <div className="space-y-4">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 text-sm text-white/60 hover:text-gold transition-colors"
              >
                <MapPin size={18} className="text-gold shrink-0" />
                <span>
                  Calle Averroes, 1, <br />
                  41900, Vega de Triana, Sevilla
                </span>
              </a>
              <div className="flex gap-3 text-sm text-white/60">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+34 604 901 667</span>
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
                <span>Lunes</span>
                <span>7:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Martes</span>
                <span>7:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Miércoles</span>
                <span>7:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Jueves</span>
                <span>7:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Viernes</span>
                <span>7:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sábado</span>
                <span>7:00 - 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Domingo</span>
                <span>7:00 - 16:00</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gold">
              Newsletter
            </h4>
            <p className="text-white/40 text-xs">
              Reciba ofertas exclusivas y novedades de torneos.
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
                  placeholder="Su email"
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

        <div className="max-w-7xl mx-auto mt-20 pt-12 border-t border-white/10">
          <div className="mb-16">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gold mb-8 text-center">
              Partners
            </h4>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-8 md:gap-14">
              <div className="h-20 md:h-24 flex items-center">
                <img
                  src="/trackmanlogo.png"
                  alt="Trackman"
                  className="h-full w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
                />
              </div>
              {partnerBrands.map((brand) => (
                <div key={brand.name} className="h-16 md:h-20 flex items-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="h-full w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-0 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/20">
          <p>© 2026 PAR 5 Sevilla. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <Link
              to="/aviso-legal"
              className="hover:text-white transition-colors"
            >
              Aviso Legal
            </Link>
            <Link
              to="/politica-privacidad"
              className="hover:text-white transition-colors"
            >
              Privacidad
            </Link>
            <Link
              to="/politica-cookies"
              className="hover:text-white transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </footer>
      <CookieConsent />
    </div>
  );
}
