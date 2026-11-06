---
{
  "articleId": "hc-remote-download-start",
  "locale": "es",
  "revision": 1,
  "title": "Inicia una descarga remota desde una URL directa",
  "summary": "Inicia una descarga remota desde una URL HTTPS directa a un archivo, elige su carpeta de dosya y resuelve rechazos de permisos, tamaño, cuota o URL.",
  "category": "integrations",
  "articleSlug": "remote-download-start",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/remote-download/types.ts y apps/api/src/lib/ingest/register.ts. No se descargó ninguna URL externa ni se accedió a espacios de trabajo de producción.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "descarga remota desde URL directa",
    "subida de archivos desde el servidor",
    "obtener URL en almacenamiento en la nube",
    "límites de descarga remota de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "bce11860e4f1f91270eb0ad8138e853e1c874c3a86abe57f0aef4ddc7ccff2bc"
}
---
La descarga remota obtiene un archivo HTTPS público desde los servidores de dosya y lo registra en la carpeta elegida del espacio de trabajo. No usa la conexión de tu navegador para transferirlo. Puedes cerrar la página tras iniciar la tarea.

<figure class="help-screenshot"><a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-start-help-workflow-2026-10-14.webp" alt="Inicio de descarga remota: URL HTTPS directa, destino Carpeta raíz o carpeta elegida, botón Obtener archivo y fila de tarea en cola." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Envía un objeto HTTPS descargable directamente a la carpeta prevista y confirma que dosya crea una tarea en cola en el servidor. <a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos y límites

Tu rol necesita permiso para añadir archivos al destino. Si estás limitado a una carpeta, solo puedes descargar a su rama. Antes del inicio o al finalizar, se aplican la cuota de almacenamiento, el máximo por archivo, las extensiones permitidas o bloqueadas y las reglas de copias de seguridad bloqueadas del espacio de trabajo.

El origen debe ser una URL `https` con resolución pública, bytes de archivo y tamaño positivo. Las páginas para compartir de Google Drive o Dropbox son HTML y se rechazan. Obtén una dirección de descarga directa. dosya sigue hasta **5 redirecciones** y comprueba que ningún destino sea una dirección privada.

Un espacio de trabajo admite **3** tareas simultáneas y **20** inicios en las últimas **24 horas**. Quitar una fila no libera su plaza diaria. Un origen con intervalos y ETag fuerte puede llegar a **1 TB**. Sin reanudación, el máximo es **10 GiB**. Una política más restrictiva del espacio de trabajo puede rechazar ambos casos.

## Pasos

1. Cambia al espacio de trabajo de destino y abre **Integraciones → Descarga remota**.
2. Pega la URL directa en el campo `https://example.com/big-file.zip`.
3. Deja **Carpeta raíz** para la raíz o pulsa el botón para abrir **Descargar en la carpeta**. Elige una carpeta activa y pulsa **Seleccionar**.
4. Pulsa **Obtener archivo**. dosya comprueba URL, tamaño declarado, tipo de contenido, intervalos, cuota y política del espacio de trabajo.
5. Espera **Descarga iniciada**, con el mensaje **dosya está descargando el archivo. Puedes cerrar esta página.** Aparece una fila nueva con estado **queued**.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Página de descargas remotas de dosya: campo URL, selector de destino Carpeta raíz, control Obtener archivo y tabla de tareas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página reúne envío de URL, destino y primer estado en cola en una vista del espacio de trabajo. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resuelve un inicio rechazado

- **No se pudo iniciar la descarga. – You don't have permission to add files** requiere cambiar el rol o destino.
- **That looks like a web page, not a file – paste a direct link to the file itself** indica que el origen devolvió HTML.
- **The server didn't report a file size, so this link can't be fetched** indica que dosya no pudo establecer un tamaño positivo.
- **This address isn't allowed** protege destinos privados, locales u otras direcciones no permitidas.
- **This file is too large to fetch** indica que se superó 1 TB con reanudación o 10 GiB en flujo continuo.
- **Only 3 downloads can run at once - wait for one to finish** es el máximo simultáneo. **Daily limit of 20 remote downloads reached** solo se libera conforme los inicios anteriores quedan fuera del último día.
- **Folder not found in this workspace** indica un destino obsoleto, en la papelera o de otro espacio de trabajo.

El nombre viene de `Content-Disposition`, si existe, o de la URL final. Se normaliza a un segmento de ruta de hasta 200 caracteres. Si el nombre activo ya existe, se añade un sufijo al archivo nuevo, como `report (2).pdf`, sin sobrescribir el existente.

## Resultado esperado

Aparece el aviso de inicio y la fila más reciente muestra el nombre normalizado, estado `queued`, cero bytes transferidos y el destino elegido del espacio de trabajo. No aparece ningún archivo en Archivos hasta que el servidor llega a **Completada** y registra el objeto completo.

## Guías relacionadas

- [Descarga una URL remota](/integrations/remote-download)
- [Comprende los límites de almacenamiento](/uploading/storage-usage)
