/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOLF_MANAGER_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
