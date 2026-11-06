---
{
  "articleId": "hc-zapier-reconnect-dosya-account",
  "locale": "es",
  "revision": 1,
  "title": "Reconecta dosya en Zapier",
  "summary": "Reconecta Zapier a dosya con una clave de API vigente de ámbito completo y sin carpeta de referencia. Verifica acceso al espacio de trabajo antes de repetir ejecuciones fallidas.",
  "category": "integrations",
  "articleSlug": "zapier-reconnect-dosya-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/dropdowns/workspace.js, apps/zapier/test/authentication.test.js. No se probó «Reconecta dosya en Zapier» en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "reconectar cuenta dosya Zapier",
    "fiabilidad de flujos Zapier",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c14317b71252be8844c030ff980b2ae2f9ab8aafb5f6de39d939a960f7912426"
}
---
dosya convierte un `401` de la API en un error de Zapier que exige reconectar. Necesitas otra clave de API. Reconectar con una clave de lectura, subida o limitada a una carpeta deja la conexión incompleta o falla cuando el Zap se suscribe o llama a REST.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" alt="Cuatro paneles: lista los Zaps afectados, crea una clave de ámbito completo sin carpeta de referencia para el espacio de trabajo, prueba la conexión y vuelve a probar cada Zap antes de revocar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: lista los Zaps afectados, crea una clave de ámbito completo sin carpeta de referencia para el espacio de trabajo, prueba la conexión y vuelve a probar cada Zap antes de revocar. <a class="workflow-map-full" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la conexión de Zapier afectada y anota qué Zaps la usan. En dosya, abre `https://app.dosya.dev/profile/api` con la cuenta deseada.
2. Crea una clave con ámbito **Acceso completo**. No elijas una carpeta de referencia. Las credenciales limitadas a una carpeta solo funcionan con WebDAV o S3. Zapier usa la API REST.
3. Si necesitas limitar el acceso, fija la clave al único espacio de trabajo que necesiten los Zaps. Copia el secreto al crearla y guárdalo en **dosya API key** de Zapier, no en una entrada del Zap.
4. Ejecuta la prueba de conexión. Una clave sin ámbito completo indica **This key has “<scope>” scope… Create a full-scope key and reconnect.** Una clave con carpeta de referencia indica crear otra sin esa restricción y de ámbito completo.
5. Vuelve a probar el selector de espacios de trabajo de cada activador y una consulta de solo lectura antes de habilitar escrituras. Una clave fijada debe mostrar el espacio de trabajo deseado y rechazar los demás.
6. Cuando todos los Zaps dependientes usen la nueva conexión, revoca la clave anterior en dosya. Observa el primer evento real o acción controlada y guarda cualquier resultado que no indique éxito.

La integración etiqueta la conexión con el correo del usuario de dosya devuelto por `/api/me`. Úsalo para comprobar la cuenta. Verifica después el ámbito real del espacio de trabajo con el selector o un rechazo de la clave fijada.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referencia de «Reconecta dosya en Zapier»: página general de la integración con Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Reconecta dosya en Zapier»: página general de la integración con Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Zapier se autentica en la cuenta de dosya deseada con una clave de ámbito completo y accede al espacio de trabajo elegido. Los Zaps se vuelven a probar antes de revocar la clave anterior. Así, la renovación de la credencial no deja sin funcionar un webhook o paso de escritura sin aviso.

## Guías relacionadas

- [Conecta dosya con Zapier](/integrations/zapier)
- [Resuelve problemas de Zapier](/troubleshooting/zapier)
