---
{
  "articleId": "hc-lightroom-review-connections",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los catálogos conectados de Lightroom",
  "summary": "Revisa cada conexión de catálogo de Lightroom por ordenador, antigüedad y último uso. Identifica las obsoletas antes de revocar su clave de catálogo correspondiente.",
  "category": "integrations",
  "articleSlug": "lightroom-review-connections",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/index.ts y apps/api/src/lib/lightroom/connect.ts. No se abrió en producción la tabla de toda la cuenta.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "revisar conexiones de Lightroom",
    "Configuración de Lightroom Classic",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1e765aee5ed6e5d02514c59d39f5a6823dea1c30831ea15c851731e84b4cd8c"
}
---
La página **Integraciones → Lightroom Classic** lista las credenciales de catálogo creadas al conectar el complemento. La tabla abarca toda la cuenta. Cambiar el espacio de trabajo activo afecta a las galerías de abajo, sin cambiar las filas de conexiones de Lightroom.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" alt="Cuatro pasos para identificar un ordenador de Lightroom, leer la antigüedad de la conexión y Último uso, y anotar la fila exacta del catálogo obsoleto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos para identificar un ordenador de Lightroom, leer la antigüedad de la conexión y Último uso, y anotar la fila exacta del catálogo obsoleto. <a class="workflow-map-full" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en la cuenta de dosya usada al autorizar Lightroom y abre **Integraciones → Lightroom Classic**.
2. En **Tus conexiones de Lightroom**, asocia cada nombre de **Ordenador** a una instalación de Lightroom Classic que aún controles. El nombre es la parte de la etiqueta de la clave tras `Lightroom Classic:`.
3. Lee la antigüedad relativa bajo el nombre del ordenador. Distingue la creación de la clave del uso del catálogo: es la fecha de creación de la clave de API, no la del archivo de catálogo.
4. Compara **Último uso** con publicaciones recientes. **Nunca** indica que esa conexión guardada aún no tiene un uso autenticado registrado.
5. Si aparece **Aún no hay ningún catálogo conectado. Sigue los pasos de abajo para conectar uno.**, confirma que has abierto la cuenta correcta antes de iniciar otra conexión.
6. Anota la fila exacta del ordenador obsoleto antes de usar su menú de acciones. Varios catálogos pueden tener nombres de dispositivo parecidos; la revocación es inmediata.

Una nueva conexión de Lightroom exige pertenencia a un espacio de trabajo sin límite de carpeta, con `upload_files`, `create_share_links` y `create_folders`. La autorización también crea una clave de API y está sujeta al límite de claves de la cuenta.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Revisa los catálogos conectados de Lightroom»: tarjeta de Lightroom Classic con la ilustración de un diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Revisa los catálogos conectados de Lightroom»: tarjeta de Lightroom Classic con la ilustración de un diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada instalación activa de Lightroom tiene una fila de ordenador reconocible con fechas de conexión y último uso coherentes. Identificas filas desconocidas, duplicadas u obsoletas para revocarlas con criterio, sin confundirlas con galerías del espacio de trabajo activo.

**No se pudieron cargar tus conexiones. Vuelve a intentarlo.** indica que falló la consulta de claves, sin demostrar que todos los catálogos estén desconectados. Recarga con sesión iniciada y conserva los nombres de las filas antes de cambiar nada.

## Guías relacionadas

- [Crea y gestiona claves de API](/developers/api-key)
- [Elige una aplicación de dosya](/account/choose-app)
