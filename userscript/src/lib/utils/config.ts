// Set VITE_API_BASE_URL in userscript/.env.local (gitignored) to point a dev
// build at a locally running API, e.g. VITE_API_BASE_URL=http://localhost:3000
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://learnablemeta.com';
