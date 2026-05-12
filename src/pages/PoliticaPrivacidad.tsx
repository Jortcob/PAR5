import type { ReactNode } from "react";
import SEO from "../components/SEO";

export default function PoliticaPrivacidad() {
  return (
    <div className="bg-offwhite px-6 pb-24 pt-32 md:pt-40">
      <SEO
        title="Política de Privacidad | PAR5 Sevilla"
        description="Información sobre el tratamiento de datos personales en PAR5 Sevilla."
      />
      <div className="mx-auto max-w-4xl">
        <span className="mb-6 block text-[10px] font-black uppercase tracking-[0.4em] text-gold">
          Protección de datos
        </span>
        <h1 className="mb-8 font-serif text-5xl leading-tight text-forest md:text-7xl">
          Política de Privacidad
        </h1>
        <p className="mb-16 max-w-2xl text-lg font-light leading-relaxed text-mate/60">
          Esta política explica cómo tratamos los datos personales recibidos a
          través de formularios, newsletter, contacto y solicitudes comerciales.
        </p>

        <div className="space-y-12">
          <Section title="Responsable del tratamiento">
            <p>Responsable: [Completar razón social o nombre fiscal]</p>
            <p>NIF/CIF: [Completar]</p>
            <p>Domicilio: Calle Averroes, 1, 41900, Vega de Triana, Sevilla.</p>
            <p>Email de privacidad: info@par5golf.es</p>
          </Section>

          <Section title="Datos que podemos tratar">
            <p>
              Podemos tratar los datos que usted facilite mediante formularios:
              nombre, correo electrónico, teléfono, mensaje, preferencias de
              contacto y cualquier información que incluya voluntariamente.
            </p>
          </Section>

          <Section title="Finalidades">
            <p>Responder consultas enviadas a través de la web.</p>
            <p>Gestionar solicitudes de información, reservas o eventos.</p>
            <p>Enviar comunicaciones informativas si usted se suscribe.</p>
            <p>Mejorar la web mediante analítica agregada, si acepta cookies.</p>
          </Section>

          <Section title="Base jurídica">
            <p>
              La base principal es el consentimiento de la persona usuaria al
              enviar formularios o aceptar comunicaciones. También puede existir
              interés legítimo para responder solicitudes recibidas y conservar
              comunicaciones necesarias para la relación precontractual.
            </p>
          </Section>

          <Section title="Destinatarios y proveedores">
            <p>
              No vendemos sus datos. Podrán acceder a ellos proveedores
              necesarios para prestar el servicio, como alojamiento web,
              herramientas de envío de correo, analítica o plataforma de
              reservas. Actualmente la web utiliza EmailJS para el envío de
              formularios.
            </p>
          </Section>

          <Section title="Conservación">
            <p>
              Conservaremos los datos durante el tiempo necesario para atender
              su solicitud y, en su caso, mientras exista relación comercial o
              consentimiento para comunicaciones. Usted puede solicitar la baja
              en cualquier momento.
            </p>
          </Section>

          <Section title="Derechos">
            <p>
              Usted puede solicitar acceso, rectificación, supresión, oposición,
              limitación del tratamiento y portabilidad escribiendo a
              info@par5golf.es. También puede presentar una reclamación ante la
              Agencia Española de Protección de Datos.
            </p>
          </Section>

          <Section title="Transferencias internacionales">
            <p>
              Algunos proveedores tecnológicos pueden tratar datos fuera del
              Espacio Económico Europeo. En ese caso, se utilizarán garantías
              adecuadas conforme al RGPD, como cláusulas contractuales tipo u
              otros mecanismos válidos.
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
