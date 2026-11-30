/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Formspree / custom endpoint that accepts a JSON POST. Optional. */
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/** ISO timestamp injected by Vite at build time (`define` in vite.config.ts`). */
declare const __BUILD_TIME__: string
