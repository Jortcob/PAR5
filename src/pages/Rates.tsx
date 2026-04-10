import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Check, Info } from "lucide-react";
import Logo from "../components/Logo";

export default function Rates() {
  const memberships = [
    {
      name: "PAR 5",
      price: "49€",
      detail: "Socio Estándar",
      features: [
        "2 Horas Trackman / mes",
        "Precio Socio en servicios",
        "Reserva de hora fija",
        "Parking privado",
      ],
    },
    {
      name: "PAR 5 +",
      price: "139€",
      detail: "Socio Premium",
      features: [
        "8 Horas Trackman / mes",
        "Precio Socio en servicios",
        "Reserva de hora fija",
        "Parking privado",
      ],
    },
    {
      name: "PAR 5 Familiar",
      price: "79€",
      detail: "Socio Familiar",
      features: [
        "2 Horas Trackman / mes",
        "Precio Socio en servicios",
        "Reserva de hora fija",
        "Parking privado",
      ],
    },
  ];

  const academy = [
    { name: "Clase (30 min)", member: "30€", nonMember: "35€" },
    { name: "Clase (55 min)", member: "55€", nonMember: "65€" },
    { name: "Bono 10 (30 min)", member: "280€", nonMember: "320€" },
    { name: "Bono 10 (55 min)", member: "500€", nonMember: "600€" },
  ];

  const headCoach = [
    { name: "Clase (55 min)", member: "65€", nonMember: "100€" },
    { name: "Bono 10 (55 min)", member: "600€", nonMember: "750€" },
  ];

  return (
    <div className="pt-32 pb-40 px-6 bg-offwhite min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="section-title mb-6">Membresía & Academia</h1>
          <p className="text-mate/60 max-w-2xl mx-auto font-light text-lg">
            Únete a la comunidad PAR 5 y accede a beneficios exclusivos,
            tecnología de vanguardia y formación de élite.
          </p>
        </div>

        {/* Sección de Membresía */}
        <div className="mb-40">
          <div className="flex items-center gap-6 mb-12">
            <div className="h-px flex-grow bg-forest/10"></div>
            <h2 className="text-sm uppercase tracking-[0.5em] font-black text-gold">
              Membership
            </h2>
            <div className="h-px flex-grow bg-forest/10"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {memberships.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-12 rounded-[3rem] border border-forest/5 shadow-sm hover:shadow-2xl transition-all flex flex-col relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                <div className="mb-10 relative z-10">
                  <h3 className="text-3xl font-serif text-forest mb-2 flex items-center gap-2">
                    {plan.name.includes("PAR 5") ? (
                      <>
                        <Logo className="h-7" variant="dark" />
                        {plan.name.replace("PAR 5", "").trim() && (
                          <span className="ml-1">
                            {plan.name.replace("PAR 5", "").trim()}
                          </span>
                        )}
                      </>
                    ) : (
                      plan.name
                    )}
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

                <ul className="space-y-6 mb-16 flex-grow relative z-10">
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
                  to="/reserva"
                  className="btn-primary w-full !text-[9px] text-center relative z-10 border-2 border-white/20 hover:border-gold transition-all"
                >
                  Solicitar Alta
                </Link>
              </motion.div>
            ))}
          </div>
          <p className="mt-12 text-center text-mate/40 text-[10px] uppercase tracking-widest font-bold">
            * FEE DE ENTRADA: 40€ (Ahorro del FEE con pago semestral)
          </p>
        </div>

        {/* Sección de Academia */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-serif text-forest">
                Academia de Golf
              </h2>
              <p className="text-mate/60 font-light leading-relaxed">
                Aprende en un entorno controlado con todos los datos de tu juego
                a tu alcance. Sesiones personalizadas con tecnología Trackman 4.
              </p>
            </div>

            <div className="bg-white rounded-[3rem] overflow-hidden border border-forest/5 shadow-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-forest text-white">
                    <th className="p-8 text-[10px] uppercase tracking-widest font-black">
                      Servicio
                    </th>
                    <th className="p-8 text-[10px] uppercase tracking-widest font-black text-center">
                      Socio
                    </th>
                    <th className="p-8 text-[10px] uppercase tracking-widest font-black text-center">
                      No Socio
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest/5">
                  {academy.map((item) => (
                    <tr
                      key={item.name}
                      className="hover:bg-offwhite transition-colors"
                    >
                      <td className="p-8 text-forest font-serif text-lg">
                        {item.name}
                      </td>
                      <td className="p-8 text-gold font-bold text-center">
                        {item.member}
                      </td>
                      <td className="p-8 text-mate/40 font-medium text-center">
                        {item.nonMember}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-serif text-forest">Head Coach</h2>
              <p className="text-mate/60 font-light leading-relaxed">
                Instrucción de alto nivel para jugadores que buscan la máxima
                precisión y un análisis técnico profundo de su swing.
              </p>
            </div>

            <div className="bg-white rounded-[3rem] overflow-hidden border border-forest/5 shadow-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gold text-white">
                    <th className="p-8 text-[10px] uppercase tracking-widest font-black">
                      Servicio
                    </th>
                    <th className="p-8 text-[10px] uppercase tracking-widest font-black text-center">
                      Socio
                    </th>
                    <th className="p-8 text-[10px] uppercase tracking-widest font-black text-center">
                      No Socio
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest/5">
                  {headCoach.map((item) => (
                    <tr
                      key={item.name}
                      className="hover:bg-offwhite transition-colors"
                    >
                      <td className="p-8 text-forest font-serif text-lg">
                        {item.name}
                      </td>
                      <td className="p-8 text-gold font-bold text-center">
                        {item.member}
                      </td>
                      <td className="p-8 text-mate/40 font-medium text-center">
                        {item.nonMember}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-10 bg-gold/5 rounded-[2.5rem] border border-gold/10">
              <p className="text-mate/60 text-sm italic font-light">
                Para formalizar la inscripción como socio o reservar clases de
                academia, es necesario acudir presencialmente a nuestras
                instalaciones en PAR 5 Sevilla.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Información de Huéspedes */}
        <div className="mt-40 p-16 bg-forest text-white rounded-[4rem] flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
          <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
            <div className="w-24 h-24 bg-white/5 flex items-center justify-center rounded-[2rem] border border-white/10">
              <Info size={40} className="text-gold" />
            </div>
            <div className="text-center md:text-left">
              <h4 className="text-3xl font-serif mb-3">¿Vienes en grupo?</h4>
              <p className="text-white/50 text-lg font-light">
                Consulta nuestras tarifas especiales para{" "}
                <span className="text-gold font-bold">
                  colectivos y empresas
                </span>
                .
              </p>
            </div>
          </div>
          <button className="btn-outline !border-white !text-white hover:!bg-white hover:!text-forest !px-16 relative z-10">
            Más información
          </button>
        </div>
      </div>
    </div>
  );
}
