import type { ReactNode } from "react";
import SEO from "../components/SEO";

export default function PoliticaCookies() {
  return (
    <div className="bg-offwhite px-6 pb-24 pt-32 md:pt-40">
      <SEO
        title="Política de Cookies | PAR5 Sevilla"
        description="Información sobre el uso de cookies técnicas y analíticas en PAR5 Sevilla."
      />
      <div className="mx-auto max-w-4xl">
        <span className="mb-6 block text-[10px] font-black uppercase tracking-[0.4em] text-gold">
          Cookies
        </span>
        <h1 className="mb-8 font-serif text-5xl leading-tight text-forest md:text-7xl">
          Política de Cookies
        </h1>
        <p className="mb-16 max-w-2xl text-lg font-light leading-relaxed text-mate/60">
          Esta política explica qué son las cookies, qué tipos puede utilizar
          esta web y cómo puede aceptar, rechazar o modificar su consentimiento.
        </p>

        <div className="space-y-12">
          <Section title="Qué son las cookies">
            <p>
              Las cookies son pequeños archivos que se almacenan en el navegador
              de la persona usuaria. Sirven para recordar información técnica,
              medir el uso de la web o mejorar la experiencia de navegación.
            </p>
          </Section>

          <Section title="Cookies técnicas necesarias">
            <p>
              Son necesarias para que la web funcione correctamente. Por ejemplo,
              recordar si usted ya aceptó o rechazó las cookies. Estas cookies
              no requieren consentimiento previo.
            </p>
          </Section>

          <Section title="Cookies analíticas">
            <p>
              Solo se activan si usted las acepta. Nos permiten conocer visitas,
              páginas consultadas y comportamiento agregado para mejorar la web.
              La web está preparada para usar Google Analytics con IP
              anonimizada.
            </p>
          </Section>

          <Section title="Cookies de terceros">
            <p>
              Algunos servicios externos, como Google Maps, redes sociales,
              WhatsApp o plataformas de reserva, pueden usar sus propias cookies
              cuando usted interactúa con ellos o accede a sus páginas. Sus
              políticas son independientes de PAR5 Sevilla.
            </p>
          </Section>

          <Section title="Cookies utilizadas">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="text-forest">
                  <tr className="border-b border-forest/10">
                    <th className="py-3 pr-4">Cookie</th>
                    <th className="py-3 pr-4">Proveedor</th>
                    <th className="py-3 pr-4">Finalidad</th>
                    <th className="py-3 pr-4">Duración</th>
                  </tr>
                </thead>
                <tbody className="text-mate/60">
                  <tr className="border-b border-forest/10">
                    <td className="py-3 pr-4">par5_cookie_consent</td>
                    <td className="py-3 pr-4">PAR5 Sevilla</td>
                    <td className="py-3 pr-4">
                      Guardar su decisión sobre cookies.
                    </td>
                    <td className="py-3 pr-4">Persistente</td>
                  </tr>
                  <tr className="border-b border-forest/10">
                    <td className="py-3 pr-4">_ga, _ga_*</td>
                    <td className="py-3 pr-4">Google Analytics</td>
                    <td className="py-3 pr-4">
                      Medición estadística agregada, si usted acepta cookies.
                    </td>
                    <td className="py-3 pr-4">Hasta 2 años</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Cómo cambiar su decisión">
            <p>
              Puede borrar las cookies desde la configuración de su navegador
              para que vuelva a aparecer el aviso de consentimiento. También
              puede bloquear cookies de terceros desde el propio navegador.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-forest/10 pt-8">
      <h2 className="mb-5 font-serif text-3xl text-forest">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-mate/60 md:text-base">
        {children}
      </div>
    </section>
  );
}
