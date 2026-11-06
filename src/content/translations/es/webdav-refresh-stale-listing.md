---
{
  "articleId": "hc-webdav-refresh-stale-listing",
  "locale": "es",
  "revision": 1,
  "title": "Actualiza el listado desfasado de una carpeta WebDAV",
  "summary": "Actualiza una carpeta WebDAV de dosya tras cambios desde otro cliente. Ten en cuenta que la caché caduca a los 60 segundos e identifica listados grandes incompletos.",
  "category": "integrations",
  "articleSlug": "webdav-refresh-stale-listing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/views.ts y apps/api/src/pages/webdav/[...path].ts. No se midió ninguna caché de directorios de producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "actualizar listado WebDAV desfasado",
    "fiabilidad de conexión WebDAV",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0520d7744c32cfc3219f4eaa2b981c6d2aa9d1ba5757f1c4f808f3fe3a73fe4"
}
---
dosya invalida las cachés de directorios WebDAV tras las modificaciones admitidas. Si falta una invalidación, el tope de 60 segundos del servidor limita el desfase del listado de hijos directos. El cliente de escritorio puede guardar su caché más tiempo. Actualiza la carpeta exacta y compárala con Archivos de dosya antes de volver a montarla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" alt="Cuatro pasos: confirma el elemento en Archivos de dosya, abre su carpeta en All, espera 60 segundos y comprueba si PROPFIND limita el listado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: confirma el elemento en Archivos de dosya, abre su carpeta en All, espera 60 segundos y comprueba si PROPFIND limita el listado. <a class="workflow-map-full" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Un acierto de caché puede conservar una entrada antigua hasta su caducidad. Que falte un elemento no siempre es un problema de permisos. El contenido oculto no aparece para quien no tiene acceso. Las vistas inteligentes planas pueden cambiar sin que cambie la ubicación real del archivo en **All**.

## Pasos

1. En **Archivos** de dosya, confirma espacio de trabajo, carpeta real, nombre exacto y si se creó, renombró, movió, sustituyó, envió a la papelera o restauró el elemento. Usa esa vista del navegador como referencia para esta comprobación.
2. En el cliente WebDAV, ve a la carpeta correspondiente en **All** o dentro de la raíz restringida. No compares una carpeta del árbol real con **Documents**, **Images**, **Shared** ni otra vista plana.
3. Usa el comando de actualizar o recargar del cliente en esa carpeta. Sal de ella y vuelve a abrirla. Una escritura WebDAV correcta suele invalidar los listados de origen y destino de inmediato.
4. Si sigue el listado antiguo, espera al menos 60 segundos y actualiza. La caché de lectura del servidor de dosya usa esa caducidad fija en directorios con hasta 1.000 hijos directos. Las carpetas mayores se sirven sin esa caché.
5. Solo tras la segunda actualización y sin escrituras activas, desconecta y vuelve a montar. Abre la misma ruta y compara nombre y tamaño con el navegador.
6. Si faltan entradas, prueba el acceso directo a una ruta conocida y captura la respuesta PROPFIND. Un listado Depth:1 admite hasta 25.000 elementos visibles e indica `X-Dosya-Truncated: returned/total`. Actualizar no muestra entradas más allá de ese máximo.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página WebDAV de dosya con la URL de conexión etiquetada y la etapa de exploración que se actualiza en esta guía." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página WebDAV de dosya con la URL de conexión etiquetada y la etapa de exploración que se actualiza en esta guía. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Resource not found** puede indicar una ruta ausente u oculta. Una clave con carpeta de referencia solo muestra su rama. Enviar esa carpeta a la papelera hace que el montaje rechace el acceso. No uses una clave más amplia para hacer visible un elemento, salvo que tu rol y tarea requieran ese acceso.

Actualizar o volver a montar el cliente son operaciones de lectura si no hay archivos abiertos. No deshacen un cambio de nombre, restauran un elemento borrado ni recrean una subida ausente.

## Resultado esperado

La carpeta montada corresponde a la ubicación verificada en Archivos de dosya tras actualizar, esperar los 60 segundos o montar de nuevo. Si no, las pruebas identifican una ruta oculta o restringida, espacio de trabajo incorrecto, recurso ausente o tope de 25.000 elementos. Así evitas atribuir el problema a la caché sin comprobarlo.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Resuelve errores de bloqueo y permisos WebDAV](/integrations/webdav-lock-permission-errors)
