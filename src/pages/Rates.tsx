import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Check, Info } from "lucide-react";
import SEO from "../components/SEO";
import { bookingUrl } from "../constants/links";

export default function Rates() {
  const membershipSignupUrl = "https://eu.golfmanager.com/par5/consumer/shop";
  const accessPlans = [
    {
      name: "No socios",
      detail: "Sin cuota mensual",
      monthlyPrice: "0€/mes",
      hourlyPrice: "45€/h",
      reservation: "Reserva con 3 días de antelación",
      features: [
        "Pago por uso",
        "Sin permanencia",
        "Acceso a simuladores profesionales",
      ],
      actionLabel: "Reservar hora",
      actionHref: bookingUrl,
    },
    {
      name: "Membresía PAR5",
      detail: "40€/mes",
      monthlyPrice: "40€/mes",
      hourlyPrice: "30€/h",
      reservation: "Reserva con 7 días de antelación",
      features: [
        "10% descuento en tienda y bar",
        "Estudio biomecánico",
        "Prioridad en eventos y competiciones",
      ],
      actionLabel: "Dar de alta",
      actionHref: membershipSignupUrl,
      featured: true,
    },
    {
      name: "Membresía PAR 5 PLUS",
      detail: "60€/mes",
      monthlyPrice: "60€/mes",
      hourlyPrice: "30€/h",
      reservation: "Reserva con 7 días de antelación",
      features: [
        "10% descuento en tienda y bar",
        "Estudio biomecánico",
        "Prioridad en eventos y competiciones",
        "2 horas de simulador al mes incluidas",
      ],
      actionLabel: "Dar de alta",
      actionHref: membershipSignupUrl,
    },
  ];

  return (
    <div className="pt-32 pb-24 xl:pb-40 px-6 bg-offwhite min-h-screen">
      <SEO
        title="Tarifas y Membresías | PAR5 Sevilla"
        description="Compare tarifas de no socios y membresías PAR5 con precios por hora, reserva anticipada y beneficios incluidos."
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

        <div className="mb-24 xl:mb-40">
          <div className="flex items-center gap-6 mb-12">
            <div className="h-px flex-grow bg-forest/10"></div>
            <h2 className="text-sm uppercase tracking-[0.5em] font-black text-forest text-center">
              Socios vs no socios
            </h2>
            <div className="h-px flex-grow bg-forest/10"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 text-left">
            {accessPlans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white p-8 xl:p-10 rounded-[2.5rem] xl:rounded-[3.5rem] border transition-all flex flex-col relative overflow-hidden group ${
                  plan.featured
                    ? "border-gold/50 shadow-2xl shadow-gold/10 lg:-translate-y-4"
                    : "border-forest/5 shadow-sm hover:shadow-xl"
                }`}
              >
                <div className="absolute top-0 right-0 w-36 h-36 bg-gold/5 rounded-full -mr-20 -mt-20 transition-transform group-hover:scale-150 duration-700"></div>
                {plan.featured && (
                  <span className="absolute top-8 right-8 rounded-full bg-gold/10 px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-gold">
                    Más elegido
                  </span>
                )}

                <div className="mb-8 relative z-10 pr-24">
                  <h3 className="text-2xl xl:text-3xl font-serif text-forest mb-3">
                    {plan.name}
                  </h3>
                  <p className="text-mate/40 text-[10px] uppercase tracking-[0.2em] font-extrabold">
                    {plan.detail}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                  <div className="rounded-[1.5rem] bg-offwhite p-5">
                    <p className="mb-2 text-[9px] font-black uppercase tracking-[0.2em] text-mate/30">
                      Simulador
                    </p>
                    <p className="font-serif text-3xl text-gold">
                      {plan.hourlyPrice}
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] bg-offwhite p-5">
                    <p className="mb-2 text-[9px] font-black uppercase tracking-[0.2em] text-mate/30">
                      Cuota
                    </p>
                    <p className="font-serif text-2xl text-forest">
                      {plan.monthlyPrice}
                    </p>
                  </div>
                </div>

                <div className="mb-8 flex items-start gap-3 rounded-[1.5rem] border border-forest/5 bg-white px-5 py-4 text-sm font-light text-mate/60 relative z-10">
                  <Info size={16} className="mt-0.5 shrink-0 text-gold" />
                  <p>{plan.reservation}</p>
                </div>

                <ul className="space-y-5 mb-10 flex-grow relative z-10">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-4 text-sm text-mate/55 font-light leading-relaxed"
                    >
                      <Check size={14} className="mt-1 text-gold shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.actionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kinetic-gradient text-white !text-[10px] text-center py-4 rounded-full font-black uppercase tracking-widest transition-all relative z-10"
                >
                  {plan.actionLabel}
                </a>
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm font-light leading-relaxed text-mate/50 max-w-3xl mx-auto">
            Todas las modalidades permiten reservar simulador TRACKMAN IO. Las
            membresías añaden tarifa reducida, más antelación para reservar y
            ventajas de club.
          </p>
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
