---
{
  "articleId": "hc-wordpress-site-limit",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un error de límite de sitios WordPress",
  "summary": "Resuelve el límite de sitios conectados de WordPress: cuenta los activos, desconecta el sitio correcto sin uso o amplía la capacidad del plan de tu cuenta.",
  "category": "integrations",
  "articleSlug": "wordpress-site-limit",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/api/src/lib/plans.ts, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/web/src/pages/connect/wordpress.tsx, apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. No se probó en producción «Resuelve un error de límite de sitios WordPress». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "límite de sitios WordPress",
    "problemas con copias de seguridad WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "53f466dc6924e7c972772098c0598637c06de65da20d6c734e57f819f552721f"
}
---
Cada conexión de WordPress ocupa una plaza de sitio activo. La autorización comprueba el máximo del plan en una transacción: las aprobaciones simultáneas no pueden superarlo. Los sitios desconectados dejan de contar y sus copias de seguridad guardadas se conservan.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" alt="Cuatro paneles: compara los sitios activos con el máximo del plan, identifica uno sin uso, desconéctalo conservando sus copias de seguridad y confirma una nueva conexión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: compara los sitios activos con el máximo del plan, identifica uno sin uso, desconéctalo conservando sus copias de seguridad y confirma una nueva conexión. <a class="workflow-map-full" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En dosya, abre **Integraciones → WordPress** y lee la línea del plan sobre **Tus sitios de WordPress**. Indica los sitios activos y el máximo, si existe. Business no indica un máximo numérico.
2. Compara con los límites actuales: Free 1, Starter 3, Plus 10, Pro 25 y Business sin límite de sitios WordPress activos.
3. Identifica un sitio sin uso por URL, estado y última copia. La tabla web muestra como máximo 20 filas. Si hay más, indica **Se muestran 20 de N sitios.** No confundas las filas visibles con el total.
4. Para quitar uno, abre sus acciones y elige **Desconectar**. Confirma el sitio indicado: se revoca su clave de API de inmediato y se conservan copias de seguridad y datos de sus carpetas.
5. Si no, cambia el plan de la cuenta antes de volver a aprobar. Si has alcanzado el límite, la página de conexión indica **Has alcanzado el límite de sitios conectados de tu plan. Ver planes para conectar más sitios.**
6. Vuelve a iniciar **Connect to dosya** desde la instalación WordPress deseada y aprueba una vez. Confirma que aparece el nuevo sitio y que el recuento del plan ha aumentado en uno.

Solo el navegador con la sesión iniciada del titular de la cuenta puede aprobar la conexión. Se rechazan sesiones suplantadas. El punto de conexión de aprobación limita a 10 solicitudes por 15 minutos e indica cuánto esperar al superarlo.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Resuelve un error de límite de sitios WordPress»: página del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve un error de límite de sitios WordPress»: página del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El sitio deseado se conecta dentro del límite de sitios activos. Desconectar uno libera una plaza y conserva sus copias anteriores. Una aprobación rechazada por superar el máximo no crea ni una clave de sitio utilizable ni una conexión parcial.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad](/integrations/wordpress-backups)
