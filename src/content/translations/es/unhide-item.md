---
{
  "articleId": "hc-unhide-item",
  "locale": "es",
  "revision": 1,
  "title": "Vuelve a mostrar un elemento oculto",
  "summary": "Elige Visible en archivos o carpetas ocultos, conserva los demás controles y comprueba si una regla superior aún los oculta a los miembros.",
  "category": "files",
  "articleSlug": "unhide-item",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14: apps/web/src/pages/files.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/files/[id]/hide.ts, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts y apps/api/src/lib/repo/types.ts. Verificadas etiquetas Mostrar/Visible/Aplicar, permiso hide_files, errores y avisos exactos, borrado atómico de reglas, máximo de 200 destinos, visibilidad privilegiada y ocultación heredada. Solo código y pruebas locales; no se cambiaron reglas de producción.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "volver a mostrar elemento",
    "protección de archivos y carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "349ab1cce50d273cc527dc44b6b838ed4d404e0f5bb0e9e6de8a86e40ca027e0"
}
---
Mostrar borra el modo de ocultación y las reglas de público propios del elemento. No concede pertenencia al espacio de trabajo, ni amplía la rama de un miembro confinado, ni quita bloqueos ni anula una carpeta superior oculta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unhide-item-workflow-map-2026-10-14.webp" alt="Volver a mostrar: menú del elemento, opción Visible, botón Aplicar y comprobación aparte con el miembro afectado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quita la regla propia con **Visible** y comprueba el resultado efectivo con una cuenta que realmente estuviera excluida. <a class="workflow-map-full" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión con **Ocultar archivos y carpetas**. Ese permiso también concede visibilidad privilegiada: permite ver ocultos que los miembros normales no ven.
2. En **Archivos**, haz clic derecho en el archivo o la carpeta y elige **Mostrar**. El título sigue siendo **Ocultar archivo** u **Ocultar carpeta**: el mismo editor permite ocultar y volver a mostrar.
3. Revisa la opción activa: **Oculto para todo el mundo**, **Oculto para personas concretas** o **Oculto para roles concretos**. Las variantes de usuarios y roles muestran los destinos actuales.
4. Elige **Visible**, descrito como **Todo el mundo puede ver esto**, y pulsa **Aplicar**. El servidor guarda `hidden_mode: none`, borra la marca de ocultación, quién la puso y cuándo, y las reglas de destino, todo en la misma operación.
5. Espera el éxito. La web indica **Archivo visible** y **Este archivo ahora es visible para todo el mundo.** incluso si era una carpeta: confirma el cambio de visibilidad, no un cambio de tipo.
6. Actualiza la carpeta contenedora como el miembro antes afectado. La fila solo debe aparecer si además tiene acceso normal al espacio de trabajo, el rol y la carpeta.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Referencia de protección de dosya para distinguir visibilidad y los controles independientes Desbloqueado, Solo lectura y Contraseña." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Visibilidad y bloqueo son independientes: mostrar conserva cualquier protección **View only** o **Password**. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si sigue sin aparecer, revisa todas las carpetas superiores. Su ocultación sigue filtrando al hijo aunque este pase a **Visible**. Comprueba además que el miembro de prueba no esté confinado a otra raíz y tenga **Acceder a Archivos** en su rol.

Sin **Ocultar archivos y carpetas**, la API devuelve `You don't have permission to hide files` para archivos o `You don't have permission to hide folders` para carpetas. Si el destino está oculto para el solicitante, responde `File not found` o `Folder not found` antes de revelar el permiso. `Access denied` indica que esa cuenta no es miembro del espacio de trabajo.

Si editas una regla dirigida en vez de quitarla, la interfaz exige al menos un usuario o rol e impide ocultarte a ti o a tu rol. Los mensajes de la API son `You must select at least one user` y `You must select at least one role`; el repositorio conserva hasta 200 destinos. Tenlo en cuenta para limitar una regla en vez de mostrar el elemento por completo.

Puedes volver a ocultar con otra regla, pero el aumento de visibilidad afecta a todos los miembros antes excluidos que tengan los demás permisos. Confirma el público antes de **Aplicar**, sobre todo en carpetas cuyos descendientes heredan la visibilidad.

## Resultado esperado

El elemento no tiene regla directa de ocultación ni los destinos anteriores. Los miembros aptos pueden verlo en la lista tras actualizar. Las reglas superiores, los bloqueos, los límites de pertenencia y las restricciones de rol siguen controlando el acceso.

## Guías relacionadas

- [Bloquea y oculta archivos](/files/lock-and-hide)
- [Políticas del espacio de trabajo](/workspaces/policies)
