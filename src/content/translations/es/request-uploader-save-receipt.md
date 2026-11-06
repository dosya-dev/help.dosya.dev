---
{
  "articleId": "hc-request-uploader-save-receipt",
  "locale": "es",
  "revision": 1,
  "title": "Guarda un comprobante de envío a una solicitud de archivos",
  "summary": "Guarda el sello de recibido con nombres de archivo, bytes totales, hora local y referencia antes de cambiar de navegador o perder el historial de visitante.",
  "category": "sharing",
  "articleSlug": "request-uploader-save-receipt",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 2026-10-14; sin verificar despliegue de producción. Referencias: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/visitor.ts. Corrección puntual automática revisada el 2026-10-22 con src/pages/upload-request/[token].astro (addFiles, start, render, cancelación y comprobantes), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts y pruebas públicas específicas. Los añadidos aceptados empiezan solos; las filas activas muestran porcentaje/bytes. Cancelar quita filas activas y Cancel all descarta pendientes. Se inspeccionaron imágenes históricas de preparación, se quitaron referencias obsoletas y lo conservado describe solo el estado coincidente. lastReviewed completo no cambia. Sin solicitudes ni subidas en producción.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "guardar comprobante de envío a solicitud",
    "proceso de remitente de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "878430259e7c4f6c807cfe5136995d8c4a6beb2899803bb0013aa07bb0f1ac37"
}
---
dosya muestra un comprobante tras al menos una subida correcta; no descarga un archivo de comprobante. Guarda ese registro visible antes de salir si necesitas una prueba independiente.

## Pasos

1. Deja abierta la pestaña mientras haya porcentaje y bytes transferidos activos. Los añadidos aceptados empiezan su subida solos, sin botón Upload final. Espera la marca de éxito y el registro de recepción de cada archivo previsto antes de revisar el sello. Si sales, puedes perder lo que aún no haya llegado; el navegador puede avisar.
2. Confirma que todos aparezcan en **Earlier today** u otro separador fechado con **Received**. Filas fallidas, pausadas o rechazadas no prueban entrega.
3. Lee el sello bajo el registro. Dice quién los tiene, suma la cantidad y los bytes recibidos correctamente, muestra fecha/hora locales e incluye los primeros 12 caracteres del token como **reference**.
4. Compara cantidad y bytes con las filas recibidas. Un envío mixto puede mostrar archivos recibidos y fallidos. Resuelve cada fallo antes de guardar pruebas.
5. Guarda una captura o usa la opción de imprimir a archivo del navegador para conservar el sello y los nombres. No incluyas contraseña, código de correo ni URL privada completa en una solicitud de soporte.
6. Para volver, usa el mismo navegador o la URL personalizada. La identidad de destinatario funciona entre dispositivos; el historial anónimo depende de una cookie por solicitud de hasta 30 días.

<figure class="help-screenshot"><a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Comprobante público con sello verde de entrega correcta, bytes recibidos, hora local y referencia corta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura inspeccionada muestra el sello de entrega correcta coincidente. No muestra controles automáticos actuales ni prueba el éxito de todas las demás filas. Guarda también los nombres recibidos para un registro completo. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las pruebas guardadas incluyen nombres de los archivos aceptados, bytes totales, hora y referencia corta, sin afirmar que llegaron los rechazados o fallidos.

**El comprobante refleja el estado de la página y el registro del servidor de subidas anteriores, no un certificado por correo o descargable.**
**Quitar una subida anterior borra definitivamente el archivo y devuelve una plaza a la solicitud.**

## Guías relacionadas

- [Subir archivos a una solicitud](/sharing/request-upload)
- [Resuelve problemas de solicitud](/sharing/troubleshoot-file-request)
