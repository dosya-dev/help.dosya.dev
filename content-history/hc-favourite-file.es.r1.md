---
{
  "articleId": "hc-favourite-file",
  "locale": "es",
  "revision": 1,
  "title": "Añade un archivo a Favoritos",
  "summary": "Añade un acceso a un archivo desde Archivos, conoce visibilidad y reglas del espacio de trabajo y resuelve si no cambian la estrella o la lista de favoritos.",
  "category": "files",
  "articleSlug": "favourite-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 2026-10-14 con apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/files/FileActionsSheet.tsx, apps/mobile/src/files/mutationHooks.ts, apps/api/src/pages/api/favourites.ts y apps/api/src/pages/api/favourites.unit.test.ts. No se añadió favorito por servicio de producción.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "archivo favorito",
    "favoritos y grupos",
    "ayuda de dosya",
    "almacenamiento en nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f27526bb4c2e639856b3f79965dfc47634b7e889383120035fb4a0f48cf97"
}
---
Un favorito es un acceso personal a un archivo existente en la nube. No ocupa almacenamiento extra, mueve archivo ni se comparte con otros miembros del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-file-workflow-map-2026-10-14.webp" alt="Favorito de archivo: menú Archivos, Añadir a favoritos, estrella rellena y acceso en barra lateral." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Añádelo desde el archivo y confirma estrella rellena y entrada personal en barra lateral. <a class="workflow-map-full" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Elige el espacio de trabajo previsto y abre **Archivos**.
- El rol necesita **Acceder a Archivos**. No admite miembros limitados a una carpeta; rechaza clave de API fijada a otro espacio de trabajo.
- Busca un archivo activo visible. Oculto a ti da «File not found»; bajo carpeta de bloqueo completo sin abrir, «folder_locked».

## Pasos

1. En la web, abre el menú de acciones y elige **Añadir a favoritos**. También hay estrella en tarjeta de cuadrícula y visor completo.
2. En móvil, abre acciones del archivo y pulsa **Añadir a favoritos**. El reproductor de audio usa etiqueta accesible **Añadir a favoritos** para el mismo acceso.
3. Espera. La web rellena la estrella solo cuando el servidor acepta el cambio; móvil actualiza consultas Archivos y Favoritos tras éxito.
4. En la barra izquierda de la web, despliega **Favoritos** y busca nombre. En móvil, abre **Ajustes → Favoritos**.
5. Abre la entrada y confirma el mismo ID de archivo, nombre y ubicación del espacio de trabajo.

La API permite una fila favorita por usuario y archivo. Duplicar da «Already in favourites», estado 409. Tras el éxito, el cliente normal cambia a quitar para evitar una segunda adición ordinaria.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Barra de organización de Archivos con archivo marcado bajo Favoritos personales." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>El favorito abre el archivo original, no una copia ni una ubicación nueva de almacenamiento. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El archivo tiene estrella rellena y aparece en Favoritos personales. No cambian carpeta, bytes, versiones, estado compartido, comentarios ni uso de almacenamiento.

Si el archivo se oculta a ti o queda bajo carpeta de bloqueo completo sin desbloquear, filtra el acceso de la lista sin borrar la fila de favoritos. Puede reaparecer al recuperar acceso.

## Solución de problemas

**Falta estrella.** Abre un archivo activo, no carpeta ni elemento de Papelera. El flujo web revisado ofrece favoritos de archivos.

**Aviso «No se han podido actualizar los favoritos.»** La web conserva el estado anterior. Comprueba conexión, pertenencia al espacio de trabajo, acceso a Archivos y bloqueo de carpeta superior; reintenta una vez.

**No cambia barra lateral.** Actualiza Archivos o sal y vuelve al espacio de trabajo. Página y barra guardan estado separado y se sincronizan tras éxito.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Busca archivos](/files/search-files)
