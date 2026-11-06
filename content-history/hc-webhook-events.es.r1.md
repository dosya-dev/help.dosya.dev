---
{
  "articleId": "hc-webhook-events",
  "locale": "es",
  "revision": 1,
  "title": "Elige los eventos de webhook que quieres recibir",
  "summary": "Elige eventos de subida o eliminación de archivos o de acceso a enlaces. Conoce los datos del evento de cada tipo y prueba los cambios que debe procesar tu receptor.",
  "category": "developers",
  "articleSlug": "webhook-events",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Verificados los nombres admitidos, etiquetas del selector, campos de los datos del evento, comportamiento al actualizar y cabeceras de envío en apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/web/src/pages/integrations/webhooks.tsx, src/pages/developer/api.astro. Solo evidencias locales del repositorio. No se hicieron solicitudes de producción.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-signature"
  ],
  "keywords": [
    "eventos de webhook",
    "webhook de archivo subido",
    "webhook de archivo eliminado",
    "webhook de acceso a enlaces",
    "datos del evento de webhook"
  ],
  "sourceRevision": 6,
  "sourceHash": "6ca4d4fb060cbf874876c76d207a27b49971ada26fe65b07663be65020b020b2"
}
---
dosya puede avisar a un punto de conexión sobre tres tipos de evento: `file.uploaded`, `file.deleted` y `share.accessed`. Suscribe solo los cambios que el receptor pueda autenticar y procesar. La selección filtra notificaciones futuras de ese punto de conexión. No reenvía actividad anterior a guardar la suscripción.

## Qué significa cada evento

| Evento | Cuándo se genera | Campos en `data` |
| --- | --- | --- |
| `file.uploaded` | Se completa la subida de un archivo nuevo o de una nueva versión de un archivo existente, también por web, CLI, WebDAV, SFTP o pasarela S3. | `file_id`, `name`, `size` en bytes, `folder_id` que admite nulo, `version` numérico y `is_new_version` |
| `file.deleted` | Un archivo pasa a la papelera o se elimina definitivamente. Eliminar una carpeta genera un evento por cada archivo descendiente afectado. | `file_id`, `name` y `permanent` booleano |
| `share.accessed` | Se visita un enlace público, se descarga un archivo compartido o el archivo comprimido de una carpeta compartida. | `share_id`, `token`, `access_type`, `accessed_at` y `file_id` o `folder_id`, según corresponda |

`file.uploaded` significa tanto «archivo nuevo» como «versión nueva». Distingue por `data.is_new_version`, no por el nombre del evento. Al eliminar, `permanent: false` indica que pasó a la papelera; `permanent: true`, que se purgó y no se puede restaurar. El acceso a enlaces usa valores `access_type` como `view`, `download` y `download_all`. Una visita puede identificar un archivo, carpeta o conjunto de archivos.

Los datos del evento también incluyen en el nivel superior `id`, `type`, `created` en segundos Unix, `workspace_id` y `data`. Las cabeceras repiten la identidad como `X-Dosya-Event-Id` y el nombre elegido como `X-Dosya-Event-Type`. Usa `id` del nivel superior como clave persistente para eliminar duplicados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-events-workflow-map-2026-10-14.webp" alt="Mapa para elegir eventos de webhook de dosya y validar una muestra de los datos del evento de cada tipo suscrito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Asocia cada tarea del sistema receptor a un evento documentado. Prueba después datos del evento representativos antes de activar efectos en producción. <a class="workflow-map-full" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre [**Integraciones → Webhooks**](https://app.dosya.dev/integrations/webhooks) con el espacio de trabajo del punto de conexión activo.
2. Busca su URL y selecciona **Editar**.
3. En **Eventos**, marca **Archivo subido**, **Archivo eliminado** o **Acceso a un enlace para compartir**. Debe quedar al menos uno seleccionado. Si no, aparece `Selecciona al menos un tipo de evento.`
4. Revisa **URL del punto de conexión**, **Descripción** y **Activo** con el diálogo abierto. Selecciona **Guardar cambios**.
5. Confirma que la tarjeta muestra los nombres de evento previstos como etiquetas.

Administrar webhooks requiere pertenecer al espacio de trabajo y tener el permiso `manage_settings`. Una credencial REST con ámbito limitado necesita **Acceso completo** para administrar puntos de conexión. Si la API recibe un nombre no admitido, devuelve `unknown event type: VALUE`; una lista vacía, `events must be a non-empty array`.

Por REST, usa `PATCH /api/webhooks/{endpoint_id}`. Envía la lista completa que sustituirá a la anterior: `events` es la suscripción guardada del punto de conexión, no un elemento que añadir:

```bash
curl --fail-with-body --silent --show-error --request PATCH \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{"events":["file.uploaded","file.deleted"]}'
```

No uses `share.created`, `folder.created` ni `member.joined`. La API actual no los admite como tipos de evento de webhook.

## Comprueba la suscripción con acciones reales

**Enviar evento de prueba** siempre envía datos del evento sintéticos de `file.uploaded` con `data.test: true`, aunque el punto de conexión solo esté suscrito a otro evento. Comprueba así la URL y la firma. Después haz una acción real inocua por cada tipo elegido:

- Sube un archivo pequeño de prueba prescindible y comprueba `is_new_version: false`.
- Sube otra versión y comprueba `is_new_version: true` y un número de versión mayor.
- Mueve el archivo de prueba a la papelera y verifica `permanent: false`. Púrgalo solo si sus datos son prescindibles.
- Abre un enlace de prueba y descarga después su contenido. Confirma que el receptor distingue `view` de `download`.

Abre **Envíos** en la tarjeta del punto de conexión y contrasta `event_type`, fecha de creación, estado e ID de evento con el registro del receptor. Este debe autenticar el cuerpo original, guardar de forma persistente el ID y devolver 2xx solo tras la aceptación persistente. Recibir un evento dos veces no debe repetir un efecto externo.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuración de Zapier en dosya, separada del selector de eventos de webhooks personalizados en Integraciones y Webhooks." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>La configuración de Zapier gestiona sus credenciales e invitaciones. Elige las suscripciones salientes personalizadas en **Integraciones → Webhooks**. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La tarjeta solo lista los eventos necesarios. Cada acción controlada genera un envío firmado del tipo adecuado. El receptor registra el evento una vez con los campos documentados de los datos del evento. Los tipos no elegidos no generan envíos para ese punto de conexión.

## Guías relacionadas

- [Crea un punto de conexión de webhook](/developers/webhook-create)
- [Inspecciona intentos de envío](/developers/webhook-deliveries)
- [Verifica la firma del webhook](/developers/webhook-signatures)
