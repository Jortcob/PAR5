import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Check, Info } from "lucide-react";
import Logo from "../components/Logo";
import SEO from "../components/SEO";

export default function Rates() {
  const memberships = [
    {
      name: "SOCIO PAR5",
      price: "49€",
      detail: "Socio Entrenamiento",
      features: [
        "2 Horas Trackman / mes",
        "Tarifa Socio en horas extra",
        "Descuento en Academia",
        "Parking privado gratuito",
        "Acceso a Torneos Sociales",
      ],
    },
    {
      name: "SOCIO PREMIUM",
      price: "139€",
      detail: "Socio de Alto Rendimiento",
      features: [
        "8 Horas Trackman / mes",
        "Tarifa Socio en horas extra",
        "Análisis biomecánico semestral",
        "Reserva prioritaria de simulador",
        "Taquilla privada incluida",
      ],
    },
    {
      name: "SOCIO FAMILIAR",
      price: "79€",
      detail: "Hasta 3 miembros",
      features: [
        "4 Horas Trackman / mes total",
        "Tarifa Socio para la familia",
        "Escuela Junior incluida",
        "Parking privado gratuito",
        "Eventos familiares exclusivos",
      ],
    },
  ];

  const greenFees = [
    { name: "1 Hora (Mañanas)", price: "25€", detail: "L-V hasta las 14:00" },
    { name: "1 Hora (Tardes)", price: "35€", detail: "L-V desde las 14:00" },
    {
      name: "Fin de Semana",
      price: "40€",
      detail: "Sábados, Domingos y Festivos",
    },
  ];

  const bonos = [
    { name: "Bono 5 Horas", price: "150€", detail: "30€ / hora" },
    { name: "Bono 10 Horas", price: "280€", detail: "28€ / hora" },
    { name: "Bono 20 Horas", price: "500€", detail: "25€ / hora" },
  ];

  return (
    <div className="pt-32 pb-24 xl:pb-40 px-6 bg-offwhite min-h-screen">
      <SEO
        title="Tarifas y Membresías | PAR5 Sevilla"
        description="Consulte nuestras tarifas de green fee indoor, bonos de entrenamiento y planes de membresía. Únase al club de golf más exclusivo de Sevilla."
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
            Seleccione el plan que mejor se adapte a sus objetivos. Desde
            sesiones esporádicas hasta membresías de alto rendimiento.
          </p>
        </div>

        {/* Sección de Membresía */}
        <div className="mb-24 xl:mb-40">
          <div className="flex items-center gap-6 mb-12">
            <div className="h-px flex-grow bg-forest/10"></div>
            <h2 className="text-sm uppercase tracking-[0.5em] font-black text-forest">
              Membresías de Club
            </h2>
            <div className="h-px flex-grow bg-forest/10"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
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
                  <Logo className="h-6 md:h-7 w-auto" variant="dark" />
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
          <p className="mt-12 text-center text-mate/40 text-[10px] uppercase tracking-widest font-bold">
            * CUOTA DE ALTA: 40€ (Exenta con pago semestral)
          </p>
        </div>

        {/* Green Fees & Bonos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-serif text-forest">
                Green Fee Indoor
              </h2>
              <p className="text-mate/60 font-light leading-relaxed">
                Reserve su hora de simulación y entrene con los mismos datos que
                los profesionales.
              </p>
            </div>

            <div className="space-y-6">
              {greenFees.map((item) => (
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-serif text-forest">
                Bonos Entrenamiento
              </h2>
              <p className="text-mate/60 font-light leading-relaxed">
                Ahorre en sus sesiones comprando packs de horas. Sin caducidad y
                totalmente transferibles.
              </p>
            </div>

            <div className="space-y-6">
              {bonos.map((item) => (
                <div
                  key={item.name}
                  className="bg-gold p-8 rounded-[2.5rem] flex items-center justify-between text-forest hover:bg-gold-hover transition-all shadow-lg"
                >
                  <div>
                    <h4 className="text-xl font-serif mb-1">{item.name}</h4>
                    <p className="text-forest/60 text-[10px] uppercase font-bold tracking-widest">
                      {item.detail}
                    </p>
                  </div>
                  <div className="text-3xl font-serif">{item.price}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA Final */}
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
