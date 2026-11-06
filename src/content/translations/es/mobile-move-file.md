---
{
  "articleId": "hc-mobile-move-file",
  "locale": "es",
  "revision": 1,
  "title": "Mueve un archivo en el móvil",
  "summary": "Mueve un archivo de la nube a una carpeta visible de su espacio de trabajo, resuelve errores de acceso, bloqueo o nombres iguales y confirma que solo cambian metadatos.",
  "category": "files",
  "articleSlug": "mobile-move-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/app/pick-destination.tsx, src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts y apps/api/src/pages/api/files/[id]/move.ts, y pruebas de controles de acceso. La guía revisada está pendiente de publicación en producción.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mover archivo en el móvil",
    "acciones de archivos en el móvil",
    "mover archivo en la nube",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "f20737d1b506147608771fee977aec1bd3b829ed443a8eb264d079b0ab65befe"
}
---
Mover traslada un archivo guardado entre carpetas de su espacio de trabajo actual. Cambia metadatos de la nube sin descargar ni duplicar bytes; el selector móvil no permite transferir un objeto a otro espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" alt="Flujo para mover archivos en el móvil: acciones de origen, navegación solo por carpetas y comprobaciones de destino en el servidor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recorre las carpetas del espacio de trabajo actual, elige el directorio mostrado y deja que la API valide origen y destino. <a class="workflow-map-full" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos**, elige el espacio de trabajo correcto y localiza el objeto que quieres mover.
2. Abre sus acciones y pulsa **Mover**. Se muestra si los permisos cargados del rol incluyen `upload_files`; la API comprueba de nuevo ese permiso al enviar.
3. En **Mover a…**, toca carpetas para entrar. El selector solo muestra subcarpetas, por nombre; **Sin subcarpetas** indica que el directorio mostrado no tiene carpetas hijas visibles, pero puedes seleccionarlo.
4. Pulsa **Mover aquí** para usar el directorio mostrado. En el nivel superior, es la raíz del espacio de trabajo.
5. Espera **Movido**. Se cierra el selector y se actualizan las consultas de archivos. Abre el destino y confirma que ya no esté en su carpeta anterior.

El selector usa el espacio de trabajo activo sin destinos en otros. Los miembros limitados a una carpeta solo pueden explorar y mover dentro de ella. Elegir la raíz devuelve **You cannot move a file outside the folder you're confined to**; elegir un archivo de origen fuera del límite devuelve **This file is outside the folder you're confined to**.

Otros rechazos exactos indican qué control impide el cambio:

- **You don't have permission to move files** indica que al rol le falta `upload_files`.
- **This file is locked and cannot be moved** protege un origen bloqueado.
- **This file is inside a locked folder. Unlock the folder to move it.** se aplica a una carpeta antecesora bloqueada.
- **Target folder not found** indica un destino inexistente u oculto.
- **Target folder is locked** impide escribir en él.
- **File is already in this folder** rechaza mover al mismo sitio.
- **A file with this name already exists in the target folder** impide usar un nombre ya existente; el móvil no renombra el archivo automáticamente.

Un bloqueo vigente de copia de seguridad de WordPress también puede rechazar origen o destino e indica hasta qué hora UTC está protegido. El aviso de error viene del servidor, el selector sigue abierto y no se aplica un movimiento parcial.

Si se mueve con éxito, la API cambia la referencia de carpeta, invalida los listados e instantáneas de sincronización de origen y destino y registra `file_moved`. Se conservan ID, bytes e historial de versiones. El estado de la nube se comparte al instante; no hay botón propio para deshacer. Si te equivocaste de destino, mueve el archivo de vuelta.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de descarga para iPhone y Android y el selector nativo de destino de archivos de la nube." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa el cliente móvil actual para acceder al selector **Move to…**, que solo muestra carpetas, descrito arriba. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Tras actualizar, el objeto existente aparece una sola vez en la carpeta elegida y desaparece del listado de origen. No se crea una copia en el dispositivo ni debería aumentar el uso de almacenamiento del espacio de trabajo solo por moverlo.

Si persiste un error, resuelve la condición indicada de rol, límite de carpeta, bloqueo, destino o nombre antes de reintentar. Cambiar el espacio de trabajo en la cabecera cambia lo que muestra Archivos, pero no convierte Mover en una transferencia entre espacios de trabajo.

## Guías relacionadas

- [Localiza archivos guardados desde el móvil](/files/mobile-browse-files)
- [Entiende los controles de acceso del móvil](/account/mobile-permissions)
