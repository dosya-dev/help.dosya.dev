---
{
  "articleId": "hc-lightroom-review-gallery-status",
  "locale": "es",
  "revision": 1,
  "title": "Revisa el estado de una galería de Lightroom en dosya",
  "summary": "Consulta las fotos, los clientes, las selecciones y el estado del enlace de la galería en el espacio de trabajo activo. Abre el enlace para comprobar la colección publicada.",
  "category": "integrations",
  "articleSlug": "lightroom-review-gallery-status",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/galleries/index.ts, apps/api/src/lib/galleries/store.ts, apps/api/src/lib/galleries/limits.ts y apps/api/src/lib/galleries/access.ts. No se solicitaron datos de galerías en producción.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "revisar estado de galería de Lightroom",
    "Ciclo de vida de galerías de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d16d27b08133cfb73b042ff76a4ddfd7e54b3e5f84d039436064527cb9669ddd"
}
---
La tabla **Galerías** de **Integraciones → Lightroom Classic** muestra solo el espacio de trabajo activo de dosya. Es una vista de estado de solo lectura; la publicación y los cambios de galería se hacen en Lightroom Classic.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" alt="Cuatro pasos para elegir el espacio de trabajo activo, comprobar el recuento de fotos de la galería, interpretar el estado del enlace y probar la galería sin sesión iniciada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos para elegir el espacio de trabajo activo, comprobar el recuento de fotos de la galería, interpretar el estado del enlace y probar la galería sin sesión iniciada. <a class="workflow-map-full" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Cambia dosya al espacio de trabajo que recibió la colección publicada y abre **Integraciones → Lightroom Classic**.
2. Localiza el título de la galería y el recuento de fotos que hay debajo. El servidor admite hasta 10.000 elementos registrados por galería.
3. Revisa la columna **Clientes**. Si los favoritos están activos, muestra los totales de clientes con nombre y selecciones. Si no, indica **Selecciones desactivadas**.
4. Interpreta **Enlace** con precisión: **En línea**, **Protegido con contraseña**, **Enlace caducado**, **Enlace revocado** o **Enlace eliminado**. Un enlace revocado o caducado no funciona aunque su URL siga guardada.
5. Usa **Copiar** solo si existe un enlace, o pulsa el icono para abrirlo. Si falla el portapapeles, dosya avisa con **No se pudo copiar el enlace.** e indica que copies la URL de la barra de direcciones.
6. Abre el enlace en un navegador sin sesión iniciada. Compara el título y las fotos visibles con la colección de Lightroom deseada antes de enviarlo a un cliente.

La página carga desde la API primero las galerías más recientes, hasta 20 páginas en la interfaz actual. Cada página del servidor tiene 50 filas por defecto y un máximo de 100. Para ver la galería de otro miembro, tu rol debe poder ver todos los enlaces para compartir y su carpeta debe quedar dentro de tu acceso permitido.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Revisa el estado de una galería de Lightroom en dosya»: tarjeta de Lightroom Classic con la ilustración de un diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Revisa el estado de una galería de Lightroom en dosya»: tarjeta de Lightroom Classic con la ilustración de un diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila del espacio de trabajo activo muestra el título, el recuento de fotos registradas, los clientes, las selecciones y el estado actual del enlace esperados. La galería pública abierta corresponde a la colección publicada, sin confundirla con otra fila de nombre parecido.

Si la tarjeta dice **Aún no hay galerías. Publica una colección desde Lightroom Classic y aparecerá aquí.**, comprueba el espacio de trabajo y la cuenta. **No se pudieron cargar tus galerías. Vuelve a intentarlo.** indica un fallo de consulta, no una galería vacía.

## Guías relacionadas

- [Publica una galería](/integrations/lightroom-publish-gallery)
- [Edita las opciones de galería](/integrations/lightroom-edit-gallery-options)
