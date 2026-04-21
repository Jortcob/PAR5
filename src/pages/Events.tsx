import { motion } from "motion/react";
import { Calendar, Users, Briefcase, Trophy } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Events() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  const events = [
    {
      id: "torneos",
      title: "Torneos Mensuales",
      icon: Trophy,
      desc: "Compite con los mejores golfistas de la ciudad en nuestros torneos mensuales con premios exclusivos.",
      image:
        "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2076&auto=format&fit=crop",
    },
    {
      id: "empresas",
      title: "Eventos Corporativos",
      icon: Briefcase,
      desc: "Transforma tu team building con una experiencia de golf indoor, catering premium y salas de reuniones.",
      image:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
    },
    {
      id: "privados",
      title: "Celebraciones Privadas",
      icon: Users,
      desc: "Cumpleaños, despedidas o simplemente una reunión de amigos con simuladores exclusivos y servicio de bar.",
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop",
    },
  ];

  return (
    <div className="pt-32 pb-24 px-6 bg-offwhite min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="section-title">Eventos & Experiencias</h1>
          <p className="text-mate/60 max-w-2xl mx-auto">
            Creamos momentos inolvidables combinando deporte, tecnología y un
            ambiente exclusivo en Sevilla.
          </p>
        </div>

        <div className="space-y-32">
          {events.map((event, idx) => (
            <motion.div
              key={event.title}
              id={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row items-center gap-16 ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="w-full lg:w-1/2 aspect-video overflow-hidden rounded-[3rem] shadow-2xl">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full lg:w-1/2 space-y-10">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-forest flex items-center justify-center text-white rounded-[2rem] shadow-xl shadow-forest/20">
                    <event.icon size={32} />
                  </div>
                  <div className="h-px flex-grow bg-forest/5"></div>
                </div>
                <h2 className="text-5xl font-serif text-forest leading-tight">
                  {event.title}
                </h2>
                <p className="text-mate/50 leading-relaxed text-xl font-light">
                  {event.desc}
                </p>
                <div className="pt-6">
                  <button className="btn-outline !px-12">
                    Solicitar Información
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
