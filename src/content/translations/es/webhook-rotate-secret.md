---
{
  "articleId": "hc-webhook-rotate-secret",
  "locale": "es",
  "revision": 1,
  "title": "Renueva la clave secreta de firma de un webhook",
  "summary": "Renueva la clave secreta de firma del webhook. Copia al momento el valor mostrado una sola vez, actualiza el receptor y verifica firmas cuando deje de servir la anterior.",
  "category": "developers",
  "articleSlug": "webhook-rotate-secret",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/internal/webhooks/retry.ts. No se probó en producción «Renueva la clave secreta de firma de un webhook». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "renovar clave secreta de webhook",
    "gestión de puntos de conexión de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "557f905a376f769b4e9775c78fbc4dfdfaf0742d410f59556ceb4ddd97fec6bf"
}
---
La clave secreta del webhook se renueva de inmediato. dosya no mantiene activas las dos claves a la vez. La anterior deja de servir para verificar firmas en cuanto se completa **Renovar clave secreta**. El nuevo valor solo se muestra una vez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" alt="Cuatro paneles: revisar el aviso de cambio inmediato, renovar y copiar la clave mostrada una vez, desplegarla y verificar una prueba firmada con ella." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: revisar el aviso de cambio inmediato, renovar y copiar la clave mostrada una vez, desplegarla y verificar una prueba firmada con ella. <a class="workflow-map-full" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Prepara el acceso al almacén de secretos y al despliegue del receptor antes de hacer el cambio en dosya. Pausa cambios no relacionados y elige un momento de poco tráfico. No puedes conocer el nuevo valor de antemano.
2. Abre **Integraciones → Webhooks**, comprueba la URL del punto de conexión y elige **Renovar clave secreta**. Tu rol del espacio de trabajo debe incluir `manage_settings`. Una credencial de API necesita **Acceso completo**.
3. En **Renovar clave secreta de firma**, lee `La anterior deja de funcionar de inmediato. Actualiza el receptor antes de renovarla.` Elige **Renovar clave secreta** solo si puedes hacer el cambio ahora.
4. En **Clave secreta de firma**, copia el nuevo valor `whsec_…` y guárdalo de forma segura. dosya indica `Guárdala en un lugar seguro. No volverá a mostrarse.` No permite recuperarlo tras cerrar el diálogo.
5. Actualiza y despliega el receptor. Quita el valor anterior de su configuración. Los reintentos pendientes leen la clave secreta actual en su siguiente intento, así que también llegarán firmados con la nueva.
6. Elige **Enviar evento de prueba**, abre **Envíos** y exige **Correcto** y una firma nueva válida en el receptor. Investiga las solicitudes que llegaron durante el breve intervalo del cambio antes de reanudar las operaciones normales.

Puedes renovar hasta diez veces por usuario y hora. El registro de auditoría y el aviso de integración identifican el punto de conexión y quién actuó, pero nunca guardan ninguna de las claves secretas.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Renueva la clave secreta de firma de un webhook»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Renueva la clave secreta de firma de un webhook»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El receptor acepta envíos firmados con el nuevo valor mostrado una sola vez y rechaza el retirado. Las nuevas pruebas y reintentos posteriores usan la clave secreta actual. No hay un periodo admitido con ambas claves activas.

**No se pudo renovar la clave secreta.** indica que no se recibió un valor nuevo confirmado. Mantén los ajustes del receptor, recarga el punto de conexión y revisa el límite de solicitudes antes de reintentar.

**Se cerró el diálogo antes de copiar.** No puedes recuperar el valor. Renueva otra vez, copia la clave secreta recién emitida y actualiza el receptor cuanto antes. La clave intermedia ya está obsoleta.

## Guías relacionadas

- [Crea un webhook](/developers/webhook-create)
- [Inspecciona los envíos](/developers/webhook-deliveries)
