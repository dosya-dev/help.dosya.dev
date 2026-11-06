---
{
  "articleId": "hc-mobile-save-device",
  "locale": "es",
  "revision": 1,
  "title": "Guarda un archivo de dosya en el dispositivo",
  "summary": "Guarda un archivo de dosya en Photos, Files, Downloads, una carpeta de Android u otro proveedor y conserva el archivo original de la nube y su versión.",
  "category": "files",
  "articleSlug": "mobile-save-device",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/download.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/lock.ts y apps/api/src/lib/files/download-grant-core.ts. No se probó en producción durante esta actualización de la documentación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "guardar en el dispositivo móvil",
    "acciones de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "083fd2a3dadc9603da0e7e6351be562478d3e48cc9530440cbd3c0cff499addf"
}
---
Guardar crea una copia sin cifrar del archivo de la nube en el dispositivo. El móvil elige cómo guardarla según el tipo de archivo, el sistema y el tamaño; no hay una carpeta Downloads común a todas las plataformas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" alt="Destinos para guardar un archivo de dosya: Gallery, una carpeta de Android o el panel para compartir de iOS." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El destino varía para multimedia, documentos de Android o iOS y archivos de Android mayores de 64 MiB. <a class="workflow-map-full" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma el archivo y espacio de trabajo en el visor. Este habilita guardar según el bloqueo, no según el rol en caché: **Solo lectura** lo desactiva y un bloqueo completo exige un token de desbloqueo vigente.
- Al pulsar, el servidor exige acceso al archivo, pertenencia, respeto del límite de carpeta y luego el permiso `download_files` del rol. El rechazo aparece como **You don't have download permission**, aunque el control estuviera disponible.
- Comprueba que haya almacenamiento libre para la caché temporal o conservada y la copia exportada.
- La copia guardada queda fuera de la protección de dosya. Según los ajustes del destino, otras aplicaciones, las copias de seguridad del dispositivo, la sincronización de la galería o el proveedor elegido pueden tener acceso a ella.

## Pasos

1. Abre el archivo y toca **Descargar** en la fila de acciones. Si la acción principal del visor es guardar, el botón con fondo inicia el mismo flujo.
2. Espera a que pase de **Preparando** y **Descargando** a **Guardando**.
3. Completa el paso del sistema durante **Guardando**:
   - Para imagen o vídeo, autoriza el acceso a la fototeca. dosya lo guarda en Photos o Gallery.
   - Para otro archivo en Android de hasta 64 MiB inclusive, elige una carpeta en el selector del sistema. dosya crea allí un archivo con el nombre y tipo MIME originales.
   - Para archivos no multimedia en iOS, elige **Save to Files** u otro destino en el panel para compartir.
   - Para archivos no multimedia de Android mayores de 64 MiB, elige un destino con transferencia en flujo en ese panel. Escribir directamente en carpetas de Android usa base64 en memoria y se evita deliberadamente por encima de ese límite.
4. Lee **Guardado en tu galería**, **Guardado en tu móvil** o la solicitud de destino y abre la copia externa desde la aplicación o carpeta elegida.
5. Si contiene datos sensibles, elimina la copia del destino cuando dejes de necesitarla; eliminar después el archivo en la nube no retira las copias exportadas.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de dosya para iPhone y Android que representan las dos formas nativas de elegir dónde guardar." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa el destino que indica el sistema: iOS y Android no tienen por qué mostrar los mismos controles. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

**Guardado en tu galería** indica que una foto o vídeo entró en la fototeca. **Guardado en tu móvil** confirma la escritura en una carpeta de Android. **Elige dónde guardarlo** y **Es demasiado grande para guardarlo directamente. Elige dónde guardarlo.** indican que aún debes elegir destino en el panel del sistema. El original en la nube de dosya sigue igual en todos los casos.

## Solución de problemas

**Guardar no está disponible.** El archivo es **Solo lectura** o tiene **bloqueo completo** sin desbloquear en este visor. El permiso del rol no determina si aparece el botón. Si al pulsar devuelve **You don't have download permission**, pide al propietario del espacio de trabajo o gestor de roles que conceda `download_files`; los permisos del dispositivo no cambian esa decisión.

**Denegaste el permiso de galería.** dosya indica «dosya necesita permiso para añadir fotos a tu galería.». Concede permiso para añadir fotos a la fototeca en los ajustes del móvil, vuelve a abrir el archivo y reintenta.

**Android indica «No se ha elegido ninguna carpeta.».** Cerraste el selector o no concediste acceso. Guarda de nuevo y elige una carpeta en la que puedas escribir, como Downloads, una tarjeta SD o un proveedor compatible.

**Ves «No se puede compartir desde este dispositivo».** El flujo no multimedia de iOS o la alternativa para archivos grandes de Android no puede abrir un destino del sistema. Actualiza el sistema o la aplicación, o usa otro dispositivo compatible.

**El archivo exportado no se actualiza después.** Es una copia independiente de ese momento. Guardar una versión más reciente de dosya crea otra copia; el archivo externo existente no se sincroniza.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Permisos del móvil](/account/mobile-permissions)
