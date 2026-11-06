---
{
  "articleId": "hc-create-folder",
  "locale": "es",
  "revision": 1,
  "title": "Crea una carpeta en el espacio de trabajo correcto",
  "summary": "Crea una carpeta o una ruta anidada en el espacio de trabajo correcto de dosya, respetando límites de nombres y ubicaciones bloqueadas, ocultas o restringidas.",
  "category": "files",
  "articleSlug": "create-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/index.ts y packages/shared/src/validation/policy.ts. No se probó comportamiento de producción al actualizar documentación. Revisión concreta el 2026-10-23: handleCreateFolder de apps/web/src/pages/files.tsx actualiza listado actual al crear, sin abrir hoja automáticamente; al añadir al grupo usa ID de hoja devuelto incluso en rutas anidadas. Confirmada creación anidada en apps/api/src/pages/api/folders/index.ts. Se conserva fecha de revisión completa original; sin acciones en producción.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "crear carpeta",
    "gestión de carpetas",
    "ayuda de dosya",
    "almacenamiento en nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "a53654e2124088e061e5ce60de52fbdab9087e2511b34ee4391278ecdbe667f8"
}
---
**Crear carpeta** crea una carpeta o varios niveles de una vez. El espacio de trabajo activo y la carpeta actual determinan dónde se añade el primer tramo ausente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/create-folder-workflow-map-2026-10-14.webp" alt="Diálogo Crear carpeta con ruta anidada Projects Q2 Designs bajo la ruta de navegación actual." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El campo interpreta barras como ruta y solo crea tramos que no existan. <a class="workflow-map-full" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Elige el espacio de trabajo y abre la carpeta superior. Crear en raíz con restricción de carpetas redirige a la carpeta de referencia de la pertenencia del miembro.
- Tu rol necesita `create_folders`; si no lo tienes, la web y el móvil ocultan **Crear carpeta** o la API da **You don’t have permission to create folders**.
- Ruta completa: hasta 500 caracteres. Cada tramo conservado: hasta 100; no puede ser `.`, `..` ni tener controles. Ignora tramos vacíos entre separadores.
- `/` y `\` separan niveles. `Projects/Q2/Designs`, por ejemplo, crea hasta tres carpetas anidadas.

## Pasos

1. En **Archivos**, verifica el selector de espacio de trabajo y ruta; pulsa **Crear carpeta**.
2. En **Crear carpeta**, escribe el nombre o la ruta anidada. La web sugiere **p. ej., Recursos de marca o Proyectos/T2/Diseños**.
3. Pulsa **Crear** o Intro. Recorre desde la carpeta actual, reutiliza tramos activos y crea los ausentes.
4. Espera **Carpeta creada**. En vista de grupo empieza en raíz del espacio; añade la carpeta final devuelta al grupo si el paso separado funciona. Con ruta anidada, puede quedar varios niveles debajo.
5. Abre la carpeta final devuelta y comprueba la ruta. Verifica cada nivel intermedio una vez.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Jerarquía de carpetas para confirmar padre y niveles anidados tras crear." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Ruta y árbol confirman dónde empezó el primer tramo y qué carpeta final se devolvió. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La carpeta final existe bajo el padre previsto: ábrela siguiendo la jerarquía. Los tramos y contenidos previos no cambian. Las carpetas superiores nuevas contienen las subcarpetas pedidas; la hoja nueva aún no tiene archivos. Repetir la misma ruta completa puede dar `created_count: 0` y devolver la carpeta final existente sin duplicar.

## Solución de problemas

- **«Ruta demasiado larga (máx. 500 caracteres).»** Acorta la ruta completa, incluidos separadores.
- **«El nombre de la carpeta «…» es demasiado largo (máx. 100 caracteres).»** o **«El nombre de la carpeta «…» contiene caracteres no válidos.»** Corrige el tramo indicado y repite.
- **«Parent folder not found.»** Se eliminó o dejó de estar disponible. Vuelve a una ruta activa y reabre.
- **Pide desbloquear o da `folder_locked`.** Desbloquea la cadena de carpetas superiores. Crear dentro de bloqueo completo exige desbloqueo válido.
- **Existe, pero falta en grupo.** Crear funcionó aunque fallara añadir al grupo. Sigue ruta desde raíz del espacio de trabajo a la carpeta final devuelta y añádela al grupo otra vez.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
