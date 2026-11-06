---
{
  "articleId": "hc-workspace-region-routing",
  "locale": "es",
  "revision": 1,
  "title": "Entiende la región de almacenamiento y el enrutamiento del espacio de trabajo",
  "summary": "Confirma la ubicación elegida al crear el espacio de trabajo, entiende su distribución regional y enrutamiento y migra los datos si necesitas otra ubicación.",
  "category": "workspaces",
  "articleSlug": "region-and-routing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 14/10/2026 con apps/web/src/pages/create-workspace.tsx y settings.tsx, apps/api/src/pages/api/regions.ts, workspaces/index.ts, workspaces/[id]/index.ts, lib/workspace/region.ts, lib/workspace-do/location.ts y sus pruebas. No se hizo ninguna solicitud a producción.",
  "related": [
    "hc-create-workspace-region",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "región de almacenamiento",
    "ubicación de los datos",
    "enrutamiento de transferencias",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "e9bc894eb1ca3e5d5244831e358bc674c23c52c706440454ba1341b13f8bc2ba"
}
---
La **Ubicación** se elige al crear el espacio de trabajo. dosya la usa para situar el servicio y elegir el contenedor regional de objetos aprobado. Las subidas no permiten cambiar la ubicación por archivo.

La ubicación del espacio de trabajo es permanente. No la cambia una ruta de red más rápida, un nodo cercano, un punto de conexión de protocolo ni el lugar desde donde se suba.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" alt="Revisión de ubicación del espacio de trabajo: elección permanente inicial, valor actual en ajustes y plan de copia verificada a otro destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee **Ubicación** en **Información del espacio de trabajo**. Si cambian los requisitos, crea un destino y verifica sus copias antes de quitar los datos de origen. <a class="workflow-map-full" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo se elige la ubicación

El formulario carga el catálogo actual y sugiere una ubicación según el país o continente de la solicitud. Si el catálogo no carga, el formulario sigue funcionando y el servidor elige la ubicación. Si no hay datos geográficos, usa Sídney (`ap-southeast-2`). Un código desconocido se rechaza con **Unknown location**.

El catálogo tiene 46 ciudades de Norteamérica, Sudamérica, Europa, Asia-Pacífico, Oriente Medio y África. El nombre de ciudad es la elección que ve quien crea el espacio. Varias ciudades pueden usar el mismo contenedor regional o sugerencia de ubicación del servicio. Nueve opciones de Estados miembros usan la jurisdicción de la UE. Londres y Estambul son ubicaciones europeas, pero no usan esa asignación de jurisdicción de la UE.

<figure class="help-screenshot"><a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Selector de ubicación al crear un espacio de trabajo, con una ciudad elegida antes de confirmar la ubicación permanente." width="448" height="780" loading="lazy" decoding="async" /></a><figcaption>El selector de **Ubicación** aparece al crear el espacio de trabajo porque después no se puede reasignar su ubicación. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Cambia al espacio de trabajo cuya ubicación necesitas confirmar.
2. Abre **Ajustes → Información del espacio de trabajo** y lee **Ubicación**, que no se puede editar. Muestra la ciudad y, si es distinto, el código de región entre paréntesis.
3. Compáralo con la región aprobada por tu organización. No deduzcas la ubicación por latencia, geolocalización de IP ni el punto de conexión de una integración.
4. Si es aceptable, mantenla. No existe un control Guardar para la ubicación.
5. Si necesitas otra, abre **Crear espacio de trabajo**, elige la **Ubicación** de destino y, si quieres, un límite de almacenamiento que no supere la capacidad de la cuenta aún sin asignar.
6. Copia o sube una muestra controlada al nuevo espacio. Verifica nombre, bytes exactos, contenido y destino elegido antes de trasladar todos los datos.
7. En **Destination access**, vuelve a crear pertenencias, credenciales de API, enlaces para compartir, solicitudes de archivos y destinos de automatización necesarios. Copiar bytes no convierte esos registros del espacio original en recursos del destino.
8. Conserva el origen hasta cotejar archivos y bytes y confirmar que destinatarios e integraciones usan los enlaces nuevos. Eliminar el espacio de trabajo de origen borra permanentemente sus archivos, versiones, papelera, enlaces y miembros restantes.

## Enrutamiento que no cambia la ubicación

- La posición aproximada de quien sube puede guardarse en los metadatos de origen si el ajuste está activo. No determina la ubicación del objeto.
- Las subidas y descargas web usan URL firmadas de corta duración para el contenedor asignado al espacio de trabajo. La solicitud puede pasar por Cloudflare sin cambiar la ubicación guardada.
- Los clientes compatibles con S3 usan su región de firma y punto de conexión documentados. Esa configuración no demuestra que se haya trasladado el espacio de trabajo.
- Las copias dentro del mismo espacio conservan su región en los metadatos de archivos. Un espacio de trabajo de destino crea registros nuevos según su propia distribución.

## Errores y recuperación

**Location is fixed when a workspace is created.** El servidor devuelve HTTP 409 al intentar actualizar `default_region`. Ningún rol ni permiso puede eludirlo. Crea un espacio de trabajo en la ubicación necesaria y realiza una migración verificada.

**No se pudo cargar la lista de ubicaciones. Reintentar.** Repite la solicitud del catálogo. Si sigue sin estar disponible, puedes crear sin elegir manualmente y el servidor usará su sugerencia geográfica actual.

**Elige una ubicación para este espacio de trabajo.** El selector ha cargado, pero no hay una opción elegida. Selecciona la ciudad aprobada antes de enviar.

**Solo quedan … GB de tu plan sin asignar.** El límite opcional del destino supera la asignación restante en GB enteros. Redúcelo, baja el de otro espacio de trabajo propio o añade almacenamiento.

**Free plan allows a maximum of 3 workspaces. Upgrade to create more.** La región no depende del nivel de plan, pero el propietario con el plan gratuito y tres espacios de trabajo no puede crear el destino para trasladarse hasta cambiar de plan o reducir los que posee.

## Resultado esperado

**Información del espacio de trabajo** muestra la misma ubicación permanente al actualizar. Si fue necesario trasladar datos, el destino indica la ubicación elegida por separado y sus copias verificadas siguen accesibles antes de limpiar el origen de forma irreversible.

## Guías relacionadas

- [Crea un espacio de trabajo y elige la ubicación](/workspaces/create-and-choose-region)
- [Cambia de espacio de trabajo](/account/switch-workspaces)
