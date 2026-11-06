---
{
  "articleId": "hc-s3-correct-endpoint-region",
  "locale": "es",
  "revision": 1,
  "title": "Corrige una discrepancia de región o punto de conexión S3",
  "summary": "Corrige la ruta base S3 de dosya, el direccionamiento por ruta, el contenedor del espacio de trabajo y la firma. Usa por defecto us-east-1, publicado y probado para clientes.",
  "category": "integrations",
  "articleSlug": "s3-correct-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Corrige una discrepancia de región o punto de conexión S3» frente a la implementación publicada el 14/10/2026: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/auth.ts`, `packages/prod-smoke/src/lanes/s3.ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes; no se describe comportamiento sin publicar.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "s3 corregir punto de conexión región",
    "fiabilidad de conexión compatible con S3",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "909e6bdd86b59a7acf99eb0ca92ae73b7fc47305d0ddbbecd73c307b9fc8ab5f"
}
---
La pasarela S3 de dosya está bajo el servidor API. El cliente publicado usa el punto de conexión `https://api.dosya.dev/s3`, la región publicada `us-east-1`, direccionamiento por ruta y un contenedor cuyo nombre es el ID del espacio de trabajo, como `wks_…`. La región rellena un campo obligatorio del cliente; la pasarela no impone una región de firma fija.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" alt="Cuatro fases para corregir la región o el punto de conexión S3: usa https://api.dosya.dev/s3 y conserva /s3. Usa la región publicada us-east-1; se acepta otra región firmada de forma coherente. Activa el direccionamiento del contenedor por ruta con /s3/{workspace-id}/{key}. Lista un prefijo permitido y verifica las claves de objeto devueltas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema corrige la región o el punto de conexión S3: «Fija el punto de conexión en https://api.dosya.dev/s3, conserva /s3», «Usa la región publicada us-east-1; se acepta otra región firmada de forma coherente», «Activa el direccionamiento del contenedor por ruta y envía /s3/{workspace-id}/{key}» y «Lista un prefijo permitido y verifica las claves de objeto devueltas». <a class="workflow-map-full" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Usa una credencial S3 cuya clave de API principal permita **Pasarela S3**. El usuario debe pertenecer al espacio de trabajo del contenedor y su rol debe permitir S3. Listar objetos exige además acceso a archivos.

La región de firma configura el protocolo, no la ubicación física de almacenamiento de los bytes subidos. dosya guarda objetos nuevos en la región del espacio de trabajo. Sus instrucciones y respuesta de compatibilidad publican `us-east-1`; la verificación deriva la clave de firma de la región y del servicio del ámbito de credenciales de cada solicitud.

## Pasos

1. Abre el perfil del cliente sin exponer el secreto y compara carácter a carácter el punto de conexión con `https://api.dosya.dev/s3`.
2. Usa `us-east-1` para la configuración publicada y probada en producción. Otra región no es por sí sola una discrepancia si el cliente usa ese valor de forma coherente en el ámbito de credenciales y la clave de firma.
3. Activa el direccionamiento por ruta para enviar `/s3/{workspace-id}/{key}` en vez de un subdominio del espacio de trabajo.
4. Fija el contenedor al ID exacto del espacio de trabajo devuelto por dosya, no a su nombre visible, slug ni nombre de carpeta.
5. Prueba un listado limitado de la raíz o una solicitud `HEAD`. Ante **SignatureDoesNotMatch**, revisa juntos el secreto, ruta canónica, consulta, cabeceras firmadas, hash del cuerpo, fecha, región y servicio. Cambiar solo la región no corrige otro fallo de firma.
6. Si funciona, lista un prefijo de prueba permitido y verifica los nombres de clave devueltos antes de restablecer la carga habitual del cliente.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referencia de «Corrige región o punto de conexión S3»: página general de acceso compatible con S3 de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Corrige una discrepancia de región o punto de conexión S3»: página general de acceso compatible con S3 de dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente firma la ruta real `/s3` y llega al contenedor del espacio de trabajo previsto. Un listado válido solo devuelve espacios y objetos permitidos por la clave de API, el rol de pertenencia y la carpeta de referencia opcional.

**InvalidAccessKeyId** indica un ID de acceso S3 desconocido o revocado. **SignatureDoesNotMatch** indica solicitudes canónicas o claves de firma distintas entre cliente y pasarela; no prueba que fallase por una región distinta de `us-east-1`. **NoSuchBucket** indica un ID de espacio de trabajo erróneo o inaccesible para el usuario.

## Guías relacionadas

- [Conecta herramientas compatibles con S3](/integrations/s3-connect)
- [Resuelve problemas de acceso S3](/troubleshooting/s3)
