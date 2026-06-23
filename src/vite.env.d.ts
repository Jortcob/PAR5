/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOLF_MANAGER_URL: string;
  readonly VITE_EMAILJS_SERVICE_ID: string;
  readonly VITE_EMAILJS_TEMPLATE_ID: string;
  readonly VITE_EMAILJS_CONTACT_TEMPLATE_ID?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY: string;
  readonly VITE_WHATSAPP_COMMUNITY_URL?: string;
  readonly VITE_GA_MEASUREMENT_ID?: string;
  readonly VITE_INTERVIEW_YOUTUBE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
