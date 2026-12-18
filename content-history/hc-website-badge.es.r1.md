---
{
  "articleId": "hc-website-badge",
  "locale": "es",
  "revision": 1,
  "title": "Añade el sello «Backed up with dosya.dev» a tu web",
  "summary": "Elige un sello claro, oscuro o automático en Integraciones, copia el HTML y pégalo en el pie de página de una web de WordPress, Squarespace, Wix, Webflow, Shopify o HTML.",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/integrations/badge.tsx, apps/web/src/lib/integrations.ts (badgeSnippet, BADGE_FILES, BADGE_SIZE), apps/web/src/components/layout/dashboard-sidebar.tsx y apps/web/src/i18n/messages/en.json. Los pasos de cada creador de webs se tomaron del texto de la página y no se repitieron dentro de cada creador.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "sello para la web",
    "sello backed up with dosya",
    "sello de copia de seguridad en el pie de página",
    "html del sello de dosya",
    "añadir sello al pie de página de wordpress",
    "sello de confianza de copia de seguridad",
    "insertar sello de dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "10250519dc2e244d5b8596434c2f7f9c52fbcb94b6256935271ea2e3d50f18bd"
}
---
El sello para tu web es una pequeña imagen con el texto «Backed up with dosya.dev» que puedes colocar en el pie de página de tu web. Indica a los visitantes que las copias de seguridad del sitio se guardan en dosya. Está pensado para webs cuyas copias de seguridad están realmente aquí, ya sea con el plugin de WordPress, rclone, S3 u otra herramienta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir Sello para tu web en Integraciones, elegir un estilo, copiar el código y el sello en el pie de página de una web." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La imagen se carga desde dosya.dev, así que un sello pegado se mantiene al día sin que tengas que cambiar nada. <a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Las copias de seguridad de tu web ya deberían ir a dosya. Si no es así, configúralo primero. Para WordPress, consulta [Conecta un sitio WordPress](/integrations/wordpress-connect).

Necesitas poder añadir un fragmento de HTML al pie de página. La mayoría de los creadores de webs tienen un bloque de código o de inserción para ello.

## Elegir un estilo

La página ofrece tres estilos. La vista previa muestra cómo queda el sello en una página clara y en una oscura.

- **Automático:** sigue el ajuste claro u oscuro de tu visitante. Úsalo si tu web tiene los dos modos.
- **Claro:** para pies de página claros.
- **Oscuro:** para pies de página oscuros.

El sello mide 213 por 32 píxeles y enlaza a dosya.dev. No le cambies el color ni lo redibujes.

## Pasos

1. En la aplicación web de dosya, abre **Integraciones** en la barra lateral y selecciona la tarjeta **Sello para tu web**.
2. En **Elige un estilo**, elige **Automático**, **Claro** u **Oscuro** y revisa las dos vistas previas.
3. En **Copia el código**, copia el fragmento de HTML completo.
4. En **Añádelo a tu web**, selecciona la pestaña de tu creador de webs: WordPress, Squarespace, Wix, Webflow, Shopify o **Cualquier web HTML**.
5. Sigue las tres breves instrucciones de esa pestaña para pegar el código en el pie de página, y guarda o publica.
6. Abre tu web publicada, busca el sello en el pie de página y haz clic en él para confirmar que abre dosya.dev.

## Notas por creador de webs

- **WordPress:** un tema de bloques usa la parte de plantilla Pie de página con un bloque HTML personalizado. Un tema clásico usa un widget HTML personalizado en una zona del pie de página.
- **Squarespace:** añade un bloque de código al pie de página y desactiva su opción Display Source después de pegar.
- **Wix:** después de pegar, arrastra el recuadro insertado al pie de página y ajústalo a 213 por 32.
- **Cualquier web HTML:** pega el código dentro del pie de página, justo antes de la etiqueta de cierre del footer, y sube o despliega el cambio.

Si el sello no aparece, comprueba que has pegado el fragmento completo, incluidas las etiquetas de apertura y cierre del enlace. Si tu web bloquea imágenes de otros dominios, permite las imágenes de dosya.dev.

## Resultado esperado

El sello está en el pie de página de tu web con el estilo que elegiste, y al hacer clic en él se abre dosya.dev en el navegador.

## Guías relacionadas

- [Conecta un sitio WordPress](/integrations/wordpress-connect)
- [Gestiona las copias de seguridad de WordPress](/integrations/wordpress-backups)
- [Copia archivos con rclone por WebDAV](/integrations/rclone)
- [Conecta un cliente compatible con S3](/integrations/s3-connect)
