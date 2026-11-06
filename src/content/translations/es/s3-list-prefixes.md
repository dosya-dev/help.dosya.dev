---
{
  "articleId": "hc-s3-list-prefixes",
  "locale": "es",
  "revision": 1,
  "title": "Lista carpetas y prefijos por S3",
  "summary": "Lista un espacio de trabajo de dosya con prefijo y barra delimitadora. Recorre todas las páginas de 1.000 claves y distingue objetos de archivo y prefijos de carpeta.",
  "category": "integrations",
  "articleSlug": "s3-list-prefixes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Lista carpetas y prefijos por S3» frente a la implementación publicada el 14/10/2026: `apps/api/src/lib/s3/operations/list-buckets.ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/pages/s3/[...path].ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes. No se describe comportamiento sin publicar.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "listar prefijos S3",
    "operaciones de clientes compatibles con S3",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "15d9bc46f354a22e3e8cea0fa790f6b8600c7f3b6884266d307bdefec36a46b4"
}
---
dosya asigna a cada espacio de trabajo un contenedor S3 con su ID como nombre. Los nombres de archivos y carpetas forman las claves. La barra delimitadora devuelve archivos directos como objetos y carpetas directas como `CommonPrefixes`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" alt="Lista carpetas por S3. Cuatro pasos: usa el ID exacto del espacio de trabajo como contenedor, no su nombre visible. Lista con barra delimitadora y máximo de 1.000 claves por página. Acota a un prefijo hijo respetando mayúsculas y barra final. Sigue tokens de continuación página a página hasta que IsTruncated sea false." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema S3 recorre «Usa el ID exacto del espacio de trabajo como contenedor, no su nombre visible», «Lista con barra delimitadora y máximo de 1.000 claves por página» y «Acota a un prefijo hijo respetando mayúsculas y barra final». Termina en «Sigue tokens de continuación página a página hasta que IsTruncated sea false». <a class="workflow-map-full" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Usa una clave de API con lectura o acceso completo y S3 permitido. Una clave de solo subidas puede listar contenedores para conectar el cliente, pero listar objetos devuelve **AccessDenied: API key scope 'upload' cannot list files**. El rol del miembro debe permitir S3 y acceso a archivos.

Una clave limitada a una carpeta empieza en ella como raíz lógica. Los prefijos parten de esa carpeta de referencia. No añadas delante la ruta superior oculta.

## Pasos

1. Lista los contenedores y elige el valor `wks_…` exacto del espacio de trabajo. No lo sustituyas por su nombre visible.
2. Solicita la raíz con `delimiter=/` y `max-keys` igual o inferior a `1000`.
3. Separa las entradas `Contents` de `CommonPrefixes`. Un prefijo común acaba en `/` y representa una carpeta de dosya.
4. Elige un prefijo hijo, como `photos/`, y vuelve a listar respetando mayúsculas y barra final.
5. Si `IsTruncated` es true, pasa `NextContinuationToken` a la siguiente solicitud V2. Los clientes V1 continúan con `NextMarker`.
6. Para solo cuando la última página indique que no está truncada. Compara el conjunto completo con la carpeta permitida en dosya.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referencia de «Lista carpetas y prefijos por S3»: página general de acceso S3 compatible de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Lista carpetas y prefijos por S3»: página general de acceso S3 compatible de dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente recorre el árbol accesible de dosya sin omitir entradas tras los primeros 1.000 resultados. Un prefijo de archivo exacto devuelve solo ese archivo. Uno parcial filtra los elementos del mismo nivel. Un prefijo inexistente devuelve un resultado vacío, sin ampliar a la raíz del contenedor.

Si aparece el contenedor pero no su contenido, revisa ámbito de la clave de API, permiso de archivos del rol del miembro, reglas de archivos ocultos y carpeta de referencia. Una clave fijada solo lista su espacio de trabajo.

## Guías relacionadas

- [Conecta un cliente S3](/integrations/s3-connect)
- [Restringe los permisos S3](/developers/s3-permissions)
