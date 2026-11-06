---
{
  "articleId": "hc-referrals-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve la falta de una recompensa por recomendaciones",
  "summary": "Revisa el estado público, los requisitos de siete días y 50 MiB, la asignación diaria de bonificaciones y el máximo de 25 GB si falta una recompensa por recomendaciones.",
  "category": "troubleshooting",
  "articleSlug": "referral-rewards",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026: apps/web/src/pages/referrals.tsx, apps/web/src/api/referrals.ts, apps/api/src/pages/api/referrals.ts, apps/api/src/lib/referrals.ts, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/referral-bonus.ts, apps/cron/src/index.ts. No se probó en producción «Resuelve la falta de una recompensa por recomendaciones»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-referrals-earn",
    "hc-free-plan",
    "hc-billing-troubleshoot",
    "hc-contact-support"
  ],
  "keywords": [
    "recompensa por recomendaciones ausente",
    "recomendación pendiente",
    "bonificación no asignada",
    "problemas con recomendaciones",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "b06320d4f0cc1013e3b03fedc6f20a3097f0478ad6dce00852fe462fbb7f4499"
}
---
La recompensa depende del registro asociado, la edad de la cuenta, el correo verificado, el almacenamiento propio, la asignación diaria de bonificaciones y la revisión antiabuso. La fila pública oculta detalles privados de las reglas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" alt="Cuatro paneles muestran al invitado con el correo oculto, el estado de la recomendación, la comprobación diaria y Counted con Referral bonus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa si el registro se vinculó a la invitación y los plazos públicos de los requisitos antes de cuadrar el almacenamiento recibido o acudir a soporte privado. <a class="workflow-map-full" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Recomendar a amigos** y busca el correo parcialmente oculto en **Amigos invitados**. Si no hay fila, confirma en privado si se usó la URL de invitación completa al crear la cuenta.
2. Lee el estado: **Pendiente de actividad**, **En revisión**, **Contabilizado** o **No cumple los requisitos**. Quien invita no ve los nombres internos pending o credited.
3. En **Pendiente de actividad**, pide al invitado que verifique su correo. Su cuenta debe tener siete días y ser propietaria de al menos 50 MiB de archivos almacenados. No pidas su contraseña ni enlaces privados.
4. Espera a la comprobación diaria de requisitos. La respuesta puede quedar en caché privada hasta 30 segundos; recargar sin parar no fuerza la asignación de bonificaciones.
5. Cuando aparezca **Contabilizado**, compara el progreso con la línea **Bonificación por recomendaciones** de Facturación. Cada amigo que cumpla los requisitos aporta 5 GB, hasta 5 amigos y 25 GB en total.
6. Si los datos no cuadran, contacta con soporte privado con el correo parcialmente oculto, la hora aproximada de registro, la URL de invitación usada y el estado visible. Los motivos antiabuso siguen siendo privados aunque el personal pueda revisarlos.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Panel de cuota de la cuenta de dosya tras pasar una recomendación a Counted." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Confirma la capacidad solo cuando el estado público sea **Contabilizado** y se haya ejecutado la asignación diaria de bonificaciones. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La recompensa puede faltar por un registro sin invitación vinculada, **Pendiente de actividad**, **En revisión**, **No cumple los requisitos**, el horario diario, el límite de recompensas o un descuadre contable. Si se contabiliza, figura como **Bonificación por recomendaciones**.

Una recomendación sin requisitos cumplidos caduca a los 30 días. La recompensa contabilizada puede retirarse en el plazo de revocación de 30 días si se bloquea la cuenta invitada o esta solicita su eliminación.

Los códigos desconocidos, invitarte a ti mismo y las cuentas invitadas duplicadas no surten efecto ni avisan al registrarte. Abrir el enlace después de crear la cuenta no vincula retroactivamente ese registro.

## Guías relacionadas

- [Consigue almacenamiento por recomendaciones](/account/referral-storage)
- [Consulta las cuotas de Free](/account/free-plan-allowances)
- [Resuelve problemas de facturación](/troubleshooting/billing)
- [Contacta con soporte](/troubleshooting/contact-support)
