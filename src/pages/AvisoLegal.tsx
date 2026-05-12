import type { ReactNode } from "react";
import SEO from "../components/SEO";

export default function AvisoLegal() {
  return (
    <LegalShell
      eyebrow="Información legal"
      title="Aviso Legal"
      description="Condiciones generales de acceso y uso del sitio web de PAR5 Sevilla."
    >
      <Section title="Titular del sitio web">
        <p>
          Titular: <strong>[Completar razón social o nombre fiscal]</strong>
        </p>
        <p>NIF/CIF: [Completar]</p>
        <p>
          Domicilio: Calle Averroes, 1, 41900, Vega de Triana, Sevilla.
        </p>
        <p>Email: info@par5golf.es</p>
        <p>Teléfono: [Completar teléfono definitivo]</p>
        <p>Datos registrales: [Completar si procede]</p>
      </Section>

      <Section title="Objeto">
        <p>
          Este sitio web ofrece información sobre los servicios de PAR5 Sevilla:
          academia de golf, tecnología indoor, reservas, tarifas, eventos,
          comunidad, bar y tienda.
        </p>
      </Section>

      <Section title="Condiciones de uso">
        <p>
          La persona usuaria se compromete a utilizar la web de forma lícita,
          respetuosa y conforme a la normativa aplicable. Queda prohibido el uso
          de la web para fines ilícitos, lesivos o que puedan impedir su correcto
          funcionamiento.
        </p>
      </Section>

      <Section title="Propiedad intelectual e industrial">
        <p>
          Los textos, imágenes, diseños, logotipos, marcas, estructura visual y
          contenidos de esta web pertenecen a su titular o se usan con licencia.
          No se permite su reproducción, distribución o transformación sin
          autorización previa.
        </p>
      </Section>

      <Section title="Enlaces externos">
        <p>
          La web puede incluir enlaces a plataformas externas como Google Maps,
          WhatsApp, redes sociales o sistemas de reserva. PAR5 Sevilla no se
          responsabiliza de los contenidos, condiciones o políticas de privacidad
          de dichos terceros.
        </p>
      </Section>

      <Section title="Responsabilidad">
        <p>
          PAR5 Sevilla procura que la información publicada sea correcta y esté
          actualizada, pero no garantiza la ausencia de errores puntuales. Los
          precios, horarios, servicios y disponibilidad podrán modificarse antes
          de la apertura o durante la actividad ordinaria del centro.
        </p>
      </Section>

      <Section title="Legislación aplicable">
        <p>
          Este aviso legal se rige por la legislación española. Cualquier
          controversia se someterá a los juzgados y tribunales competentes según
          la normativa aplicable.
        </p>
      </Section>
    </LegalShell>
  );
}

function LegalShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-offwhite px-6 pb-24 pt-32 md:pt-40">
      <SEO title={`${title} | PAR5 Sevilla`} description={description} />
      <div className="mx-auto max-w-4xl">
        <span className="mb-6 block text-[10px] font-black uppercase tracking-[0.4em] text-gold">
          {eyebrow}
        </span>
        <h1 className="mb-8 font-serif text-5xl leading-tight text-forest md:text-7xl">
          {title}
        </h1>
        <p className="mb-16 max-w-2xl text-lg font-light leading-relaxed text-mate/60">
          {description}
        </p>
        <div className="space-y-12">{children}</div>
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
