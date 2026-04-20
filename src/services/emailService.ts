import emailjs from "@emailjs/browser";

/**
 * Servicio para gestionar el envío de correos electrónicos (Newsletter)
 * Utiliza EmailJS para enviar correos desde el cliente.
 */

export const sendNewsletterSubscription = async (email: string) => {
  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    const missing = [];
    if (!SERVICE_ID) missing.push("SERVICE_ID");
    if (!TEMPLATE_ID) missing.push("TEMPLATE_ID");
    if (!PUBLIC_KEY) missing.push("PUBLIC_KEY");

    console.error(
      `EmailJS no está configurado correctamente. Faltan: ${missing.join(", ")}`,
    );

    // En desarrollo, simulamos éxito para no bloquear al usuario
    if (import.meta.env.DEV) {
      console.log("Simulando envío de correo a:", email);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { status: 200, text: "OK (Simulado)" };
    }
    throw new Error(
      `Configuración de correo incompleta: Faltan ${missing.join(", ")}`,
    );
  }

  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        user_email: email,
        reply_to: "info@par5.es",
        subscribe_date: new Date().toLocaleString(),
        site_name: "PAR 5 Sevilla",
      },
      PUBLIC_KEY,
    );
    return response;
  } catch (error) {
    console.error("Error al enviar el correo:", error);
    throw error;
  }
};
