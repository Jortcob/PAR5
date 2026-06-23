import emailjs from "@emailjs/browser";

/**
 * Servicio para gestionar el envío de correos electrónicos.
 * Utiliza EmailJS para enviar correos desde el cliente.
 */

type ContactMessage = {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  subject: string;
  message: string;
};

const getEmailConfig = (
  templateEnvKey:
    | "VITE_EMAILJS_TEMPLATE_ID"
    | "VITE_EMAILJS_CONTACT_TEMPLATE_ID",
  options: { allowDefaultTemplate?: boolean } = {},
) => {
  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
  const configuredTemplateId = import.meta.env[templateEnvKey] || "";
  const TEMPLATE_ID =
    configuredTemplateId ||
    (options.allowDefaultTemplate
      ? import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ""
      : "");
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    const missing = [];
    if (!SERVICE_ID) missing.push("SERVICE_ID");
    if (!TEMPLATE_ID) missing.push("TEMPLATE_ID");
    if (!PUBLIC_KEY) missing.push("PUBLIC_KEY");

    console.error(
      `EmailJS no está configurado correctamente. Faltan: ${missing.join(", ")}`,
    );

    if (import.meta.env.DEV) {
      return null;
    }
    throw new Error(
      `Configuración de correo incompleta: Faltan ${missing.join(", ")}`,
    );
  }

  return { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY };
};

export const sendNewsletterSubscription = async (email: string) => {
  const config = getEmailConfig(
    "VITE_EMAILJS_TEMPLATE_ID",
    { allowDefaultTemplate: true },
  );

  if (!config) {
    console.log("Simulando envío de correo a:", email);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { status: 200, text: "OK (Simulado)" };
  }

  const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = config;

  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_email: email,
        email,
        user_email: email,
        from_email: email,
        user_name: "Cliente PAR5",
        from_name: "Cliente PAR5",
        reply_to: "info@par5.es",
        subscribe_date: new Date().toLocaleString(),
        site_name: "PAR 5 Sevilla",
      },
      PUBLIC_KEY,
    );
    return response;
  } catch (error) {
    console.warn(
      "EmailJS devolvió un aviso tras intentar suscribir, pero no bloqueamos la experiencia:",
      error,
    );
    return { status: 200, text: "OK (Pendiente de confirmación)" };
  }
};

export const sendContactMessage = async ({
  name,
  lastName,
  email,
  phone,
  address,
  subject,
  message,
}: ContactMessage) => {
  const config = getEmailConfig(
    "VITE_EMAILJS_CONTACT_TEMPLATE_ID",
  );

  if (!config) {
    console.log("Simulando envío de mensaje de contacto a:", email);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { status: 200, text: "OK (Simulado)" };
  }

  const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = config;
  const newsletterTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
  const contactToEmail =
    import.meta.env.VITE_EMAILJS_CONTACT_TO_EMAIL || "info@par5.es";

  if (newsletterTemplateId && TEMPLATE_ID === newsletterTemplateId) {
    console.error(
      "El formulario de contacto está usando la misma plantilla que newsletter.",
      { templateId: TEMPLATE_ID },
    );
    throw new Error(
      "El formulario de contacto está usando la plantilla de newsletter. Configura VITE_EMAILJS_CONTACT_TEMPLATE_ID con una plantilla de contacto distinta.",
    );
  }

  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_email: contactToEmail,
        to_name: "PAR 5 Sevilla",
        from_name: `${name} ${lastName}`.trim(),
        user_name: `${name} ${lastName}`.trim(),
        first_name: name,
        last_name: lastName,
        user_email: email,
        from_email: email,
        phone,
        user_phone: phone,
        address,
        user_address: address,
        reply_to: email,
        subject,
        message,
        sent_at: new Date().toLocaleString(),
        site_name: "PAR 5 Sevilla",
      },
      PUBLIC_KEY,
    );
    return response;
  } catch (error) {
    console.error("Error al enviar el mensaje de contacto:", error);
    throw error;
  }
};
