# Dr. Jair Clavijo - React + Vite

Proyecto convertido desde TanStack Start/Lovable a React + Vite SPA.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Cambios principales

- Se eliminó TanStack Start/SSR para evitar errores de build y despliegue.
- Se agregó `index.html`, `src/main.tsx` y `src/App.tsx`.
- Se simplificó `vite.config.ts` usando `@vitejs/plugin-react`, `@tailwindcss/vite` y alias `@`.
- Se movieron meta tags SEO, Open Graph y schema Dentist a `index.html`.
- Se corrigió `src/styles.css`, que tenía una llave extra y generaba error de Tailwind.
- Se agregó `public/sitemap.xml` estático.

## Pendientes antes de producción

- Cambiar el número de WhatsApp placeholder `51981287186` en:
  - `src/components/site/Contact.tsx`
  - `src/components/site/FloatingWhatsapp.tsx`
- Cambiar dirección placeholder si ya tiene ubicación exacta.
