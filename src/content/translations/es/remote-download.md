---
{
  "articleId": "hc-remote-download",
  "locale": "es",
  "revision": 1,
  "title": "Descarga una URL directa a tu espacio de trabajo",
  "summary": "Da a dosya una URL HTTPS directa a un archivo, elige la carpeta de destino, sigue la transferencia del servidor y resuelve fallos habituales de origen o cuota.",
  "category": "integrations",
  "articleSlug": "remote-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Formulario actual de Descarga remota, selector de destino, estados, progreso, cancelación y errores de origen contrastados con la web y API locales actuales el 12/10/2026. La captura usa URL ficticias aisladas.",
  "related": [
    "hc-upload-files",
    "hc-download-files",
    "hc-storage-usage",
    "hc-import-google-drive"
  ],
  "keywords": [
    "descarga remota",
    "URL directa",
    "obtener archivo",
    "descarga en el servidor",
    "descargar al espacio de trabajo",
    "enlace HTTPS a archivo"
  ],
  "sourceRevision": 1,
  "sourceHash": "231d085c446dbf49eb053fb54c8e6323e4898da80bf4b1a6d3af136144d67491"
}
---
Descarga remota permite a dosya obtener un archivo de una URL HTTPS directa en una carpeta normal del espacio de trabajo. La transferencia de origen se ejecuta en sus servidores. El archivo no pasa por tu conexión local.

## Antes de empezar

- Usa un enlace HTTPS directo que devuelva el archivo. Una página para compartir de Google Drive, Dropbox u otro proveedor no es un enlace directo.
- Elige el espacio de trabajo de destino y confirma permiso para subir.
- Revisa almacenamiento disponible y políticas de tamaño y tipo de archivo.
- Usa solo un origen que tengas autorización para copiar.
- Se crea un archivo normal del espacio de trabajo, sin colocarlo en Vault.

## Pasos: inicia y sigue una descarga remota

1. Abre **Integraciones → Descarga remota**.
2. Confirma el espacio de trabajo activo sobre la barra lateral.
3. Pega la URL HTTPS directa completa al archivo.
4. Pulsa el botón de carpeta, elige destino y verifica su nombre. **Carpeta raíz** es la raíz del espacio de trabajo.
5. Pulsa **Obtener archivo**.
6. Sigue los estados **Queued**, **Downloading** y **Finalizing** hasta **Completada**. Puedes cerrar la página tras iniciar la tarea y volver a revisarla.
7. Abre **Archivos**, ve al destino y confirma nombre y tamaño descargados.

<figure class="help-screenshot"><a href="/screenshots/remote-download-jobs-2026-10-12.webp"><img src="/screenshots/remote-download-jobs-2026-10-12.webp" alt="Página Descarga remota de dosya con enlace directo, carpeta de destino, Obtener archivo y tareas de ejemplo en Downloading, Completada y Con error." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Descarga remota muestra progreso y estado final. Las URL y archivos son ejemplos ficticios aislados. Una página para compartir falla porque no es un enlace directo a un archivo. <a href="/screenshots/remote-download-jobs-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La tarea llega a **Completada** y el archivo completo aparece en la carpeta normal elegida del espacio de trabajo. El dispositivo local no tuvo que retransmitir los bytes del origen.

## Límites y requisitos del origen

- Solo se admiten enlaces HTTPS directos. Pueden fallar páginas que exijan clics, cookies, inicio de sesión interactivo o un flujo para compartir del proveedor.
- El origen debe facilitar datos suficientes para descargar con seguridad. Puede rechazarse si se desconoce el tamaño.
- Se aplican reglas de almacenamiento, tamaño, tipo, permisos y destino bloqueado del espacio de trabajo.
- Si el origen cambia al transferir, dosya puede parar para no guardar un resultado incoherente.
- Quitar una tarea completada de la lista es distinto de borrar su archivo en **Archivos**.

## Solución de problemas

**No es un enlace directo a un archivo.** Abre la integración de importación admitida del proveedor u obtén una URL autorizada que devuelva directamente el archivo. No basta con copiar una página para compartir.

**Dirección no permitida.** Usa un origen de archivo HTTPS público normal. Se rechazan destinos de red privados, locales o restringidos.

**Tamaño de archivo desconocido** o **Archivo demasiado grande.** Usa un origen que informe del tamaño y confirma que cabe en los límites actuales de cuenta y espacio de trabajo.

**Almacenamiento insuficiente.** Revisa uso del espacio de trabajo, elementos borrados y máximos aplicables. Libera espacio o elige otro con cuota suficiente antes de reintentar.

**El archivo ha cambiado en el servidor de origen.** Espera a que el origen se estabilice, consigue otro enlace directo e inicia otra tarea.

**No se pudo conectar con el origen.** o **El origen devolvió HTTP error.** Comprueba que el origen está disponible y la URL sigue siendo válida sin tu sesión del navegador.

**El destino es una copia de seguridad bloqueada.** Elige una carpeta normal que tu rol permita escribir.

## Guías relacionadas

- [Sube archivos y carpetas desde tu dispositivo](/uploading/files-and-folders)
- [Descarga archivos de dosya](/uploading/download-files)
- [Entiende almacenamiento y comprobaciones de cuota](/uploading/storage-usage)
- [Importa desde Google Drive](/integrations/google-drive)
