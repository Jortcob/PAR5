import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSearchParams } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  ChevronDown,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import SEO from "../components/SEO";
import { sendContactMessage } from "../services/emailService";

const faqs = [
  {
    q: "¿Necesito llevar mis propios palos?",
    a: "No es estrictamente necesario. En PAR5 disponemos de juegos de palos premium de alquiler para caballeros, señoras y juniors. No obstante, recomendamos traer los propios para obtener datos más precisos de su juego habitual.",
  },
  {
    q: "¿Cuántas personas pueden jugar por simulador?",
    a: "Recomendamos un máximo de 4 personas por simulador para garantizar una experiencia fluida y tiempo suficiente de juego para todos. Para grupos más grandes, consulte nuestras opciones de eventos.",
  },
  {
    q: "¿Es necesario tener handicap para jugar?",
    a: "En absoluto. PAR5 es el lugar perfecto para debutar en el golf sin la presión de un campo abierto. Nuestro equipo le orientará para que disfrute desde el primer golpe.",
  },
];

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [searchParams] = useSearchParams();
  const defaultSubject =
    searchParams.get("asunto") === "academia"
      ? "Dar de alta en la academia"
      : "Información General";
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFormStatus("loading");
    setFormError("");

    const formData = new FormData(form);

    try {
      await sendContactMessage({
        name: String(formData.get("name") || ""),
        lastName: String(formData.get("lastName") || ""),
        email: String(formData.get("email") || ""),
        phone: String(formData.get("phone") || ""),
        address: String(formData.get("address") || ""),
        subject: String(formData.get("subject") || ""),
        message: String(formData.get("message") || ""),
      });

      form.reset();
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 5000);
    } catch (error) {
      console.error("No se pudo enviar el formulario de contacto:", error);
      setFormError(
        error instanceof Error &&
          error.message.includes("Configuración de correo incompleta")
          ? "El correo no está configurado todavía. Revise las variables de EmailJS."
          : error instanceof Error
            ? error.message
            : "Revise la configuración de EmailJS.",
      );
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Contacto & FAQ | PAR5 Sevilla"
        description="Póngase en contacto con nuestro equipo, resuelva sus dudas y encuentre nuestras instalaciones en Camas, Sevilla. Estamos aquí para ayudarle."
        canonical="/contacto"
      />

      {/* Hero Section */}
      <section className="relative min-h-[560px] lg:min-h-[620px] flex items-center bg-forest overflow-hidden pt-32 pb-20 md:py-0">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/Happy_golfers.jpg"
            className="w-full h-full object-cover"
            alt="Contact Context"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-8 block">
              Atención Personalizada
            </span>
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-serif text-white mb-8 tracking-tighter leading-tight">
              ¿Hablamos de <br />
              <span className="text-gold italic font-light italic">
                su juego?
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 md:py-32 xl:py-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32">
          {/* Info Side */}
          <div className="space-y-16">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-serif text-forest tracking-tighter uppercase">
                Directo al <span className="text-gold italic">objetivo</span>
              </h2>
              <p className="text-mate/50 text-xl font-light leading-relaxed">
                No importa si tiene una duda técnica sobre TRACKMAN IO o quiere
                organizar un cierre de temporada para su club. Nuestro equipo
                responde en menos de 24h.
              </p>
            </div>

            <div className="space-y-10">
              <div className="flex gap-8 group">
                <div className="w-16 h-16 bg-forest rounded-2xl flex items-center justify-center text-gold shadow-xl group-hover:scale-110 transition-transform">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-forest font-serif text-2xl mb-2">
                    Visítenos
                  </h4>
                  <p className="text-mate/40 text-sm font-light leading-relaxed font-sans">
                    Calle Averroes, 1, 41900 <br />
                    Vega de Triana, Sevilla
                  </p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-16 h-16 bg-forest rounded-2xl flex items-center justify-center text-gold shadow-xl group-hover:scale-110 transition-transform">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-forest font-serif text-2xl mb-2">
                    Llamadas & WhatsApp
                  </h4>
                  <p className="text-mate/40 text-sm font-light leading-relaxed font-sans">
                    +34 604 901 667
                  </p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-16 h-16 bg-forest rounded-2xl flex items-center justify-center text-gold shadow-xl group-hover:scale-110 transition-transform">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="text-forest font-serif text-2xl mb-2">
                    Email
                  </h4>
                  <p className="text-mate/40 text-sm font-light leading-relaxed font-sans">
                    info@par5.es <br />
                    direccion@par5.es
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-10">
              <a
                href="https://www.instagram.com/par5golfsevilla/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-6 group"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-forest transition-all">
                  <Instagram size={24} />
                </div>
                <span className="text-[10px] uppercase font-black tracking-widest text-forest">
                  Síganos para novedades diarias
                </span>
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12 xl:p-16 border border-forest/5 shadow-[0_50px_100px_-20px_rgba(42,67,62,0.15)] relative z-10"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase font-black tracking-widest text-forest/40 ml-4">
                      Nombre
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full bg-offwhite border-none rounded-2xl py-4 px-6 text-forest focus:ring-2 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase font-black tracking-widest text-forest/40 ml-4">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      className="w-full bg-offwhite border-none rounded-2xl py-4 px-6 text-forest focus:ring-2 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase font-black tracking-widest text-forest/40 ml-4">
                      Apellidos
                    </label>
                    <input
                      name="lastName"
                      type="text"
                      required
                      className="w-full bg-offwhite border-none rounded-2xl py-4 px-6 text-forest focus:ring-2 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase font-black tracking-widest text-forest/40 ml-4">
                      Teléfono
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      className="w-full bg-offwhite border-none rounded-2xl py-4 px-6 text-forest focus:ring-2 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-black tracking-widest text-forest/40 ml-4">
                    Dirección
                  </label>
                  <input
                    name="address"
                    type="text"
                    required
                    className="w-full bg-offwhite border-none rounded-2xl py-4 px-6 text-forest focus:ring-2 focus:ring-gold outline-none transition-all"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-black tracking-widest text-forest/40 ml-4">
                    Asunto del Mensaje
                  </label>
                  <select
                    name="subject"
                    defaultValue={defaultSubject}
                    className="w-full bg-offwhite border-none rounded-2xl py-4 px-6 text-forest focus:ring-2 focus:ring-gold outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option>Información General</option>
                    <option>Dar de alta en la academia</option>
                    <option>Empresas & Eventos</option>
                    <option>Alta de Socio</option>
                    <option>Alta de Socio PLUS</option>
                    <option>Problemas con mi reserva</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-black tracking-widest text-forest/40 ml-4">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    required
                    className="w-full bg-offwhite border-none rounded-2xl py-4 px-6 text-forest focus:ring-2 focus:ring-gold outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={
                    formStatus === "loading" || formStatus === "success"
                  }
                  className="w-full kinetic-gradient text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-4 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                >
                  {formStatus === "loading" ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : formStatus === "success" ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <>
                      Enviar Mensaje <Send size={16} />
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {formStatus === "success" && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-[10px] text-forest font-black uppercase tracking-widest"
                    >
                      ¡Mensaje enviado! Le responderemos en breve.
                    </motion.p>
                  )}
                  {formStatus === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-[10px] text-red-500 font-black uppercase tracking-widest"
                    >
                      {formError ||
                        "No se pudo enviar el mensaje. Inténtelo de nuevo."}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
            <div className="absolute -z-10 top-20 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 xl:py-48 px-6 bg-offwhite border-t border-forest/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 xl:mb-24 space-y-6">
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-black block">
              Centro de Ayuda
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-forest tracking-tighter">
              Preguntas <br />
              <span className="italic font-light">Frecuentes</span>
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`bg-white rounded-3xl overflow-hidden border border-forest/5 transition-all duration-500 ${activeFaq === i ? "shadow-2xl scale-[1.02]" : "shadow-sm hover:shadow-lg"}`}
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-10 py-8 flex items-center justify-between group"
                >
                  <span className="text-xl md:text-2xl font-serif text-forest text-left group-hover:text-gold transition-colors">
                    {f.q}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${activeFaq === i ? "bg-gold text-forest rotate-180" : "bg-offwhite text-mate/20"}`}
                  >
                    <ChevronDown size={20} />
                  </div>
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="px-10 pb-10 pt-2 text-mate/50 text-lg font-light leading-relaxed border-t border-forest/5 mt-2">
                        {f.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Map */}
      <section className="h-[50vh] relative grayscale contrast-125 opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-[3s]">
        <iframe
          title="Mapa de ubicación de PAR 5 Sevilla"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3170.197475895744!2d-6.02324912347264!3d37.39109017208428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd126c6978696767%3A0x67825624796767!2sC.%20Averroes%2C%201%2C%2041900%20Camas%2C%20Sevilla!5e0!3m2!1ses!2ses!4v1712738400000!5m2!1ses!2ses"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
