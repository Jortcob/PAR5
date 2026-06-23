import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Check, Info } from "lucide-react";
import Logo from "../components/Logo";
import SEO from "../components/SEO";
import { bookingUrl } from "../constants/links";

export default function Rates() {
  const memberships = [
    {
      name: "MEMBRESÍA PAR5",
      price: "40€",
      detail: "Acceso mensual",
      features: [
        "Acceso a tarifa socio",
        "10% en comidas y bebidas",
        "Análisis biomecánico",
        "Prioridad en eventos y competiciones",
      ],
    },
    {
      name: "MEMBRESÍA PAR5 PLUS",
      price: "60€",
      detail: "Acceso mensual plus",
      features: [
        "Acceso a tarifa socio",
        "10% en comidas y bebidas",
        "Análisis biomecánico",
        "Prioridad en eventos y competiciones",
        "Acceso anticipado",
        "2h simulador al mes",
      ],
    },
  ];

  const hourlyPrices = [
    { name: "No Socios", price: "45€", detail: "Precio por hora" },
    { name: "Socios", price: "30€", detail: "Precio por hora" },
  ];

  return (
    <div className="pt-32 pb-24 xl:pb-40 px-6 bg-offwhite min-h-screen">
      <SEO
        title="Tarifas y Membresías | PAR5 Sevilla"
        description="Consulte nuestras tarifas por hora y planes de membresía. Únase al club de golf indoor PAR5 Sevilla."
        canonical="/tarifas"
      />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 xl:mb-24">
          <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-black mb-6 block">
            Planes & Membresías
          </span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-serif text-forest mb-6 tracking-tighter">
            Inversión en <br />
            <span className="text-gold italic font-light">su pasión</span>
          </h1>
          <p className="text-mate/60 max-w-2xl mx-auto font-light text-lg">
            Elija entre sesiones por hora o membresías con tarifa socio,
            ventajas en bar y prioridad en eventos.
          </p>
        </div>

        <div
          className="offer-pulse mb-16 xl:mb-24 max-w-4xl mx-auto bg-gold text-forest rounded-[2.5rem] px-8 py-10 md:px-12 md:py-12 relative overflow-hidden text-center cursor-pointer transition-transform hover:scale-105"
          onClick={() => window.open("https://forms.par5.es", "_blank")}
        >
          <div className="absolute inset-0 bg-linear-to-r from-white/0 via-transparent to-white/0"></div>
          <div className="relative z-10 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.5em] font-black opacity-60">
              Oferta inicial
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tighter">
              25 primeros socios al 50%
            </h2>
            <p className="text-sm md:text-base font-bold uppercase tracking-[0.2em] opacity-70">
              Acceso anticipado
            </p>
          </div>
        </div>

        <div className="mb-24 xl:mb-40">
          <div className="flex items-center gap-6 mb-12">
            <div className="h-px flex-grow bg-forest/10"></div>
            <h2 className="text-sm uppercase tracking-[0.5em] font-black text-forest">
              Membresías de Club
            </h2>
            <div className="h-px flex-grow bg-forest/10"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left max-w-5xl mx-auto">
            {memberships.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 xl:p-12 rounded-[2.5rem] xl:rounded-[4rem] border border-forest/5 shadow-sm hover:shadow-2xl transition-all flex flex-col relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                <div className="absolute top-8 right-8 z-10 opacity-20 group-hover:opacity-30 transition-opacity pointer-events-none">
                  <Logo className="h-6 md:h-7 w-auto" variant="light" />
                </div>
                <div className="mb-10 relative z-10 pr-20 xl:pr-28">
                  <h3 className="text-2xl xl:text-3xl font-serif text-forest mb-4">
                    {plan.name}
                  </h3>
                  <p className="text-mate/40 text-[10px] uppercase tracking-[0.2em] font-extrabold">
                    {plan.detail}
                  </p>
                </div>

                <div className="mb-12 relative z-10">
                  <span className="text-5xl font-serif text-gold">
                    {plan.price}
                  </span>
                  <span className="text-mate/30 text-xs ml-3 font-bold uppercase tracking-widest">
                    / mes
                  </span>
                </div>

                <ul className="space-y-5 xl:space-y-6 mb-12 xl:mb-16 flex-grow relative z-10">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-4 text-sm text-mate/50 font-light"
                    >
                      <Check size={14} className="text-gold shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contacto"
                  className="kinetic-gradient text-white !text-[10px] text-center py-4 rounded-full font-black uppercase tracking-widest transition-all"
                >
                  Solicitar Alta
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6 text-center">
              <h2 className="text-4xl font-serif text-forest">
                Precios por Hora
              </h2>
              <p className="text-mate/60 font-light leading-relaxed">
                Reserve su hora de simulación y entrene con datos de alto
                rendimiento en TRACKMAN IO.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hourlyPrices.map((item) => (
                <div
                  key={item.name}
                  className="bg-white p-8 rounded-[2.5rem] flex items-center justify-between border border-forest/5 hover:shadow-xl transition-all"
                >
                  <div>
                    <h4 className="text-xl font-serif text-forest mb-1">
                      {item.name}
                    </h4>
                    <p className="text-mate/30 text-[10px] uppercase font-bold tracking-widest">
                      {item.detail}
                    </p>
                  </div>
                  <div className="text-3xl font-serif text-gold">
                    {item.price}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-gradient inline-flex items-center justify-center text-white px-14 py-5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-gold/20 hover:scale-105 active:scale-95 transition-all"
              >
                Reservar hora
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-24 xl:mt-40 p-10 xl:p-16 bg-forest text-white rounded-[3rem] xl:rounded-[4rem] flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-12 shadow-2xl relative overflow-hidden text-center md:text-left">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
          <div className="flex flex-col md:flex-row items-center gap-10 relative z-10 w-full lg:w-auto">
            <div className="w-24 h-24 bg-white/5 flex items-center justify-center rounded-[2rem] border border-white/10 shrink-0">
              <Info size={40} className="text-gold" />
            </div>
            <div>
              <h4 className="text-3xl font-serif mb-3">
                ¿Buscas algo a medida?
              </h4>
              <p className="text-white/50 text-lg font-light">
                Para grupos de{" "}
                <span className="text-gold font-bold">más de 4 jugadores</span>,
                contacte con nosotros para tarifas especiales.
              </p>
            </div>
          </div>
          <Link
            to="/contacto"
            className="btn-outline !border-white !text-white hover:!bg-white hover:!text-forest !px-16 relative z-10 shrink-0"
          >
            Consultar Grupos
          </Link>
        </div>
      </div>
    </div>
  );
}
