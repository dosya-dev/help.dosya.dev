---
{
  "articleId": "hc-automation-rotate-api-key",
  "locale": "es",
  "revision": 1,
  "title": "Renueva una clave de API de automatización",
  "summary": "Sustituye una credencial de automatización sin interrupciones, prueba el secreto nuevo y revoca la clave antigua para que las peticiones posteriores usen el acceso deseado.",
  "category": "integrations",
  "articleSlug": "automation-rotate-api-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts y apps/api/src/lib/api-key-limits.ts. No se probó en producción «Renueva una clave de API de automatización». Esta revisión está pendiente de publicación. Corrección revisada localmente el 22/10/2026: apps/web/src/lib/api-keys.ts (emptyDraft y draftFromKey), apps/web/src/lib/api-keys.test.ts, apps/web/src/pages/profile/api.tsx y apps/web/src/pages/profile/shared.tsx. Se confirmó la ruta de Perfil, los límites de uso vacíos al duplicar y el valor inicial No caduca nunca. Se revisó visualmente el esquema histórico; sus limitaciones se explican abajo. No se hicieron peticiones en producción.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "renovar clave de API de automatización",
    "Automatización con Zapier y n8n",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "74f0fe8c37f3f05765dd83dcf0b6f95da7a92add1e03e4e9e1531e09949835f6"
}
---
Renueva la clave de API manteniendo ambas credenciales activas solo el tiempo necesario para probar la sustituta. Las claves de dosya no se editan. El secreto `dos_…` completo se muestra una vez; guárdalo directamente en el campo cifrado de credenciales de la automatización.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" alt="Esquema histórico de renovación de claves de API: usa Settings e insinúa que copia límites. La ruta actual es Perfil → Claves API. Duplicar ajustes deja vacíos los límites de uso y la caducidad en No caduca nunca." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema histórico usa Settings e insinúa que copia los límites de uso. Sigue los pasos actuales: abre **Perfil → Claves API** y vuelve a introducir explícitamente los límites y la caducidad tras **Duplicar ajustes**. El paso final sigue revocando la clave antigua y verificando la nueva. <a class="workflow-map-full" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Claves API**, despliega la clave de la automatización y anota **Permiso**, **Protocolos**, **Alcance**, caducidad, lista de IP permitidas y horario activo.
2. Pulsa **Duplicar ajustes** y da otro nombre a la sustituta. Revisa los permisos, los protocolos, el alcance, los rangos IP y el horario predefinidos. Los límites de uso están vacíos y la caducidad empieza en **No caduca nunca**. Introduce los límites y la caducidad deseados antes de crearla. Reduce el acceso si la automatización necesita menos.
3. Copia la clave nueva del diálogo **está lista** antes de cerrarlo. dosya no puede volver a mostrar ese secreto.
4. Sustituye la credencial en Zapier, n8n o el sistema que llama a la API. Ejecuta una lectura o subida que corresponda al ámbito de la clave y confirma que funciona.
5. Vuelve a la lista y compara **Último uso**. Confirma que la clave nueva atendió la prueba, sin depender de un resultado en caché.
6. Despliega la fila antigua, pulsa **Revocar**, autoriza la eliminación irreversible y repite la misma automatización para probar que solo funciona la clave nueva.

La clave revocada se rechaza en cuanto se borra su entrada de caché. La interfaz confirma **Clave revocada** y avisa de que se rechazará lo que siga usándola. Una cuenta gratuita admite 3 claves; el máximo absoluto de cualquier cuenta es 20. Si al crearla se indica el límite, revoca antes una sin uso. Revocar una clave `wp_site` también desconecta ese sitio de WordPress; renueva esas credenciales mediante la conexión del sitio.

## Resultado esperado

La fila nueva tiene las restricciones deseadas y la automatización de producción funciona con el secreto nuevo guardado. Las peticiones con la clave retirada se rechazan al autenticar. Conserva el secreto en el almacén de credenciales de la automatización, no en notas de tareas ni registros de ejecución.

## Guías relacionadas

- [Conecta Zapier](/integrations/zapier)
- [Conecta n8n](/integrations/n8n-connect)
