---
{
  "articleId": "hc-remove-favourite",
  "locale": "es",
  "revision": 1,
  "title": "Quita un elemento de Favoritos",
  "summary": "Quita el acceso personal a un archivo sin mover ni borrar el original. Confirma la barra lateral y estado del archivo conservado.",
  "category": "files",
  "articleSlug": "remove-favourite",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 en apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/player/useFavourite.ts, apps/mobile/src/files/mutations.ts y apps/api/src/pages/api/favourites.ts. No se probó eliminación en producción a propósito.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "quitar favorito",
    "favoritos y grupos",
    "ayuda de dosya",
    "almacenamiento en nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4675f4ad802a4bd037822ab603b0dfca129e93ac86525afa4522818c100a415d"
}
---
Quitar un favorito borra solo tu fila de acceso. No envía el archivo original a Papelera, quita versiones, revoca enlaces ni afecta a la lista de otro miembro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" alt="Quitar favorito desde X lateral o estrella rellena hasta original intacto en Archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quita el acceso personal y vuelve a la carpeta original para comprobar que se conserva el archivo. <a class="workflow-map-full" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Anota la carpeta y el nombre originales para distinguir quitar acceso de borrar contenido.
- En web, despliega **Favoritos**. La X aparece al pasar el puntero por la fila y dice **Quitar de favoritos**.
- Menú de archivo puede decir **Quitar de favoritos**; estrellas de cuadrícula y visor, **Quitar de favoritos**. Quitan la misma fila por usuario.

## Pasos

1. Elige un control:
   - Pasa el puntero por el favorito de la barra lateral y pulsa X.
   - En el menú del archivo, elige **Quitar de favoritos**.
   - Pulsa la estrella rellena **Quitar de favoritos** en la cuadrícula o el visor.
   - En el reproductor móvil, elige **Quitar de favoritos**.
2. Espera. La web solo se actualiza si la solicitud tiene éxito; el reproductor móvil retira el favorito de la caché al instante y lo restaura si falla. El error varía según el control: anota si has usado X o la estrella o el menú.
3. Actualiza o vuelve a abrir Favoritos y confirma que ya no aparezca.
4. Abre el archivo en la carpeta anotada y comprueba el nombre, el tamaño, la versión actual y los comentarios.

El punto de conexión para quitar acceso es idempotente: si ya falta, aún devuelve éxito sin registrar evento engañoso. No quita favoritos de otra cuenta: siempre vincula al usuario con sesión.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Favoritos y organización de Archivos para comparar acceso quitado con archivo original conservado." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Desaparece de la navegación personal, pero el archivo original sigue en su ruta normal. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

No figura en Favoritos y el archivo sigue en la carpeta original. No cambian almacenamiento ni permisos del espacio de trabajo.

No hay efecto destructivo que deshacer. Para volver, abre el archivo original y usa **Añadir a favoritos**.

## Solución de problemas

**No se ve X.** Pasa el puntero por el favorito o usa la estrella rellena del archivo.

**X dice «No se pudo quitar».** Detalle: **No se pudo quitar de favoritos.** Sigue en la barra: recupera la conexión y reintenta esa X.

**Estrella de cuadrícula, menú o visor dice «Algo ha salido mal.»** Detalle: **No se han podido actualizar los favoritos.** Sigue marcada. Reintenta al volver la conexión; **Eliminar** es otra acción sobre contenido.

**Desapareció antes de quitarlo.** Regla de ocultación o antecesor con bloqueo completo sin abrir puede filtrarlo. Busca el archivo por una ruta permitida o recupera el acceso antes de cambiar la fila guardada.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Busca archivos](/files/search-files)
