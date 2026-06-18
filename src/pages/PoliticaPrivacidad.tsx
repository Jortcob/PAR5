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
          través de formularios, newsletter, contacto, reservas, eventos y uso
          de la web.
        </p>

        <div className="space-y-12">
          <Section title="Responsable del tratamiento">
            <p>Responsable: PAR 5 GOLF INDOOR.</p>
            <p>NIF/CIF: B27542232.</p>
            <p>Domicilio: Calle Averroes, 1, 41900, Vega de Triana, Sevilla.</p>
            <p>Email de privacidad: info@par5golf.es.</p>
            <p>Teléfono: +34 604 901 667.</p>
            <p>
              No se ha designado Delegado de Protección de Datos por no resultar
              obligatorio según la actividad descrita en esta web. Para cualquier
              cuestión de privacidad puede escribir al email indicado.
            </p>
          </Section>

          <Section title="Datos que podemos tratar">
            <p>
              Podemos tratar datos identificativos y de contacto facilitados por
              usted: nombre, apellidos, correo electrónico, teléfono, dirección,
              asunto, mensaje, preferencias de contacto y cualquier información
              que incluya voluntariamente.
            </p>
            <p>
              También podemos tratar datos técnicos de navegación, como dirección
              IP, identificadores de cookies o información del dispositivo,
              únicamente en los términos indicados en la Política de Cookies.
            </p>
          </Section>

          <Section title="Finalidades y base jurídica">
            <p>
              Consultas y contacto: responder mensajes, solicitudes de
              información, incidencias o propuestas recibidas por formularios,
              email, teléfono o WhatsApp. Base jurídica: consentimiento al enviar
              la consulta y aplicación de medidas precontractuales cuando la
              solicitud se refiera a servicios de PAR5 Sevilla.
            </p>
            <p>
              Reservas, eventos y servicios: gestionar solicitudes de reserva,
              alta, presupuestos, eventos, academia, tarifas o servicios
              relacionados. Base jurídica: ejecución de la relación contractual o
              precontractual.
            </p>
            <p>
              Newsletter y comunicaciones comerciales: enviar novedades, ofertas,
              torneos y comunicaciones informativas si usted se suscribe o lo
              autoriza. Base jurídica: consentimiento, que puede retirar en
              cualquier momento.
            </p>
            <p>
              Cumplimiento legal y atención de derechos: conservar la información
              necesaria para cumplir obligaciones legales y atender solicitudes
              de protección de datos. Base jurídica: obligación legal.
            </p>
            <p>
              Analítica web: medir visitas y uso agregado de la web si acepta las
              cookies correspondientes. Base jurídica: consentimiento.
            </p>
            <p>
              Seguridad y mantenimiento de la web: prevenir abusos, errores o
              usos indebidos. Base jurídica: interés legítimo en mantener la web
              segura y operativa.
            </p>
          </Section>

          <Section title="Obligación de facilitar datos">
            <p>
              Los campos marcados como obligatorios son necesarios para tramitar
              su solicitud. Si no los facilita, es posible que no podamos
              responderle o gestionar el servicio solicitado. No debe enviar
              datos de categorías especiales salvo que sean imprescindibles para
              su consulta.
            </p>
          </Section>

          <Section title="Destinatarios y encargados">
            <p>
              No vendemos sus datos. Podrán acceder a ellos proveedores que
              prestan servicios necesarios para operar la web y atender las
              solicitudes: alojamiento, mantenimiento técnico, email, formularios,
              analítica, herramientas de comunicación, plataformas de reserva,
              asesoría o servicios administrativos.
            </p>
            <p>
              Actualmente la web utiliza EmailJS para el envío de formularios,
              Google Analytics si se aceptan cookies analíticas, Google Maps para
              mostrar ubicación y enlaces a servicios externos como WhatsApp,
              redes sociales o plataformas de reserva.
            </p>
            <p>
              Sus datos podrán comunicarse a Administraciones Públicas, juzgados
              o fuerzas y cuerpos de seguridad cuando exista obligación legal.
            </p>
          </Section>

          <Section title="Conservación">
            <p>
              Consultas y contacto: durante el tiempo necesario para atender la
              solicitud y, como criterio general, hasta 12 meses desde la última
              comunicación, salvo que sea necesario conservarlos por una relación
              contractual o reclamación.
            </p>
            <p>
              Reservas, servicios y facturación: durante la relación contractual
              y los plazos legales de conservación, prescripción y responsabilidad
              aplicables.
            </p>
            <p>
              Newsletter: hasta que retire su consentimiento o solicite la baja.
              Cookies: según los plazos indicados en la Política de Cookies.
            </p>
          </Section>

          <Section title="Derechos">
            <p>
              Usted puede solicitar acceso, rectificación, supresión, oposición,
              limitación del tratamiento, portabilidad y retirada del
              consentimiento escribiendo a info@par5golf.es e indicando el
              derecho que desea ejercer.
            </p>
            <p>
              Si considera que el tratamiento no se ajusta a la normativa, puede
              presentar una reclamación ante la Agencia Española de Protección de
              Datos en www.aepd.es.
            </p>
          </Section>

          <Section title="Transferencias internacionales">
            <p>
              Algunos proveedores tecnológicos pueden tratar datos fuera del
              Espacio Económico Europeo. En ese caso, se utilizarán garantías
              adecuadas conforme al RGPD, como cláusulas contractuales tipo u
              otros mecanismos válidos, o decisiones de adecuación cuando
              proceda.
            </p>
          </Section>

          <Section title="Menores de edad">
            <p>
              Los menores de 14 años no deben enviar datos personales a través de
              esta web sin autorización de sus representantes legales. Si PAR5
              Sevilla detecta que ha recibido datos de un menor sin autorización,
              adoptará medidas razonables para eliminarlos.
            </p>
          </Section>

          <Section title="Actualización de esta política">
            <p>
              Esta política puede actualizarse para reflejar cambios legales,
              técnicos o de servicios. Última actualización: junio de 2026.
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
