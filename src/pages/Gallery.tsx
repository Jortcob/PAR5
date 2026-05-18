import { motion } from "motion/react";
import SEO from "../components/SEO";

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop",
      title: "Simulador TRACKMAN IO",
    },
    {
      src: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2076&auto=format&fit=crop",
      title: "Zona de Práctica",
    },
    {
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
      title: "Eventos Corporativos",
    },
    {
      src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop",
      title: "Celebraciones Privadas",
    },
    {
      src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop",
      title: "Análisis de Datos",
    },
    {
      src: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2076&auto=format&fit=crop",
      title: "Ambiente Exclusivo",
    },
    {
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
      title: "Hotel Iberflat",
    },
    {
      src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop",
      title: "Bar Premium",
    },
  ];

  return (
    <div className="pt-32 pb-24 px-6 bg-offwhite min-h-screen">
      <SEO
        title="Galería | PAR5 Sevilla"
        description="Explore las instalaciones, simuladores TRACKMAN IO y espacios premium de PAR 5 Sevilla."
        canonical="/galeria"
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="section-title mb-6">Nuestra Galería</h1>
          <div className="w-12 h-1 bg-gold mx-auto mb-8 rounded-full"></div>
          <p className="text-mate/60 max-w-2xl mx-auto font-sans uppercase tracking-widest text-[10px] font-bold">
            Explore las instalaciones de PAR 5 Sevilla. Un espacio diseñado para
            la excelencia y el disfrute.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <span className="text-gold text-[10px] uppercase tracking-[0.2em] font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Instalaciones
                </span>
                <h3 className="text-white text-xl font-serif translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {image.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
