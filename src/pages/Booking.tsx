import { motion } from "motion/react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import Logo from "../components/Logo";
import SEO from "../components/SEO";

export default function Booking() {
  const golfManagerUrl =
    import.meta.env.VITE_GOLF_MANAGER_URL ||
    "https://par5.golfmanager.com/bookings";

  return (
    <div className="pt-32 pb-24 px-6 bg-offwhite min-h-screen">
      <SEO
        title="Reservas Online | PAR5 Sevilla"
        description="Reserve su simulador de golf indoor en PAR 5 Sevilla a través de nuestro portal oficial de GolfManager."
        canonical="/reserva"
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-extrabold mb-4 block">
              Reserva en Tiempo Real
            </span>
            <h1 className="section-title mb-6">Portal de Reservas PAR 5</h1>
            <p className="text-mate/60 text-sm max-w-2xl mx-auto leading-relaxed font-light">
              Gestione su reserva de forma segura a través de nuestro portal
              oficial de{" "}
              <span className="text-forest font-bold">GolfManager</span>.
            </p>
          </motion.div>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl border border-forest/5 overflow-hidden relative">
          <div className="p-12 md:p-24 text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-serif text-forest tracking-tight">
                Reserve su simulador
              </h2>
              <p className="text-mate/40 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                Haga clic en el botón inferior para abrir nuestra plataforma
                oficial de reservas. Podrá elegir fecha, hora y simulador en
                tiempo real de forma segura.
              </p>
            </div>

            <div className="flex flex-col items-center gap-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={golfManagerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-gradient text-white px-16 py-8 rounded-full text-xs font-extrabold uppercase tracking-[0.3em] transition-all shadow-2xl shadow-gold/30 flex items-center gap-4"
              >
                Ir a la plataforma de reservas <ExternalLink size={18} />
              </motion.a>
              <div className="flex items-center gap-3 text-[10px] text-mate/30 uppercase tracking-[0.2em] font-bold">
                <div className="w-8 h-px bg-forest/10"></div>
                Se abrirá en una nueva pestaña
                <div className="w-8 h-px bg-forest/10"></div>
              </div>
            </div>

            <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center space-y-2">
                <div className="text-gold text-lg font-serif">01</div>
                <div className="text-[9px] uppercase tracking-widest font-black text-white/70">
                  Elija su hora
                </div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-gold text-lg font-serif">02</div>
                <div className="text-[9px] uppercase tracking-widest font-black text-white/70">
                  Confirma datos
                </div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-gold text-lg font-serif">03</div>
                <div className="text-[9px] uppercase tracking-widest font-black text-white/70">
                  Pago seguro
                </div>
              </div>
            </div>
          </div>

          {/* Barra de confianza */}
          <div className="p-8 bg-forest text-white flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gold border border-white/10">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-1">
                  Reserva 100% Segura
                </h4>
                <p className="text-[10px] text-white/40">
                  Encriptación de grado bancario gestionada por GolfManager.
                </p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-[10px] text-white/40 mb-2 uppercase tracking-widest">
                ¿Necesita ayuda?
              </p>
              <p className="text-sm font-serif text-gold">
                Soporte directo: +34 600 000 000
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
