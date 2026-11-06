---
{
  "articleId": "hc-upload-destination-locked",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve una subida bloqueada por el destino",
  "summary": "Revisa el bloqueo del destino y las restricciones del rol, elige una carpeta con acceso de escritura y vuelve a iniciar la subida afectada.",
  "category": "uploading",
  "articleSlug": "upload-destination-locked",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026 con apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/api/error-copy.ts y pruebas locales específicas. El mapa ilustra las ramas de recuperación del bloqueo verificadas en el código, con detalles de archivos ficticios.",
  "related": [
    "hc-failed-upload",
    "hc-lock-folder",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "destino de subida bloqueado",
    "permiso de subida denegado",
    "carpeta en la nube con escritura",
    "acceso a carpeta para subir",
    "almacenamiento en la nube de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e1283a017d6b748f490fdae56f8f2b42c30aad4022e50099539bb1010aa2a96"
}
---
Una subida no puede añadir contenido dentro de un **bloqueo completo** de su carpeta de destino ni de una antecesora. La web muestra el código `folder_locked` del servidor como **Esta carpeta está bloqueada. Introduce su contraseña para abrirla.** Un bloqueo **Solo lectura** controla la descarga y no bloquea por sí solo una subida nueva.

La fila fallida conserva el espacio de trabajo y la carpeta elegidos al crearla. **Reintentar** usa ese mismo destino; cambiar **Opciones de subida → Carpeta** afecta a los archivos que añadas después. Decide si desbloquear la ruta original o crear otra fila para una carpeta con escritura.

## Antes de empezar

- Conserva el archivo de origen disponible en esta pestaña. Tras recargar, una fila fallida no puede reintentarse hasta volver a elegir el original.
- Confirma el espacio de trabajo activo y despliega la lista o abre **Subidas → Cola de subida**.
- Lee todo el mensaje de la carpeta antes de cambiar accesos. **Destination folder not found**, **This folder is outside the folder you're confined to** y un error de permisos del rol requieren soluciones distintas.

## Pasos: resolver una subida bloqueada por el destino

1. Busca el nombre fallido y anota el destino de su fila. No la quites hasta registrar el error.
2. Abre **Archivos** y ve a esa carpeta. Si una antecesora tiene bloqueo completo, la página muestra un campo de contraseña y **Desbloquear**. Ese acceso dura **una hora** para tu cuenta.
3. Introduce la contraseña de la carpeta. Desbloquear la sesión de otro miembro no desbloquea la tuya; si caduca el acceso, debes renovarlo.
4. Vuelve a la fila existente y elige **Reintentar** mientras la pestaña conserve los bytes originales. Desbloquear correctamente permite mantener el destino original.
5. Si no debes desbloquear esa zona, abre **Subidas**, elige un destino permitido en **Opciones de subida → Carpeta** y selecciona de nuevo el original. Se crea otra fila.
6. Espera a **Hecho**, elige **Abrir en Archivos** y verifica carpeta, nombre y tamaño finales.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" alt="Mapa de recuperación de subida en cuatro pasos: anotar la carpeta fallida, desbloquear su antecesora o elegir otro destino con escritura, reintentar y verificar el archivo completado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anota la carpeta afectada, desbloquea su antecesora protegida o elige un destino con escritura y verifica el archivo completado en Archivos. <a class="workflow-map-full" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Comprobación de seguridad.** El nuevo destino puede contener ya el mismo nombre. dosya puede tratar la subida como otra versión. Revisa el destino antes de iniciar la nueva fila.

## Resultado esperado

La fila prevista llega a **Hecho** en una carpeta donde tu cuenta puede escribir. Puedes quitar la otra fila fallida tras verificar el resultado guardado. Borrar el historial de la cola no elimina un archivo en la nube.

## Límites y detalles importantes

- Un bloqueo completo de carpeta cierra toda su rama, incluidas subcarpetas que no tengan bloqueo propio. Desbloquear la antecesora para tu cuenta permite subir hasta que caduque el acceso de una hora.
- Una carpeta ausente u oculta devuelve deliberadamente **Destination folder not found**. Pide a un administrador que confirme la ruta en vez de adivinar si existe una carpeta oculta.
- Los miembros restringidos a una carpeta solo pueden subir dentro de su raíz asignada. El rechazo exacto es **This folder is outside the folder you're confined to**.
- Abrir la página exige **Acceder a Subidas**; enviar un archivo exige **Subir archivos**. Si falta este último, aparece **Tu rol no permite subir archivos**.
- Cambiar un bloqueo exige el permiso de bloqueo del rol. Un miembro que solo conoce la contraseña puede desbloquear temporalmente sin quitar la configuración de bloqueo.

## Solución de problemas

**La carpeta se abre, pero Reintentar sigue diciendo que está bloqueada.** Confirma que desbloqueaste la antecesora con la cuenta de la fila. Si hay varias antecesoras protegidas, abre cada carpeta necesaria antes de reintentar.

**Reintentar devuelve el mismo error de destino.** La fila sigue apuntando a la carpeta original. Quítala, elige un destino con escritura en **Opciones de subida** y añade el archivo de origen como otra subida.

**La fila sigue tras recargar y Reintentar está desactivado.** El navegador ya no tiene los bytes locales. Si está **Interrumpido**, usa **Reanudar** y elige el archivo con el mismo nombre y tamaño en bytes. Si no, quítala y crea otra fila.

**El error indica Destination folder not found.** La carpeta se eliminó, está oculta para tu rol o ya no es accesible. Elige una visible; reintentar no repara esa referencia.

**La página indica que tu rol no permite subir.** Pide **Subir archivos** a quien gestione los roles. Una carpeta desbloqueada también exige ese permiso del espacio de trabajo.

## Guías relacionadas

- [Soluciona una subida con error](/troubleshooting/failed-upload)
- [Bloquea una carpeta con contraseña](/files/lock-folder)
- [Restringe un miembro del espacio de trabajo a una carpeta](/workspaces/folder-access)
