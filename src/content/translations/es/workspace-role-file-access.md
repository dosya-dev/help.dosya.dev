---
{
  "articleId": "hc-workspace-role-file-access",
  "locale": "es",
  "revision": 1,
  "title": "Concede acceso a archivos en un rol personalizado",
  "summary": "Configura permisos de archivos, carpetas y páginas en un rol personalizado. Prueba la navegación, subida, descarga, cambio de nombre y eliminación sin dar acceso excesivo.",
  "category": "workspaces",
  "articleSlug": "workspace-role-file-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/web/src/pages/role-create.tsx, apps/api/src/lib/permissions.ts, apps/web/src/hooks/use-files-listing.ts, packages/test-harness/tests/files.int.test.ts y packages/test-harness/tests/folders-crud.int.test.ts. No se cambió ningún rol de producción.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "acceso a archivos por rol del espacio de trabajo",
    "roles personalizados del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fd63c9b6e5d00a380a55d8add2f2a1e8c9677271d6acc0f377c8616763a727b"
}
---
El acceso a archivos combina permisos para abrir páginas y realizar acciones. **Acceder a Archivos** abre el explorador, sin permitir automáticamente subir, descargar, renombrar, crear carpetas ni eliminar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" alt="Rol de acceso a archivos en cuatro pasos: página, operaciones de archivos y carpetas, eliminación propia o general y prueba de una acción no concedida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Concede expresamente la página de exploración y cada operación necesaria. Prueba después los límites destructivos con contenido prescindible. <a class="workflow-map-full" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Quien edita necesita **Gestionar roles** y solo puede activar permisos que ya tiene.
- Usa un miembro de prueba y un árbol de archivos prescindible. Las carpetas de referencia, los elementos ocultos, los bloqueos y las condiciones del rol siguen aplicándose.
- Separa expresamente **Eliminar archivos propios** y **Eliminar cualquier archivo**.

## Pasos

1. Abre el rol personalizado en **Editar rol personalizado** y baja hasta **Archivos**, **Carpetas** y **Acceso a páginas**.
2. Activa **Acceder a Archivos** si el miembro debe explorar la página de archivos.
3. Elige entre **Subir archivos**, **Descargar archivos**, **Renombrar archivos**, **Crear carpetas** y **Renombrar carpetas** según el trabajo.
4. Activa **Eliminar archivos propios** solo para contenido propio, o **Eliminar cualquier archivo** solo para quien deba limpiar contenido de otros.
5. Selecciona **Guardar cambios**, espera a **Rol actualizado** y recarga la sesión de un miembro de prueba tras actualizarse las cachés.
6. Prueba la navegación y cada operación prevista. Intenta una acción no concedida con contenido prescindible para comprobar el rechazo.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referencia de «Concede acceso a archivos en un rol personalizado»: editor de dosya con permisos del espacio de trabajo antes de asignarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Concede acceso a archivos en un rol personalizado»: editor de dosya con permisos del espacio de trabajo antes de asignarlo. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Controles independientes

**Acceder a Subidas** controla por separado la página de subidas. **Bloquear archivos y carpetas** y **Ocultar archivos y carpetas** son facultades administrativas que no se obtienen al explorar archivos. Para los protocolos también hacen falta **Usar WebDAV**, **Usar la pasarela S3** o **Acceso SFTP**.

Editar un rol compartido afecta a todos sus miembros actuales. Quitar un permiso no revierte los archivos ya subidos, renombrados, compartidos o enviados a la papelera.

## Resultado esperado

El miembro solo entra en las páginas previstas y realiza las operaciones de archivos y carpetas elegidas. Los controles destructivos o administrativos restantes no aparecen o se rechazan.

## Solución de problemas

**Archivos no está disponible.** Activa **Acceder a Archivos** además de los permisos de acciones necesarios.

**Subir archivos no evita el rechazo.** Revisa **Acceder a Subidas** en la web, cuota del espacio de trabajo, política de archivos, límites del rol y alcance de carpetas.

**Solo se eliminan algunos elementos.** **Eliminar archivos propios** depende de quién los subió. Usa **Eliminar cualquier archivo** solo si necesitas eliminar contenido de otros.

## Guías relacionadas

- [Entiende los roles](/workspaces/roles)
- [Cambia el rol de un miembro](/workspaces/workspace-change-role)
