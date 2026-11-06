---
{
  "articleId": "hc-license-manage",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona los paquetes de almacenamiento canjeados",
  "summary": "Consulta el proveedor, la aportación y el estado de fin o renovación de cada paquete canjeado. Comprueba su efecto exacto en el límite total de almacenamiento.",
  "category": "account",
  "articleSlug": "manage-license-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/billing.tsx, apps/web/src/lib/license-timeline.ts, apps/api/src/pages/api/billing/status.ts y apps/api/src/lib/billing/provider-entitlement.ts el 14/10/2026. No se cambiaron pertenencias a proveedores en producción.",
  "related": [
    "hc-license-redeem",
    "hc-storage-usage",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "paquete canjeado",
    "almacenamiento con licencia",
    "almacenamiento Gumroad",
    "caducidad de paquetes",
    "concesión de almacenamiento",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "11dd01d24a9ad704eeb1c79aaa6a72aed4dbc629cb86b1407949be282392fde0"
}
---
Facturación separa el almacenamiento activado con licencias Gumroad y cupones de dosya de la suscripción de Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" alt="Paquetes canjeados: proveedor, estado, cantidad de Añade y aportación al Registro de almacenamiento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuenta las filas activas, compara Añade con el registro y usa Gestionar en Gumroad para las suscripciones externas. <a class="workflow-map-full" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Facturación → Paquetes canjeados**. Cada fila muestra nombre del paquete, proveedor, periodo conocido, fecha de canje, estado y **Añade [size]**.
2. Cuenta solo las filas activas. Las concesiones finalizadas o revocadas siguen en el historial, pero aportan cero bytes.
3. Compara su aportación activa con **Registro de almacenamiento** y **Límite total** en negrita.
4. En paquetes Gumroad, pulsa **Gestionar en Gumroad** para gestionar la suscripción externa. La próxima renovación es una estimación desde la compra: Gumroad fija la fecha exacta del cargo.
5. En cupones temporales, anota la fecha de fin. El almacenamiento deja de contar entonces sin borrar los archivos existentes.

La capacidad canjeada se suma al plan base, los extras de Stripe y las bonificaciones por recomendaciones. Si perder una concesión deja el uso por encima del nuevo total, se pausan las subidas y se conservan los archivos.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Desglose de almacenamiento: los paquetes canjeados activos se suman al plan base, extras y recomendaciones en Límite total." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Solo las concesiones activas aumentan el total. Los paquetes finalizados o revocados siguen en el historial y aportan cero bytes. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada paquete indica si está activo, finalizando o finalizado. Solo las aportaciones activas cuentan en el límite efectivo de almacenamiento de la cuenta.

Si la suscripción externa está activa y la fila no se actualiza, compruébala en Gumroad y recarga Facturación. No canjees el código repetidamente: los estados definitivos indican que el enlace o código está usado, caducado o no disponible.

## Guías relacionadas

- [Canjea una licencia de almacenamiento](/account/redeem-license)
- [Verifica el almacenamiento tras una mejora](/account/plan-verify-storage-upgrade)
