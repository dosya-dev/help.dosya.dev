---
{
  "articleId": "hc-request-uploader-replace-rejected",
  "locale": "es",
  "revision": 1,
  "title": "Sustituye un archivo rechazado en una solicitud",
  "summary": "Quita un archivo rechazado antes de subir, añade otro válido que empiece automáticamente y reintenta fallos sin reenviar los archivos recibidos.",
  "category": "sharing",
  "articleSlug": "request-uploader-replace-rejected",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código vigente revisado localmente el 2026-10-14; no se verificó despliegue en producción. Código: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts y apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts. Corrección de subida automática el 2026-10-22 con src/pages/upload-request/[token].astro (addFiles, start, render, cancelación y comprobantes), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts y pruebas públicas concretas. Aceptados empiezan al añadirlos; activas muestran porcentaje/bytes, cancelar quita activas y Cancel all descarta pendientes. Inspeccionadas capturas históricas de selección/listos y mapas; quitadas referencias obsoletas y conservadas solo imágenes coincidentes. lastReviewed completo sin cambios. Sin solicitudes ni subidas en producción.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "sustituir rechazado de solicitud",
    "flujo de subida por solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "aead5931afa83ad169765d9aebe62b67878a021b8311a04d1f49e5852cf72876"
}
---
Una fila rechazada nunca se subió. Lee el motivo exacto, quítala y añade el archivo corregido. Usa **Retry** solo si pasó la comprobación previa y falló al transferir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" alt="Cuatro pasos: leer rechazo, quitar fila no enviada, añadir archivo corregido y reintentar solo fallo de transferencia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adapta la recuperación al registro: sustituye el archivo rechazado localmente o reintenta la fila cuya transferencia empezó. <a class="workflow-map-full" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Lee el texto rojo bajo el elemento. Puede ser **This file is empty**, **There is no slot left on this request**, extensión ausente/no admitida o comparación exacta de tamaño.
2. Si se rechazó antes de subir, usa el icono de quitar. No consume plaza ni envía bytes: quitarlo no borra nada de dosya.
3. Prepara un sustituto que corrija el motivo del rechazo: usa una extensión aceptada, exporta contenido no vacío, reduce el tamaño individual o pide que aumenten el máximo de la solicitud llena.
4. Revísalo antes de añadir con selector de archivo/carpeta, arrastrar, pegar o fotos/cámara móvil. El archivo aceptado empieza solo, sin botón Upload aparte. Confirma que ya no diga **cannot be sent** y vigila progreso.
5. Espera la marca de éxito y el comprobante. Los completados siguen sobre separador de fecha, sin volver a cola activa.
6. Si falló tras empezar y es incierto, revisa comprobante y envíos previos al volver antes de **Retry**. En la misma página cargada, los grandes reutilizan sesión, pero reintentan cada parte de 10 MiB desde la 1. El servidor reconoce números registrados sin otra subida al almacén de objetos. **Discard _filename_** intenta cancelar sesión y liberar plaza; ni quitar localmente ni la respuesta de cancelación garantizan la recuperación inmediata de la plaza. Consulta guía para sesiones completas y acceso caducado.

## Resultado esperado

El inválido no sale del navegador, el corregido sube una vez y los previos correctos siguen en el registro de recibidos.

Un 403 pausa pendientes y abre **Your access timed out**: vuelve a poner la contraseña.
Un corte de conexión al subir archivo pequeño a solicitud de archivos puede decir **The connection dropped. Nothing was saved.**. No prueba que no se guardara antes de perder la respuesta. Revisa envíos anteriores y pide al remitente que verifique el destino antes de repetir con resultado incierto.

## Guías relacionadas

- [Sube archivos a una solicitud](/sharing/request-upload)
- [Resuelve problemas de solicitud](/sharing/troubleshoot-file-request)
