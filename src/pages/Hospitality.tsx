import { motion } from "motion/react";
import {
  Hotel,
  Star,
  Coffee,
  ShieldCheck,
  ChevronRight,
  Clock,
  MapPin,
} from "lucide-react";
import SEO from "../components/SEO";
import { bookingUrl } from "../constants/links";

export default function Hospitality() {
  return (
    <div className="pt-32 pb-24 xl:pb-40 px-6 bg-offwhite min-h-screen">
      <SEO
        title="Huéspedes e Iberflat | PAR5 Sevilla"
        description="Servicio de hospitalidad para huéspedes de Iberflat Sevilla con acceso preferente a golf indoor en PAR 5 Sevilla."
        canonical="/huespedes"
      />

      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20 xl:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black block">
              Exclusive Partnership
            </span>
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-serif text-forest tracking-tighter leading-[0.9]">
              Huéspedes <br />
              <span className="text-gold italic font-light">Elite</span>
            </h1>
            <p className="text-mate/60 max-w-2xl mx-auto mt-12 text-lg font-light leading-relaxed">
              En colaboración con el{" "}
              <span className="text-forest font-bold">Hotel Iberflat</span>,
              ofrecemos un servicio de hospitalidad y golf indoor diseñado para
              los viajeros más exigentes.
            </p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center mb-24 xl:mb-40">
          <div className="space-y-8 xl:space-y-12">
            <h2 className="text-5xl font-serif text-forest leading-tight">
              Su Hogar <br />
              Lejos de Casa
            </h2>
            <div className="space-y-8">
              {[
                {
                  title: "Acceso Prioritario",
                  desc: "Reservas preferentes para clientes alojados en Iberflat.",
                  icon: Clock,
                },
                {
                  title: "Pack Bienvenida",
                  desc: "Sesión de cortesía de 15 min y refresco de bienvenida.",
                  icon: Coffee,
                },
                {
                  title: "Ubicación Premium",
                  desc: "A tan solo unos pasos de su habitación en Camas, Sevilla.",
                  icon: MapPin,
                },
                {
                  title: "Privacidad Total",
                  desc: "Entorno discreto y seguro para su práctica diaria.",
                  icon: ShieldCheck,
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 group"
                >
                  <div className="w-14 h-14 bg-forest/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-forest group-hover:text-white transition-all duration-500">
                    <item.icon
                      size={24}
                      className="text-forest group-hover:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif text-forest">
                      {item.title}
                    </h3>
                    <p className="text-mate/50 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] xl:rounded-[5rem] overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"
                alt="Hotel Luxury Hospitality"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-forest/20 mix-blend-multiply"></div>
            </div>
            <div className="absolute -bottom-8 -right-6 xl:-bottom-10 xl:-right-10 w-48 h-48 xl:w-64 xl:h-64 bg-gold rounded-[2rem] xl:rounded-[3rem] p-8 xl:p-10 flex flex-col justify-end text-forest shadow-2xl z-20">
              <Star className="mb-4" />
              <p className="text-[10px] uppercase tracking-widest font-black">
                Certificado
              </p>
              <h4 className="text-2xl font-serif">Excelencia Iberflat</h4>
            </div>
          </div>
        </div>

        <section className="bg-forest p-10 md:p-16 xl:p-32 rounded-[3rem] xl:rounded-[5rem] text-white text-center space-y-10 xl:space-y-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold rounded-full blur-[200px]"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif leading-tight relative z-10">
            ¿Es usted cliente de <br />
            <span className="text-gold italic font-light italic">
              Iberflat Sevilla
            </span>
            ?
          </h2>
          <p className="text-white/50 text-xl font-light max-w-2xl mx-auto relative z-10">
            Solicite su código de beneficio exclusivo en la recepción del hotel
            y disfrute del estándar PAR 5.
          </p>
          <div className="pt-8 relative z-10">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !bg-gold !text-white hover:!bg-white hover:!text-forest !px-16 !py-5"
            >
              Reservar con Beneficio
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
