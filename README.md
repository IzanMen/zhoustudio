# Luk Zhou Studio — web

Portfolio en [Astro](https://astro.build), 100 % estático: no hay servidor. El formulario «Prefiero escribir un email» lo recibe un script de Google Apps Script que te reenvía el mensaje por email.

## Desarrollo

```sh
npm install
npm run dev
npm run build          # astro check + build estático en dist/
```

Se despliega en Vercel como sitio estático (framework: Astro). `vercel.json` da URLs sin `.html` y caché larga a los assets con hash.

## Estructura

```
src/
  assets/       imágenes y fuentes que optimiza Astro (logo, clientes, fotos, miniaturas, woff2)
    thumbs/     portadas de los vídeos de YouTube: <id>.jpg
    works/      fotos de cada servicio: works/<slug>/
  components/   layout/ (cabecera, pie) · home/ (secciones) · works/ (vídeos, galería, visor) · ui/
  data/         contenido editable: servicios (trabajos + FAQ), reseñas, FAQ general, proceso, cifras, clientes
  layouts/      BaseLayout (head, fuentes, cabecera, pie, grano)
  pages/        index, servicios/[servicio], 404
  scripts/      JS de cliente compartido (reveal al hacer scroll)
  styles/       global.css (paleta, tipografía y utilidades de cámara)
public/media/   vídeos y pósters servidos tal cual
apps-script/    código del formulario de contacto (Google Apps Script)
```

Para añadir contenido, normalmente basta con tocar `src/data/`:
- **Nuevo vídeo**: guarda su miniatura en `src/assets/thumbs/<id>.jpg` y añádelo al servicio en `src/data/services.ts`.
- **Nuevas fotos**: déjalas en `src/assets/works/<servicio>/` (se ordenan por nombre).
- **Reseñas y preguntas frecuentes**: `src/data/reviews.ts`, `src/data/faq.ts` y el campo `faq` de cada servicio.
- **Nuevo cliente**: logo en `src/assets/clients/` y entrada en `src/data/clients.ts`.

Los textos con *Lorem ipsum* (reseñas, biografía, parte de las FAQ, huecos «Próximamente») son provisionales.

## Formulario de contacto (Google Apps Script)

1. Con la cuenta de Google que debe recibir los mensajes, crea un proyecto en [script.google.com](https://script.google.com) y pega `apps-script/contact.gs`. Revisa `OWNER_EMAIL`.
2. **Implementar → Nueva implementación → Aplicación web**, con «Ejecutar como: yo» y «Quién tiene acceso: cualquier usuario». Autoriza el envío de emails.
3. Copia la URL que acaba en `/exec` en `contactEndpoint` (`src/data/site.ts`) y vuelve a desplegar la web.

Si cambias el script, publica una **nueva versión** de la misma implementación (Gestionar implementaciones → editar) para que la URL no cambie.
