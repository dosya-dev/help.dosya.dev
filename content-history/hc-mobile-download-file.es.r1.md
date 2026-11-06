---
{
  "articleId": "hc-mobile-download-file",
  "locale": "es",
  "revision": 1,
  "title": "Descarga un archivo de dosya en el móvil",
  "summary": "Descarga un archivo de la nube con dosya móvil, controla o cancela transferencias grandes y conoce los permisos, límites de caché, reintentos y destinos disponibles.",
  "category": "files",
  "articleSlug": "mobile-download-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerActions.tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/saveToDevice.ts, apps/api/src/lib/files/download-grant-core.ts y packages/test-harness/tests/roles-enforcement.int.test.ts. No se probó en producción en esta actualización. Comprobación puntual del error el 23/10/2026: apps/mobile/src/files/byteStore.ts:265,357 formatea common.error.downloadFailedStatus como La descarga ha fallado: 403 para HTTP 403; sin cambios en las afirmaciones sobre transferencias.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "descargar archivo en el móvil",
    "acciones de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cfccd8c9870543e6bb67c9c02402f0890119f3b29a0db26b291954509d61b93"
}
---
La acción **Descargar** del móvil descarga la versión actual de la nube en la caché local de dosya y pasa la copia al sistema para guardarla. No elimina ni traslada el archivo en la nube.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" alt="Visor de archivos de dosya móvil con los estados de descarga de Preparando a Guardado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El visor mantiene una transferencia por archivo y permite ver el progreso, cancelar y reintentar desde la misma acción. <a class="workflow-map-full" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre el archivo deseado desde **Archivos** y confirma el espacio de trabajo y la versión actual en el visor.
- El visor habilita **Descargar** según el bloqueo: **Solo lectura** lo desactiva y muestra «El propietario ha desactivado las descargas de este archivo. Puedes verlo y compartir un enlace, pero no guardar una copia.». Un archivo con **bloqueo completo** lo mantiene desactivado hasta obtener un token de desbloqueo vigente con su contraseña.
- La acción no comprueba antes el rol. Al pulsarla, la API de autorización de descarga exige acceso al archivo, pertenencia y respeto del límite de carpeta y, después, `download_files`; conserva el rechazo exacto **You don't have download permission**.
- Deja espacio para el archivo y otra copia de destino. La caché de archivos ordinarios de dosya tiene un límite de 1 GiB y elimina primero los menos usados recientemente; la copia exportada ocupa almacenamiento aparte.

## Pasos

1. En el visor, toca **Descargar**. La etiqueta pasa por **Preparando**, **Descargando**, **Guardando** y **Guardado**.
2. Si ocupa al menos 25 MiB, consulta los bytes transferidos, la velocidad media y el tiempo restante estimado. Los archivos más pequeños también muestran el indicador circular.
3. Toca la descarga activa para volver a mostrar el panel. Elige **Cancelar** para detener la transferencia nativa en curso.
4. Al llegar a la fase de guardado, completa la solicitud del sistema:
   - Las imágenes y vídeos solicitan permiso para añadir a la fototeca y se guardan en Photos o Gallery.
   - En Android, otros archivos de hasta 64 MiB inclusive abren un selector de carpeta y se escriben en la elegida.
   - En iOS, los archivos no multimedia abren el panel para compartir del sistema; elige **Save to Files**.
   - Los no multimedia de Android mayores de 64 MiB también usan el panel del sistema con transferencia en flujo, en vez de guardar todos los datos en memoria antes de escribirlos directamente en el destino.
5. Abre el resultado desde Photos, Gallery, Files, Downloads, la tarjeta SD o el proveedor elegido en el panel. Compara nombre y contenido con el archivo de dosya.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de disponibilidad de dosya móvil para las aplicaciones de iPhone y Android desde las que puedes descargar." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Android e iOS completan la misma descarga de la nube con distintos controles nativos de destino. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El móvil recibe una copia sin cifrar en la ubicación externa elegida. dosya conserva el objeto original en la nube, su historial de versiones, estado de uso compartido y almacenamiento del espacio de trabajo. La caché puede conservar una copia sin restricciones de la versión actual para abrirla más rápido, hasta que se elimine, se vacíe la caché o cierres sesión.

## Solución de problemas

**Descargar está atenuado.** El archivo es **Solo lectura** o tiene **bloqueo completo** sin token vigente. La falta de `download_files` no atenúa este control; al pulsarlo devuelve **You don't have download permission**. Pide al propietario del espacio de trabajo o al gestor de roles que cambie ese permiso.

**El progreso dice «Detenido en … · toca para reanudar».** Toca **Reintentar**. La interfaz conserva los bytes recibidos, pero continuar depende de la tarea nativa reanudable y la URL del servidor; verifica el archivo final sin dar por completa una copia parcial.

**Ves un rechazo de la API antes de recibir bytes.** La solicitud de URL conserva textos como **You don't have download permission**, **This file is locked. Enter the lock password to access it.** o **Invalid or expired unlock token. Please re-enter the password.** Corrige el rol o bloqueo indicado antes de reintentar.

**Ves «La descarga ha fallado: 403».** La transferencia nativa recibió HTTP 403 después de que dosya obtuviera una URL, por ejemplo porque la URL firmada era inválida o había caducado. No es el mensaje de falta de token o de permiso del rol. Actualiza el archivo para obtener otra URL y reinicia la descarga.

**No aparece ningún destino.** Si no eliges una carpeta en Android, aparece «No se ha elegido ninguna carpeta.». Si deniegas el acceso a la fototeca, aparece «dosya necesita permiso para añadir fotos a tu galería.». Concede el permiso en los ajustes del sistema o elige otra vía compatible.

**La transferencia indica Guardado, pero no encuentras el archivo.** Si se guarda en la galería, aparece **Guardado en tu galería**; en una carpeta de Android, **Guardado en tu móvil**; y si pasa al panel para compartir, **Elige dónde guardarlo**. En este último caso, debes elegir un destino en el panel del sistema para completar el guardado.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Permisos del móvil](/account/mobile-permissions)
