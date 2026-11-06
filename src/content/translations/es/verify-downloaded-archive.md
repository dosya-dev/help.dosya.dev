---
{
  "articleId": "hc-verify-downloaded-archive",
  "locale": "es",
  "revision": 1,
  "title": "Verifica un archivo comprimido ZIP de dosya descargado",
  "summary": "Confirma que terminó la descarga del ZIP, compara rutas y número de archivos con la selección de la nube e identifica nombres coincidentes o avisos de objetos ausentes antes de compartir.",
  "category": "uploading",
  "articleSlug": "verify-downloaded-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron los nombres del archivo comprimido, las coincidencias de rutas y los avisos de objetos ausentes en apps/api/src/lib/archive-entries.ts, apps/api/src/lib/archive-stream.ts y apps/web/src/lib/archive-download.ts. Solo se usaron pruebas del repositorio local; no se hizo ninguna solicitud en producción.",
  "related": [
    "hc-download-selection-archive",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "verificar descarga ZIP",
    "comprobar archivo comprimido descargado",
    "archivo ausente de un archivo comprimido",
    "verificación de copia de seguridad en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "1172ccfb95773e88392677f52eccc8dddf715be8e8a8518790572c65933b2b76"
}
---
Verifica el archivo comprimido antes de compartirlo, borrar su origen en la nube o usarlo como copia de seguridad. **Descarga iniciada** confirma que comenzó la preparación, no que todos los bytes llegaran al almacenamiento local.

dosya usa el nombre `dosya-download.zip`. Si pides varios archivos comprimidos, usa la lista de descargas completadas y tu lista de origen para identificar qué selección contiene cada copia local.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" alt="ZIP completado de dosya: estado final del navegador, rutas de carpetas previstas, muestras legibles y avisos de archivos ausentes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Finalización, estructura, número y contenido legible son comprobaciones distintas. Haz las cuatro antes de confiar en el archivo comprimido. <a class="workflow-map-full" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la lista de descargas y busca el archivo comprimido iniciado a la hora prevista.
2. Espera a que el navegador marque la descarga como completada.
3. Comprueba que no esté fallida, cancelada o bloqueada. Si no acabó, corrige la causa e inicia otra descarga de archivo comprimido desde dosya.
4. Mueve el ZIP completado a una carpeta que controles antes de extraerlo. Evita abrir una copia sin acabar en una ubicación temporal.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Selección múltiple original de dosya usada para comparar un archivo comprimido ZIP completado." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Conserva un registro de la selección de origen hasta que el archivo comprimido local supere todas las comparaciones. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Compara la estructura y las entradas

Abre el ZIP con el visor de archivos comprimidos del sistema u otra herramienta de confianza, sin ejecutar contenido. Los archivos elegidos directamente deben estar en la raíz del ZIP. Una carpeta descargada debe empezar con su nombre y conservar las rutas descendientes.

Compara con el origen:

- cada archivo elegido directamente aparece una vez;
- cada carpeta tiene las ramas anidadas previstas;
- los tamaños de muestra son plausibles y los documentos se abren;
- están todas las partes ZIP anunciadas por el aviso de descarga en lote;
- la herramienta de archivos comprimidos no indica directorio central truncado, error CRC ni fin de archivo inesperado.

Si dos entradas de origen coinciden en una ruta del archivo comprimido, se conservan ambas. La posterior recibe un sufijo como `name (2).ext`. Es una solución a la coincidencia de nombres: identifica ambos archivos por contenido o tamaño.

## Lee los avisos dentro del ZIP

Una entrada de texto llamada `MISSING - <original filename>.txt` no es el archivo original. dosya lo seguía listando, pero no pudo leer su objeto guardado durante la transmisión del archivo comprimido. Prueba **Descargar** en ese archivo. Si falla, conserva el aviso y contacta con soporte indicando espacio de trabajo, ruta visible, hora aproximada y lote. Nunca envíes contraseñas, claves de API ni claves de recuperación.

Un archivo comprimido creado desde un enlace con eliminación de metadatos de fotos puede contener **`NOT INCLUDED - filename.txt`**. El aviso indica que la privacidad del remitente impidió enviar el formato original. Pide otro enlace sin eliminar metadatos solo si su política permite el archivo original.

Los elementos ocultos o bloqueados del espacio de trabajo pueden omitirse sin aviso si tu acceso no los permite. Compara con la selección visible y desbloqueada de tu rol, no con el inventario privado de un administrador.

## Resultado esperado

El navegador marca todos los ZIP previstos como completados, cada archivo comprimido se abre sin error de estructura, están las rutas descargables y se leen archivos representativos. Has contrastado cada sufijo por coincidencia de nombres y cada aviso de objeto ausente con el origen de la nube.

## Si falla la validación

- Un ZIP que no se abre o indica fin inesperado está incompleto. Borra esa copia local y descarga de nuevo con red estable.
- Si falta una parte, elige solo ese lote de origen y usa **Descargar ZIP** otra vez.
- Si se guardó un archivo de cero bytes o una respuesta de error HTML/JSON, vuelve a dosya y resuelve el mensaje de permisos, tamaño o número de entradas.
- Si fallan el mismo archivo individual y un archivo comprimido nuevo, no cambies la entrada de la nube mientras soporte investiga.

Cambia el nombre del archivo comprimido verificado o entrégalo a otra persona solo tras estas comprobaciones. Extraer y verificar no cambia los originales de la nube.

## Guías relacionadas

- [Descarga un grupo seleccionado](/uploading/download-selection-archive)
- [Descarga una carpeta de la nube](/uploading/download-folder-archive)
