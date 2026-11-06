---
{
  "articleId": "hc-request-review-uploads",
  "locale": "es",
  "revision": 1,
  "title": "Revisa archivos enviados a una solicitud",
  "summary": "Revisa nombre, tamaño, remitente y hora de las subidas a solicitudes en web y aplicaciones nativas. Gestiona archivos inesperados sin perder pruebas.",
  "category": "sharing",
  "articleSlug": "request-review-uploads",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/web/src/pages/file-request-detail.tsx; apps/desktop/src/renderer/pages/FileRequestsPage.tsx; apps/mobile/app/file-requests/[id].tsx; apps/api/src/pages/api/file-requests/[id]/uploads.ts; y apps/api/src/lib/repo/repo-d1/requests.ts. No se probó el comportamiento en producción. Corrección puntual del resultado de subida comprobada el 22/10/2026 con src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts y apps/api/src/pages/api/file-requests/[id]/uploads.ts: perder la respuesta o interrumpir el cliente no demuestra ausencia tras completarse en el servidor. Verifica el comprobante y el destino visible antes de reintentar. La fecha de revisión completa y las capturas conservan su alcance original. Sin subidas en producción.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "revisar subidas de solicitud",
    "operaciones de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ddb419fbce5fe259c7ebf14aa9705942d6e0901760210578c6a6bc0541cf283"
}
---
Los detalles de la solicitud permiten contrastar lo que dosya aceptó con lo que esperabas recibir. Revisa primero nombre y tamaño. Usa la identidad del remitente y la hora como contexto, sin dar por seguro el contenido del archivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" alt="Mapa claro y oscuro para comparar nombres, tamaños, identidades de remitentes, fechas y tratamiento final de archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Contrasta cada envío previsto con el registro de la solicitud antes de descargar, renombrar, compartir o mover un archivo desconocido. <a class="workflow-map-full" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elige la aplicación adecuada

La web ofrece la revisión más completa. La tabla de subidas tiene columnas **Nombre**, **Tamaño**, **Subido por** y **Subido**, búsqueda y orden por **Más reciente**, **Más antiguo**, **Nombre A-Z**, **Nombre Z-A**, **Más grande** o **Más pequeño**. Permite previsualizar, descargar, renombrar, borrar, seleccionar varios archivos y crear una descarga ZIP.

En escritorio, los detalles muestran nombre y tamaño de la subida. El móvil añade quién subió el archivo, pero solo permite consultar. Usa la web para revisar horas o actuar sobre archivos.

Para revisar archivos necesitas **Ver todos los enlaces compartidos** o **Ver enlaces compartidos propios** si creaste la solicitud. Los propietarios y administradores integrados suelen ver todas; los miembros, las propias; los lectores, ninguna. Siguen aplicándose confinamiento a carpetas y reglas de ocultación. Las claves de API de solo lectura pueden listar registros permitidos, pero no reciben el token público.

## Pasos

1. Abre **Solicitudes de archivos** y elige la solicitud cuyo título, estado y hora de creación coincidan con la recogida prevista.
2. Elige **Archivos subidos (n)** en la web o abre **Archivos subidos (n)** en sus detalles de escritorio o móvil.
3. Compara el número mostrado con la entrega prevista. El punto de conexión del propietario solo lista archivos actuales visibles en tu ámbito; la papelera y los ocultos pueden explicar diferencias.
4. En la web, busca por nombre y ordena para detectar duplicados, tamaños inusuales u horas inesperadas.
5. Lee **Subido por** con cuidado. dosya prioriza el nombre introducido, después un correo verificado de destinatario y después **Anónimo**. Solo asocia un correo a la subida si resolvió correctamente el token personalizado del destinatario.
6. Compara **Subido** con la hora indicada por el remitente, contando la duración de la subida. El estado de destinatario registra su primera subida verificada, no cada archivo posterior.
7. Previsualiza un archivo compatible e inocuo o descárgalo según el proceso de análisis de tu organización. Un nombre conocido o etiqueta de destinatario no valida el contenido.
8. Renombra u organiza un archivo confirmado si hace falta. Para uno no deseado, registra los datos necesarios para tu equipo y bórralo en la web.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Panel de estado de destinatarios junto a las subidas para comparar direcciones pendientes con quienes completaron una primera subida verificada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El estado del destinatario puede corroborar el primer envío autenticado, pero la tabla de subidas registra cada archivo individual. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Identidad, conservación y eliminación

Una subida por enlace personalizado válido puede incluir el correo verificado del destinatario. Un visitante anónimo puede escribir nombre o correo para organizar carpetas. El registro del propietario no trata ese correo escrito como identidad verificada. Los hashes de direcciones de red no se muestran como identidad humana.

Borrar una subida desde la web del propietario usa la eliminación normal del espacio de trabajo y mueve el archivo a la papelera. Se puede restaurar hasta vaciarla; la purga lo elimina definitivamente. Si un destinatario quita una subida propia anterior desde la página pública, se aplica otro proceso de retirada que purga definitivamente el archivo, sus versiones, enlaces para compartir y fragmentos.

La lista cruza subidas con archivos actuales del espacio de trabajo: un archivo en la papelera desaparece de ella. Renombrarlo cambia el propio archivo. Descargar ZIP en lote lee los seleccionados sin quitar los originales.

## Resultado esperado

Cada subida visible se asocia a un archivo previsto o se aparta para seguimiento, con tamaño real en bytes, identidad disponible y hora de aceptación anotados. Borrar desde la cuenta del propietario permite recuperar en la papelera hasta su limpieza definitiva.

## Solución de problemas

**La página indica «Aún no se han subido archivos».** Revisa título y espacio de trabajo. Compara el comprobante completado del remitente con las subidas y el destino. Seleccionar un archivo no prueba que se haya completado la subida. Si se interrumpió o canceló la transferencia, o se perdió su respuesta, actualiza la solicitud y revisa el destino antes de dar el archivo por ausente: el servidor pudo guardarlo ya.

**La búsqueda indica «Ninguna subida coincide con tu búsqueda».** Borra el término y restablece el orden. El filtro actual no encontró nada; no demuestra que la solicitud esté vacía.

**La solicitud entera no está disponible.** La web indica **Esta solicitud de archivos no existe o no tienes acceso a ella.** Verifica el acceso a elementos compartidos propios o de todos, el ámbito de carpeta y la cuenta seleccionada.

**El destinatario está en Subido, pero ves menos archivos.** **Subido** marca el primer éxito verificado, no una cantidad prometida. Revisa papelera y visibilidad de ocultos. Pide al destinatario su comprobante o referencia de éxito.

**Un remitente aparece como Anónimo.** El envío no se asoció a una identidad de destinatario verificada y conservada. Pide la referencia de finalización y compara nombre exacto, tamaño y hora sin atribuir el archivo por suposición.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud de archivos](/sharing/manage-file-request)
