---
{
  "articleId": "hc-rename-group",
  "locale": "es",
  "revision": 1,
  "title": "Renombra un grupo de organización",
  "summary": "Renombra un grupo personal en dosya Desktop sin perder los accesos a archivos ni carpetas y resuelve nombres vacíos, largos, falta de acceso o fallos al guardar.",
  "category": "files",
  "articleSlug": "rename-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado el 2026-10-14 con apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/mobile/src/groups/api.ts, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id].ts y apps/api/src/pages/api/groups/[id].unit.test.ts. No se renombró en producción.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "renombrar grupo",
    "favoritos y grupos",
    "ayuda de dosya",
    "almacenamiento en nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "1c0aa5f37e79914837af1afdc8f5d4b674bce53581525d2e1956b14c1d9f88fe"
}
---
Los grupos son accesos personales: solo el creador los ve aunque varios compartan espacio de trabajo. Renombrar cambia la etiqueta sin alterar los accesos a archivos ni carpetas.

El control actual está en **dosya para escritorio**. La barra web y **Mis grupos** del móvil crean, abren o borran grupos, pero no permiten renombrarlos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-group-workflow-map-2026-10-14.webp" alt="Renombrar grupo en dosya Desktop: Grupos, nombre en línea y marca para guardar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Renombra el mismo grupo personal y compara cantidad antes y después de guardar. <a class="workflow-map-full" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- En dosya Desktop, elige el espacio de trabajo correcto y **Grupos** en la barra lateral.
- Anota la cantidad: puede incluir archivos y carpetas de distintas ubicaciones del espacio.
- Tu cuenta debe seguir siendo miembro, acceder a la página Archivos y ser propietaria del grupo. Ser propietario del espacio o administrador no permite editar un grupo ajeno.

## Pasos

1. Busca la tarjeta y pulsa el lápiz: **Renombrar**.
2. Cambia el texto en el campo de nombre. Al enviarlo quita espacios exteriores.
3. Deja entre 1 y 100 caracteres recortados. La marca está desactivada si está vacío o tiene más de 100.
4. Pulsa la marca para guardar. Intro también envía valor no vacío; Esc o X cancela.
5. Espera a que se actualice la lista Grupos y revisa o reabre la tarjeta.

El servidor responde «Group name is required» al vacío y «Group name too long» a 101 caracteres. Grupo ausente, borrado o ajeno da «Group not found»; exmiembro recibe «Access denied». El aviso de escritorio muestra el mensaje del servidor y conserva edición para corregir.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Grupos para identificar grupo personal y comparar cantidad de accesos al renombrar." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Punto de color y cantidad identifican el mismo grupo personal tras cambiar nombre. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La tarjeta muestra el nombre nuevo recortado, sin cambiar color, cantidad, accesos de archivos/carpetas ni contenido almacenado. No mueve datos ni cambia acceso de nadie.

No hay historial de deshacer de nombres de grupo. Si guardaste otro, pulsa **Renombrar** y repón el texto previo.

## Solución de problemas

**No hay Renombrar.** Usa dosya Desktop: vistas de grupo web y móvil no lo ofrecen en versión revisada.

**Desapareció grupo.** Confirma el espacio de trabajo y cuenta con sesión. Son por usuario: otra cuenta muestra otra colección.

**Falló guardar y sigue nombre antiguo.** Corrige longitud o reintenta al volver la conexión. La API solo actualiza tras una solicitud correcta: un rechazo no renombra parcialmente el grupo.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Busca archivos](/files/search-files)
