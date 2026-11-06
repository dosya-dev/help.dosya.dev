---
{
  "articleId": "hc-s3-upload-object",
  "locale": "es",
  "revision": 1,
  "title": "Sube un objeto con un cliente S3",
  "summary": "Sube un objeto pequeño por el punto de conexión S3 de dosya, interpreta el ETag y verifica su clave, tamaño en bytes y sobrescritura de forma segura.",
  "category": "integrations",
  "articleSlug": "s3-upload-object",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Sube un objeto con un cliente S3» frente a la implementación publicada el 14/10/2026: `apps/api/src/lib/s3/operations/put-object.ts`, `apps/api/src/lib/s3/router.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/web/src/lib/integrations.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores API correspondientes. No se describen funciones sin publicar.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "subir objeto por S3",
    "operaciones de clientes compatibles con S3",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "78eb80c48891645d791a7c01de72b9efd82ce3e2ba7fa469a68fa014e2f51ab8"
}
---
Un `PutObject` de S3 de dosya escribe en el contenedor `{workspace-id}` con la clave configurada. Los segmentos de prefijo ausentes pueden convertirse en carpetas si el rol del miembro permite crearlas. Subir a la clave de un archivo existente crea una versión nueva en dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" alt="Cuatro pasos para subir un objeto con un cliente S3: anota tamaño del archivo y clave de objeto y elige un destino sin riesgo de sobrescritura. Sube una vez sin guardar secretos en el historial y usa el ID del espacio de trabajo como contenedor. Exige HTTP 200 de PutObject y conserva el ETag como comprobante. Haz HEAD sobre la misma clave y compara tamaño guardado y ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa de subida S3 va de «Anota tamaño del archivo y clave de objeto y elige un destino sin riesgo de sobrescritura» a «Sube una vez sin guardar secretos en el historial y usa el ID del espacio de trabajo como contenedor» y «Exige HTTP 200 de PutObject y conserva el ETag como comprobante». Acaba en «Haz HEAD sobre la misma clave y compara tamaño guardado y ETag». <a class="workflow-map-full" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Usa el punto de conexión `https://api.dosya.dev/s3`, región `us-east-1`, direccionamiento por ruta y una credencial S3 con ámbito de subida o completo. El rol del miembro debe permitir S3 y subidas.

Empieza con un objeto desechable de menos de 50 MB. Las peticiones simples necesitan `Content-Length` válido. El cliente puede usar el formato AWS por bloques admitido. Siguen vigentes la política de extensiones del espacio de trabajo, límites por archivo, de credencial o rol, cuota, rutas ocultas y bloqueos de carpetas.

## Pasos

1. Crea un archivo local pequeño de prueba. Anota su tamaño exacto en bytes y la clave de destino, incluidas mayúsculas y cada segmento del prefijo.
2. Confirma que el contenedor es el ID del espacio de trabajo y que la clave queda dentro de la carpeta de referencia asignada a la credencial, si la hay.
3. Sube una vez con `put`, `cp` o `PutObject` del cliente sin guardar las credenciales en el historial de comandos.
4. Exige HTTP `200` y guarda el `ETag` recibido. La cabecera de suma de comprobación solo se devuelve después de que dosya la verifique.
5. Ejecuta `HEAD` o un listado autorizado para esa clave. Compara el tamaño y ETag guardados con el resultado de la subida.
6. Abre el destino en dosya y confirma que hay un archivo. Si vuelves a subir a la misma clave expresamente, comprueba que aumenta su número de versión.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referencia de «Sube un objeto con un cliente S3»: página general de acceso compatible con S3 de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Sube un objeto con un cliente S3»: página general de acceso compatible con S3 de dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El objeto se guarda una vez en la clave solicitada con los bytes previstos. Los prefijos anidados nuevos crean carpetas solo si se permite. Sobrescribir conserva el historial como versión nueva del archivo, sin crear otra fila con el mismo nombre.

Los rechazos exactos identifican el control: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Creating folders is not allowed**, **Destination folder is locked**, **Object is locked**, **QuotaExceeded** o **EntityTooLarge**. Corrige ese control antes de reintentar.

## Guías relacionadas

- [Conecta un cliente S3](/integrations/s3-connect)
- [Restringe permisos S3](/developers/s3-permissions)
