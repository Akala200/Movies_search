/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE: string
  // add more variables if you use them
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
