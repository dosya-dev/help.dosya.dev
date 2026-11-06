---
{
  "articleId": "hc-remote-download-destination",
  "locale": "es",
  "revision": 1,
  "title": "Elige una carpeta para una descarga remota",
  "summary": "Elige Carpeta raíz o una carpeta permitida del espacio de trabajo activo para tu descarga remota. Confirma la selección antes de obtener el archivo y búscalo allí cuando se complete.",
  "category": "integrations",
  "articleSlug": "remote-download-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Elige una carpeta para una descarga remota» frente a la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/ingest/register.ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes; no se describe comportamiento sin publicar.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "destino de descarga remota",
    "operaciones de descarga remota",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "36589b3ee2acbc6108763cd63edecb70cd6b32fbd2f3245ffa28baa8f5367a46"
}
---
La descarga remota se envía al espacio de trabajo activo y a **Carpeta raíz** o una carpeta activa elegida en **Descargar en la carpeta**. El destino queda fijado en el trabajo cuando se acepta la solicitud de **Obtener archivo**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" alt="Descarga remota. Cuatro fases: cambia al espacio de trabajo que deba recibir los bytes antes de entrar; elige una carpeta y confirma su nombre junto a la URL; compara el espacio de trabajo y la carpeta y envía solo si son correctos; tras Completada, abre el destino y compara el tamaño guardado y el origen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema muestra cómo elegir una carpeta para una descarga remota: «Cambia al espacio de trabajo que deba recibir los bytes antes de entrar», «Elige una carpeta y confirma su nombre junto a la URL», «Compara el espacio de trabajo y la carpeta; envía solo si son correctos» y «Tras Completada, abre el destino y compara el tamaño guardado y el origen». <a class="workflow-map-full" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

El rol del espacio de trabajo debe permitir subir archivos. Un miembro limitado a una carpeta queda restringido a esa rama: elegir Carpeta raíz con esa pertenencia lleva a la carpeta de referencia del miembro, no a la raíz real del espacio de trabajo.

Cambiar de espacio de trabajo tras elegir una carpeta puede dejar un nombre antiguo en el formulario. La API rechaza esa combinación con **Folder not found in this workspace**. Vuelve a elegir el destino después de cada cambio de espacio de trabajo.

## Pasos

1. Cambia al espacio de trabajo que deba recibir los bytes antes de abrir **Integraciones → Descarga remota**.
2. Pulsa el botón de carpeta, al principio **Carpeta raíz**, y navega por el árbol permitido en **Descargar en la carpeta**.
3. Resalta la carpeta deseada y elige **Seleccionar**. Confirma que su nombre sustituye a **Carpeta raíz** junto al campo URL.
4. Pega la URL HTTPS directa del archivo, revisa juntos el espacio de trabajo activo y la carpeta mostrada y elige **Obtener archivo**.
5. Confirma **Descarga iniciada** y anota el nombre y los bytes totales de la fila en cola. Puedes cerrar la página mientras el servidor sigue obteniendo el archivo.
6. Cuando el indicador llegue a **Completada**, abre la carpeta elegida y verifica los bytes guardados. Si ya existía ese nombre, busca el sufijo numérico, como `report (2).pdf`.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia de «Elige una carpeta para una descarga remota»: página de descargas remotas de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Elige una carpeta para una descarga remota»: página de descargas remotas de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El archivo completo se registra en la carpeta fijada al enviarlo. Se conserva el archivo del mismo nombre y el importado recibe un sufijo, no una versión nueva. Siguen aplicándose la política de subida, la cuota de almacenamiento y los bloqueos de copias de seguridad a esta recepción del servidor.

Si la carpeta se movió, está en la papelera o es de otro espacio de trabajo, elige un destino actual y crea otro trabajo. No puedes cambiar el destino de uno ya enviado.

## Guías relacionadas

- [Descarga una URL remota](/integrations/remote-download)
- [Comprende los límites de almacenamiento](/uploading/storage-usage)
