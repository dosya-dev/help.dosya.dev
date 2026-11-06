---
{
  "articleId": "hc-file-move-restricted-destination",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba el acceso antes de mover a una carpeta restringida",
  "summary": "Al mover un archivo, revisa el permiso de subida, el acceso a carpetas, la visibilidad del destino, los bloqueos, las copias de seguridad protegidas y los conflictos de nombre.",
  "category": "files",
  "articleSlug": "file-move-restricted-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/lib/repo/file-move.ts y apps/web/src/pages/files.tsx el 2026-10-14. No se cambiaron permisos en producción.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "destino restringido al mover archivo",
    "precauciones para mover y copiar archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "56034ee2efadb9c7022f6e1dd04940a1a72279f369b6927edb2deb7743e7fbcc"
}
---
Una carpeta de destino puede aparecer en el selector y fallar en la autorización final. Identifica la regla exacta antes de pedir más acceso al espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abrir el selector, revisar el rol y el acceso, probar un destino permitido y actualizar el listado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra cómo revisar los permisos antes de mover a un destino restringido. <a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Permiso necesario.** Mover archivos exige `upload_files`. La web suele ocultar **Mover a…** si falta; una solicitud directa puede devolver `You don't have permission to move files`.

## Pasos

1. Confirma que el origen sea visible y esté desbloqueado. Un bloqueo propio devuelve `This file is locked and cannot be moved`; uno de una carpeta superior, `This file is inside a locked folder. Unlock the folder to move it.`
2. Abre **Mover a…** y elige un destino del mismo espacio de trabajo. Aparecer en el selector no garantiza la autorización final.
3. Si el miembro tiene acceso limitado a una carpeta, el origen y el destino deben estar dentro de su carpeta de referencia. La API puede devolver `This file is outside the folder you're confined to` o `You cannot move a file outside the folder you're confined to`.
4. Confirma que el destino aún exista, sea visible y esté desbloqueado. Las respuestas son `Target folder not found` y `Target folder is locked`.
5. Busca un archivo con el mismo nombre: el conflicto devuelve `A file with this name already exists in the target folder`, sin sobrescribir.
6. Vuelve a intentarlo con un destino permitido y confirma que el mismo ID aparezca allí y ya no esté en la carpeta de origen.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Mover a carpeta con Raíz, Projects, Brand assets, Client contracts, Cancelar y Mover." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>El árbol muestra destinos candidatos: tras elegir, la API aún comprueba la restricción de carpetas, la visibilidad y el bloqueo. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Carpetas de copia protegida.** Una copia de seguridad de WordPress activa no puede ser el origen ni el destino de un movimiento mientras siga protegida. Elige una carpeta normal del espacio de trabajo o sigue el procedimiento compatible de la copia sin eludir la protección.

**Qué cambia si falla.** El rechazo conserva la referencia de carpeta, los bytes, las versiones y la asignación de almacenamiento. La web dice **No se pudo mover — No se pudo mover el archivo.**: revisa el rol, el ámbito, el bloqueo, el destino y el conflicto de nombre aunque no muestre el detalle de la API.

**Pide ayuda.** Facilita los ID del archivo y de las carpetas de origen y destino previsto, el espacio de trabajo activo y la respuesta exacta de la API si existe. No compartas credenciales de bloqueo ni secretos de recuperación.

## Resultado esperado

El destino autorizado acepta el ID existente y la carpeta antigua deja de mostrarlo. El rechazo no crea una copia parcial: el archivo se conserva en la ruta original.

## Guías relacionadas

- [Revisa permisos y ubicación al mover archivos](/files/move-and-rename)
- [Usa Copiar solo si necesitas un segundo objeto](/files/copy-file)
