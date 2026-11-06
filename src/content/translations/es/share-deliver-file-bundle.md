---
{
  "articleId": "hc-share-deliver-file-bundle",
  "locale": "es",
  "revision": 1,
  "title": "Entrega varios archivos con un enlace",
  "summary": "Crea un enlace para 1–100 archivos del mismo espacio de trabajo, aplica controles de acceso y descarga y verifica el conjunto público antes de entregarlo.",
  "category": "sharing",
  "articleSlug": "share-deliver-file-bundle",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código vigente revisado localmente el 2026-10-14; no se verificó despliegue en producción. Código: apps/api/src/lib/share/access.ts, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts y src/components/share/ShareShell.astro. Corrección concreta el 2026-10-23 con apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts y src/components/share/ShareShell.astro: campos actuales de creación de conjuntos y ZIP. Se matizó la política para no prometer controles de descarga ignorados ni derivados de imagen universales. Fecha de revisión completa y capturas conservan ámbito original. No se compartió en producción.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "entregar conjunto de archivos compartidos",
    "ciclo de entrega de enlace compartido",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e2f01842054776112b86ca0d688d52f1e6e230a1f9812b9760912fe59f63fc"
}
---
Un conjunto reúne archivos en una misma URL. Deben estar activos, visibles, en tu ámbito y en un mismo espacio de trabajo. Admite hasta 100 archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" alt="Cuatro pasos: seleccionar archivos del mismo espacio de trabajo, elegir enlace o correo, revisar envíos parciales y probar cada elemento Bundle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea un enlace para la selección de archivos revisada, comprueba fallos de entrega antes de reintentar y verifica el conjunto Bundle y descargas disponibles. <a class="workflow-map-full" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, selecciona de 1 a 100 archivos activos del mismo espacio de trabajo. Necesitas `create_share_links`; todos deben ser visibles y estar en tu ámbito de carpetas.
2. Pulsa **Compartir** y confirma **un enlace para todos**. Rechaza ID duplicados, archivos ausentes, de otro espacio de trabajo u ocultos.
3. Elige **Por correo** para entrega o **Mediante enlace** para una URL que da acceso a quien la posea. Por correo admite hasta 50 direcciones deduplicadas; deja activada **Solo estas personas pueden abrirlo.** si reenviar no debe dar acceso.
4. Fija **Caduca en** y contraseña de al menos 8 caracteres si hace falta. El punto de conexión guarda caducidad, contraseña, destinatarios, título y mensaje. Solo lectura, quitar metadatos y límite de descargas del diálogo web no se aplican al crear el conjunto.
5. Crea o envía. Un resultado parcial nombra direcciones a las que no se pudo enviar. Si fallan todos, **Could not send email** aparece tras crear: revisa **Compartido** antes de reintentar para evitar otro enlace activo. Añade solo lectura o límite después en móvil.
6. Abre la URL en privado y comprueba cantidad y nombres. Con varios visibles aparece la cuadrícula **Bundle**: abre cada elemento. Si se permite descargar, **Download all** pide un archivo comprimido ZIP de los archivos visibles, sujeto a 10.000 entradas, 5 GiB y controles de acceso y descarga.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmación de creación de enlace con URL nueva y botón de copiar." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Copia la única URL creada y prueba esa dirección exacta antes de enviarla por el canal elegido. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una URL activa abre el conjunto revisado con caducidad, contraseña y destinatarios aplicados. Editar después en el móvil conserva esa URL.

**Cambiar o borrar un archivo de origen cambia lo que sirve: no es un archivo comprimido independiente.**
**Crear otro conjunto no revoca enlaces anteriores de esos archivos.**

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Audita una entrega](/sharing/audit-delivery)
