---
{
  "articleId": "hc-s3-endpoint-region",
  "locale": "es",
  "revision": 1,
  "title": "Configura el punto de conexión y la región de un cliente S3",
  "summary": "Configura S3 con el punto de conexión exacto de dosya, región de firma us-east-1, direccionamiento por ruta, contenedor del espacio de trabajo y credenciales mostradas una vez.",
  "category": "integrations",
  "articleSlug": "s3-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Configura el punto de conexión y la región de un cliente S3» frente a la implementación publicada el 14/10/2026: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/web/src/lib/integrations.ts` y `packages/prod-smoke/src/lanes/s3.ts`. `apps/web/src/router.tsx` y los controladores API correspondientes siguen dando acceso a la pantalla en producción. No se describe comportamiento sin publicar.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "punto de conexión y región S3",
    "flujos de clientes de protocolos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1f555a6fd12f833865536ea57845157e74b37346d92811015404c374c095045"
}
---
Crea credenciales S3 para una clave de API de dosya existente. Configura los valores exactos de la pasarela que muestra el diálogo publicado. No podrás recuperar el secreto S3 después de cerrarlo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" alt="Cuatro pasos para configurar S3: activa S3 en los ajustes de la clave de API y comprueba que incluya Pasarela S3. Copia el ID de acceso y el secreto mostrado una vez; guarda ambos antes de cerrar. Configura el punto de conexión /s3, us-east-1 y el direccionamiento por ruta. Lista un prefijo permitido: deben permitirlo el ámbito de la API y el rol del miembro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema recorre la configuración de S3 desde «activa S3 en los ajustes de la clave de API y comprueba que incluya Pasarela S3.» hasta «Copia el ID de acceso y el secreto mostrado una vez; guarda ambos antes de cerrar.» y «Configura el punto de conexión /s3, us-east-1 y el direccionamiento por ruta.», y termina con «Lista un prefijo permitido: deben permitirlo el ámbito de la API y el rol del miembro.». <a class="workflow-map-full" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

En **Perfil → Claves API**, usa una clave sin restricción de protocolos o que incluya **Pasarela S3**. Si está fijada a un espacio de trabajo, debes seguir siendo miembro y tener un rol que permita S3. Las claves caducadas no se pueden activar.

Elige **Solo lectura**, **Solo subidas** o **Acceso completo** según la tarea. Limita el espacio de trabajo o la carpeta si puedes. La carpeta de referencia se convierte en la raíz S3 visible para esa credencial.

## Pasos

1. Despliega la fila de la clave de API deseada y pulsa **Activar** en la sección S3. Si no hay clave, créala e incluye **Pasarela S3** en las restricciones de protocolo.
2. En **Credenciales S3**, copia **ID de clave de acceso** y **Clave secreta de acceso** en un perfil de cliente protegido antes de cerrar el diálogo.
3. Configura **Punto de conexión** como `https://api.dosya.dev/s3` y **Región** como `us-east-1`, tal como aparecen.
4. Activa el direccionamiento por ruta y usa el ID exacto del espacio de trabajo como nombre del contenedor.
5. Lista el contenedor o un prefijo sin modificarlo, dentro de lo que permitan el ámbito y el rol de la clave. Una clave de solo subidas no puede listar archivos existentes.
6. Confirma el espacio de trabajo esperado y una clave de objeto conocida y permitida en el resultado. Retira las credenciales del historial del terminal y de archivos temporales.

## Resultado esperado

El cliente accede a dosya con AWS Signature V4 en `/s3/{workspace-id}/…`. La clave de acceso sigue visible en la fila de la clave de API. Al reabrir **Credenciales S3**, se indica que el secreto no se puede recuperar y que renovarlo exige una nueva clave de API.

Si no aparece **Activar**, revisa los protocolos y la caducidad. El servidor rechaza crear credenciales S3 si la clave no permite S3, ha caducado, se ha perdido la pertenencia al espacio de trabajo o el rol no permite S3.

## Guías relacionadas

- [Conecta con WebDAV](/integrations/webdav)
- [Restringe el acceso por protocolo](/developers/api-key-protocols)
