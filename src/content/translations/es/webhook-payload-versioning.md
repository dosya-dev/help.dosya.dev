---
{
  "articleId": "hc-webhook-payload-versioning",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona las versiones de los datos del evento de webhook",
  "summary": "Valida la estructura actual del webhook, sin versión de esquema, según su tipo de evento. Distingue la versión del archivo de la del esquema y admite campos adicionales con seguridad.",
  "category": "developers",
  "articleSlug": "webhook-payload-versioning",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/s3/operations/delete-object.ts. No se probó en producción «Gestiona las versiones de los datos del evento de webhook». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "versiones de los datos del evento de webhook",
    "operaciones para desarrolladores",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "952a7e2ac1afc1f6f1293c5d611309f2723f742d293f4292a0dfe4720f9bf62f"
}
---
La estructura actual del evento de webhook de dosya no incluye una versión de esquema. Su nivel exterior estable contiene `id`, `type`, `created`, `workspace_id` y `data`. En una subida, `data.version` es la versión del archivo, no del esquema de los datos del evento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" alt="Cuatro paneles: validar la estructura sin versión, elegir por tipo de evento, distinguir versión de archivo y versión de esquema, y admitir campos adicionales." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: validar la estructura sin versión, elegir por tipo de evento, distinguir versión de archivo y versión de esquema, y admitir campos adicionales. <a class="workflow-map-full" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Verifica la firma con el cuerpo original y analiza el JSON. Exige en el nivel superior `id` de tipo cadena, `type` admitido, `created` numérico, `workspace_id` de tipo cadena y `data` de tipo objeto.
2. Acepta solo los tipos actuales `file.uploaded`, `file.deleted` y `share.accessed`. Aísla de forma persistente las entradas incorrectas o no admitidas sin adivinar su esquema. Añade el ID de evento solo si `id` del nivel superior supera la validación. Si no, registra un ID de seguimiento generado por el receptor.
3. Para `file.uploaded`, valida `file_id`, `name`, `size` en bytes, `folder_id` que admite nulo, `version` entero y `is_new_version` booleano. Usa esa versión solo para ordenar revisiones del archivo indicado.
4. Para `file.deleted`, valida `file_id`, `name` y `permanent` booleano. Mover a la papelera envía `false`. Purgar definitivamente un archivo o carpeta envía `true` por cada archivo eliminado.
5. Para `share.accessed`, exige `share_id`, el dato sensible `token`, `accessed_at` y `access_type` con valor `view`, `download` o `download_all`. Un `view` de conjunto de archivos puede tener `file_id` y `folder_id` a `null`. Valida los identificadores permitidos por ese tipo de acceso. No exijas uno en todos los casos ni escribas el token en diagnósticos.
6. Ignora los campos adicionales innecesarios. Prueba con una propiedad extra y con otra obligatoria ausente. La muestra con el campo extra debe procesarse. La incorrecta debe quedar aislada de forma visible, sin un efecto parcial.

El esquema actual no tiene una versión que permita elegir cómo procesar los datos. Exigir `payload.version` rechaza todos los eventos válidos de dosya. Elige según `type` y separa la validación de cada evento para poder añadir un contrato futuro de forma deliberada.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Gestiona las versiones de los datos del evento de webhook»: API REST de dosya, con Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Gestiona las versiones de los datos del evento de webhook»: página de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Los datos actuales pasan la validación de su tipo de evento. Los campos adicionales no impiden procesarlos y `data.version` sigue siendo la revisión del archivo. Los eventos incorrectos fallan de forma visible, sin filtrar el token para compartir ni aplicar cambios parciales.

**Todos los datos del evento indican una versión desconocida.** Quita el requisito de versión de esquema en el nivel superior. La implementación actual no emite ese campo.

**Un campo nuevo provoca un rechazo.** Valida los campos obligatorios en vez de exigir un objeto idéntico. Conserva las comprobaciones de tipo de los campos que usa el receptor.

## Guías relacionadas

- [Primeros pasos con la API REST](/developers/rest-api-quickstart)
- [Inspecciona los envíos de webhooks](/developers/webhook-deliveries)
