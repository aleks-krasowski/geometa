/// <reference types="svelte" />
/// <reference types="vite/client" />
/// <reference types="vite-plugin-monkey/client" />
//// <reference types="vite-plugin-monkey/global" />

interface ImportMetaEnv {
  // overrides the LearnableMeta API origin for local development, e.g. http://localhost:3000
  readonly VITE_API_BASE_URL?: string;
}
