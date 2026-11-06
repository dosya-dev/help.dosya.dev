---
{
  "articleId": "hc-referrals-earn",
  "locale": "es",
  "revision": 1,
  "title": "Consigue y comprueba almacenamiento por recomendaciones",
  "summary": "Gana 5 GB por cada uno de cinco amigos que cumplan los requisitos. Consulta los estados y las condiciones de siete días y 50 MiB de datos.",
  "category": "account",
  "articleSlug": "referral-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-bonus.ts, apps/api/src/lib/referral-rules.ts y apps/api/src/lib/referrals.ts el 14/10/2026. No se probaron abonos de recomendaciones en producción. Los estados visibles y el umbral se revisaron en el código el 22/10/2026 con apps/web/src/api/referrals.ts, apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/constants.ts y packages/i18n/web/en.catalog.json. La página indica 50 MB, pero se exigen 50 MiB.",
  "related": [
    "hc-referrals-troubleshoot",
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-choose"
  ],
  "keywords": [
    "almacenamiento por recomendaciones",
    "invitar a un amigo",
    "enlace de recomendación",
    "almacenamiento de bonificación",
    "estado de recomendación",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "21cdcf41f889bd518b1bd65375a8a9847e6f68e3e434dc2d7a40fe0e16a0401a"
}
---
Las recomendaciones añaden 5 GB por amigo que cumpla los requisitos, hasta cinco amigos bonificados y un máximo de 25 GB por cuenta.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-storage-workflow-map-2026-10-14.webp" alt="Recomendaciones: Tu enlace de invitación, estados Copiar y Copiado, requisitos de amigos y progreso del almacenamiento ganado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue cada correo oculto parcialmente hasta que se abonen los 5 GB y comprueba el progreso hasta el máximo de cinco amigos. <a class="workflow-map-full" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Recomendar a amigos** y pulsa **Copiar** junto a **Tu enlace de invitación**. Pasa a **Copiado** durante dos segundos.
2. Pide a tu amigo que cree su propia cuenta desde ese enlace, verifique el correo, mantenga la cuenta al menos siete días y sea propietario de al menos 50 MiB de datos almacenados. La página dice 50 MB, pero se exigen 50 MiB.
3. Vuelve a **Amigos invitados**. dosya comprueba los requisitos a diario y muestra el correo oculto parcialmente y **Pendiente de actividad**, **En revisión**, **Contabilizado** o **No cumple los requisitos**. No muestra los estados internos.
4. Comprueba **Amigos contabilizados: [count] de 5** y **+[size] conseguidos**.
5. Abre Facturación y busca **Bonificación por recomendaciones** en **Registro de almacenamiento**: suma en el total en negrita.

Las recomendaciones sin requisitos cumplidos caducan a los 30 días. Se pueden bloquear las de la misma red o revisar tres registros en una hora. La bonificación puede revocarse si el invitado es expulsado o pide eliminar su cuenta en los 30 días siguientes al abono.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Almacenamiento del plan gratuito: Bonificación por recomendaciones aumenta el total sin crear una suscripción de pago." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La recomendación tiene su propia fila en el registro y se suma a la cuota base tras cumplir los requisitos. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada amigo que cumpla los requisitos añade exactamente 5 GB, hasta cinco recompensas. El total de Facturación incluye la bonificación abonada.

**No se pudieron cargar tus recomendaciones. Vuelve a intentarlo.** indica que falló la petición del resumen. Es normal ver **Pendiente de actividad** antes de siete días o de alcanzar 50 MiB. **En revisión** indica que la recomendación espera revisión; **No cumple los requisitos** no revela el motivo privado. Repetir invitaciones no resuelve ninguno.

## Guías relacionadas

- [Entiende el uso del almacenamiento](/uploading/storage-usage)
- [Elige un plan](/account/choose-plan)
