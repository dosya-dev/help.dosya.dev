---
{
  "articleId": "hc-remote-download-source-changed",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta si cambia un archivo de origen remoto",
  "summary": "Sustituye una URL de origen cambiante si dosya detecta otra longitud o validador. Inicia una tarea nueva y verifica el archivo nuevo desde cero.",
  "category": "integrations",
  "articleSlug": "remote-download-source-changed",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Reintenta si cambia un archivo de origen remoto» con la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores API correspondientes. No se describen funciones sin publicar.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "descarga remota con origen cambiado",
    "detalles de fallos de descarga remota",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "4655b68664fc2589958d315d03eb0868d03d65fe8c8bb493955f2e2d965cd455"
}
---
dosya comprueba el origen antes de transferir y espera recibir el mismo objeto durante toda la transferencia. Una tarea por rangos envía el ETag fuerte con `If-Range`. Recibir `200` cuando se esperaba `206` prueba que el validador ya no coincide. El modo de flujo compara también los bytes recibidos con el tamaño comprobado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" alt="Cuatro pasos si cambia el archivo de origen de una descarga remota: anota tamaño esperado y progreso, y conserva la fila fallida como prueba. Obtén una URL de una revisión inmutable, no de la última versión cambiante. Inicia otra transferencia desde el byte cero: los parciales del origen cambiado no se reanudan. Compara longitud guardada y origen final. Limpia solo si coinciden los bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos si cambia el archivo de origen de una descarga remota: anota tamaño esperado y progreso, y conserva la fila fallida como prueba. Obtén una URL de una revisión inmutable, no de la última versión cambiante. Inicia otra transferencia desde el byte cero: los parciales del origen cambiado no se reanudan. Compara longitud guardada y origen final. Limpia solo si coinciden los bytes. <a class="workflow-map-full" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Trata **El archivo ha cambiado en el servidor de origen** como un fallo definitivo. dosya limpia el objeto parcial. No continúa mezclando bytes de dos revisiones.

Una URL firmada también puede cambiar de contenido si el proveedor lo regenera en la misma dirección. Usa una URL de versión inmutable o una exportación nueva cuyo contenido no cambie durante toda la transferencia.

## Pasos

1. Anota nombre, total esperado y progreso de la fila fallida. Déjala visible mientras compruebas el origen.
2. Pregunta al propietario del origen si el objeto se sustituyó, regeneró, truncó o aún se estaba subiendo tras empezar la tarea de dosya.
3. Termina de generar el archivo de origen y obtén otra URL HTTPS pública ligada a la versión final. No reutilices un punto de conexión cambiante.
4. Prueba la URL en privado y confirma que el total indicado se mantiene en dos solicitudes. Un origen que admita rangos debe devolver `206` con un total y ETag fuerte.
5. Inicia otra tarea de descarga remota en la carpeta deseada. La fila fallida no tiene un control para reiniciar desde los datos parciales.
6. Exige **Completada**, compara el tamaño en bytes guardado con el origen final y solo entonces usa la X de la fila terminada para quitar la anterior.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia de «Reintenta si cambia un archivo de origen remoto»: página general de descargas remotas de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Reintenta si cambia un archivo de origen remoto»: página general de descargas remotas de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La nueva transferencia parte del byte cero y se completa con una sola revisión del origen. Ningún byte parcial de la tarea cuyo origen cambió se convierte en un archivo de dosya.

Si el proveedor reescribe continuamente la misma URL, descarga el objeto terminado en local y súbelo mediante dosya. Otra tarea remota contra una dirección inestable puede repetir el mismo error definitivo.

## Guías relacionadas

- [Resuelve fallos de descarga remota](/integrations/remote-download-errors)
- [Inicia una descarga remota](/integrations/remote-download-start)
