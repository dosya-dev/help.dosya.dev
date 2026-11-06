---
{
  "articleId": "hc-s3-resolve-prefix-denied",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve el acceso denegado a un prefijo S3",
  "summary": "Comprueba contenedor y prefijo relativo frente al espacio de trabajo o carpeta de referencia, permisos del rol y ámbito de lectura de la clave de API antes de ampliar el acceso.",
  "category": "integrations",
  "articleSlug": "s3-resolve-prefix-denied",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Resuelve el acceso denegado a un prefijo S3» con la implementación publicada el 14/10/2026: `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/lib/s3/operations/put-object.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores API correspondientes. No se describen funciones sin publicar.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "resolver acceso denegado a prefijo S3",
    "fiabilidad de conexión compatible con S3",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac84db25ed4e4d886d07b3c3a16e0b189cfbc17c667201f3f4a6f15e2b76c103"
}
---
El acceso S3 es la intersección del protocolo, ámbito, espacio de trabajo y carpeta de referencia de la clave de API, el rol de pertenencia del usuario, las condiciones de IP y horas activas y los límites de uso. No puedes editar una clave existente para ampliarla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" alt="Cuatro pasos para un prefijo S3: comprueba el contenedor frente al espacio de trabajo fijado en la clave y usa su ID wks_… exacto. Resuelve la clave de objeto bajo la carpeta de referencia, relativa a ella. Para listar, usa ámbito de lectura o completo y un rol de miembro con lectura. Duplica ajustes solo para ampliar acceso. Nunca amplíes la clave anterior." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos para un prefijo S3: comprueba el contenedor frente al espacio de trabajo fijado en la clave y usa su ID wks_… exacto. Resuelve la clave de objeto bajo la carpeta de referencia, relativa a ella. Para listar, usa ámbito de lectura o completo y un rol de miembro con lectura. Duplica ajustes solo para ampliar acceso. Nunca amplíes la clave anterior. <a class="workflow-map-full" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Despliega la clave en **Perfil → Claves API** y lee **Protocolos**, **Workspace** y **Folder** si aparece. La carpeta de referencia es la raíz S3: las claves de objeto son relativas a ella.

Algunos rechazos habituales son **This API key is pinned to a different workspace**, **This API key’s anchor folder is no longer available**, **This role cannot list files** y **API key scope 'upload' cannot list files**.

## Pasos

1. Compara el contenedor configurado con el ID del espacio de trabajo fijado en la clave. Corrige el cliente si indica otro espacio o un nombre visible.
2. Quita del prefijo solicitado la ruta superior a la carpeta de referencia. Si la clave está limitada a `Projects`, pide `2026/report.pdf`, no `Projects/2026/report.pdf`.
3. Confirma que la carpeta de referencia existe, no está en la papelera y sigue dentro de la restricción actual del miembro.
4. Ajusta la operación al ámbito: lectura o acceso completo para listar, subida o completo para objetos nuevos.
5. Revisa que el rol permita S3, acceso a archivos al listar, subida al escribir y creación de carpetas para segmentos de prefijo ausentes.
6. Si necesitas más acceso, usa **Duplicar ajustes**, elige el límite mínimo nuevo de espacio de trabajo o carpeta, genera y habilita credenciales S3 y prueba antes de revocar la clave anterior.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referencia de «Resuelve el acceso denegado a un prefijo S3»: página general de acceso compatible con S3 de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve el acceso denegado a un prefijo S3»: página general de acceso compatible con S3 de dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente opera en la rama autorizada del espacio de trabajo sin acceder por encima. Para otra carpeta de referencia necesitas otra clave: las claves de dosya se crean y revocan, pero su acceso no se puede editar.

Si solo necesitas escribir, una clave solo para subir puede ser correcta aunque no permita listar. Verifica el objeto desde la web de dosya u otra identidad con lectura autorizada, sin ampliar la credencial de subida solo para confirmar.

## Guías relacionadas

- [Conecta herramientas compatibles con S3](/integrations/s3-connect)
- [Resuelve problemas de acceso S3](/troubleshooting/s3)
