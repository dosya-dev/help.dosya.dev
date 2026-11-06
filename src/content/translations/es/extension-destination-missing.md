---
{
  "articleId": "hc-extension-destination-missing",
  "locale": "es",
  "revision": 1,
  "title": "Recupera un destino que falta en la extensión",
  "summary": "Busca un destino válido revisando el acceso al espacio de trabajo, las carpetas ocultas y la caché de una hora sin perder lo guardado en cola.",
  "category": "extension",
  "articleSlug": "extension-destination-missing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/api/routes.ts, apps/api/src/pages/api/folders/tree.ts. No se probó en producción el comportamiento de «Recupera un destino que falta en la extensión»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "falta destino de extensión",
    "solución de problemas de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "aad889d7ce0322fdf8f168e03656eafde9efc9947f282ffa7212ddfa5f777d2a"
}
---
Un destino puede faltar por el espacio de trabajo elegido, la visibilidad de las carpetas, los permisos del rol o la caché de carpetas de una hora. El selector no tiene un control de actualización manual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" alt="Cuatro paneles: confirmar el espacio de trabajo, buscar carpetas permitidas, tener en cuenta la caché de una hora y probar el destino recuperado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa la visibilidad del espacio de trabajo y las carpetas, ten en cuenta la caché y verifica un guardado sin datos sensibles en el destino recuperado. <a class="workflow-map-full" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la fila de destino bajo **Saving to** y confirma el espacio de trabajo del diálogo **Choose a folder**.
2. Si hay más de un espacio de trabajo válido, cambia al previsto. Los de Vault se omiten deliberadamente porque la extensión excluye destinos cifrados.
3. Introduce el nombre exacto en **Search folders**. Un miembro restringido a una carpeta solo ve la rama asignada; las carpetas ocultas se omiten del resultado de la API.
4. Comprueba la misma cuenta en dosya si la carpeta sigue sin aparecer. El rol debe tener `access_files` y la carpeta debe ser visible dentro del ámbito del miembro en el espacio de trabajo.
5. Ten en cuenta la caché local de una hora. No hay botón **Refresh**. Cierra y abre el selector cuando caduque la caché, o usa **New folder here** si procede crear un destino, ya que esa acción invalida el árbol guardado.
6. Elige la fila recuperada y guarda una prueba sin datos sensibles. Confirma que su entrada completada en **Recent saves** nombra esa carpeta antes de usarla para contenido privado.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Autorización de la extensión de dosya que describe sus permisos limitados para guardar y crear carpetas." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>La autorización permite guardar y crear carpetas, pero su visibilidad sigue las reglas de pertenencia y acceso del espacio de trabajo. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Aparece una carpeta válida y pasa a ser el destino **Saving to**, o su ausencia se explica por la exclusión de Vault, el acceso del rol, la restricción a una carpeta, la ocultación o la caché de una hora.

No cierres sesión solo para actualizar el selector. Cerrar sesión borra los tokens, el destino, las carpetas recientes y en caché, los orígenes bloqueados y las filas y los datos binarios de capturas locales en cola. Los archivos ya subidos siguen en dosya.

## Guías relacionadas

- [Reconecta la extensión del navegador](/extension/extension-reconnect)
- [Revisa los permisos de la extensión](/extension/extension-permissions)
