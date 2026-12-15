---
{
  "articleId": "hc-family-plan",
  "locale": "es",
  "revision": 2,
  "title": "Configura y gestiona un plan familiar",
  "summary": "Comparte una cuota de almacenamiento de pago con tu familia, gestiona las cinco plazas incluidas y las invitaciones, reserva espacio para una persona, revisa el uso y entiende qué pasa cuando alguien sale.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-12-13",
  "verification": "Código revisado el 15/10/2026: tarjeta de plan familiar de Facturación, rutas y pruebas de la API familiar, lógica de cuota familiar, protección del proceso de pago y migraciones 0401 y 0402. No se hicieron invitaciones, expulsiones, compras ni cambios familiares en producción. Sección de reservas revisada en el código el 2026-12-13 con family-card.tsx, family-reservation-dialog.tsx, los textos family.*, reservation.ts y setFamilyReservation. No se creó ninguna reserva en producción.",
  "related": [
    "hc-plan-choose",
    "hc-plan-upgrade-storage",
    "hc-free-plan",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "plan familiar de dosya",
    "almacenamiento familiar en la nube",
    "compartir almacenamiento con la familia",
    "plan de almacenamiento familiar",
    "invitar a un miembro de la familia",
    "almacenamiento compartido en la nube",
    "reservar almacenamiento familiar",
    "límite de almacenamiento familiar"
  ],
  "sourceRevision": 2,
  "sourceHash": "1786ff10de5836db7bfb66ae967342ea4db9d5c84ed983f1e6f5ace36d09d474"
}
---
Cualquier plan de pago de dosya permite compartir almacenamiento y factura con familiares. Incluye **cinco plazas**, sin contar a quien paga. Si la suscripción lo permite, puedes comprar plazas familiares extra en Facturación, hasta el límite del diálogo de compra.

Cada participante conserva su cuenta de dosya. La tarjeta indica: **«Tus archivos siguen siendo privados; solo se comparten el almacenamiento de la cuota familiar y la factura.»** La pertenencia no da acceso a los espacios de trabajo ni a los archivos de los demás.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/family-plan-workflow-map-2026-10-15.webp" alt="Plan familiar: requisitos de quien paga, invitaciones, revisión del uso compartido y salida o expulsión segura de miembros." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Consulta plazas e invitaciones en Miembros y revisa Uso antes de añadir o quitar a alguien de la cuota familiar. <a class="workflow-map-full" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: invita y verifica a un miembro

1. Inicia sesión con la cuenta que paga, abre **Facturación** y busca la tarjeta **Plan familiar**.
2. Abre **Miembros** y comprueba las plazas usadas. Las invitaciones pendientes ocupan plaza.
3. Introduce el correo de la cuenta del destinatario y pulsa **Invitar**. La invitación caduca en siete días.
4. Pídele que la abra con la sesión del correo verificado coincidente y la acepte.
5. Vuelve a **Miembros** y confirma que la fila está activa y no indica **Invitación enviada**. En **Uso** verás cuánto aporta cada persona al uso total.
6. Comprueba que ambas cuentas muestran la misma cuota familiar de almacenamiento y que cada persona solo ve el contenido permitido por sus espacios de trabajo.

## Controles de quien paga

Quien paga puede reenviar o revocar una invitación pendiente y quitar a un miembro activo. La invitación pendiente ocupa plaza. Si todas las plazas incluidas están ocupadas, quita a alguien o revoca una invitación sin usar antes de invitar a otra persona.

Si cumples los requisitos, **Comprar más plazas familiares** abre el diálogo de extras. El catálogo admite hasta diez plazas extra y la tarjeta distingue ambas cantidades. Si acaba la suscripción y sobran miembros, no se quita a nadie automáticamente: no se permiten nuevas invitaciones hasta ajustar el número al límite actual o recuperar capacidad.

Quitar a un miembro activo devuelve su cuenta al plan gratuito. No transfiere sus archivos a quien paga ni los borra al quitarlo. Revisa **Uso** antes para que sepa si sus datos propios superan la cuota gratuita.

## Reservar almacenamiento para una persona

Por defecto, toda la familia comparte una sola cuota de almacenamiento, así que una persona puede ocupar espacio con el que contaban las demás. Quien paga puede **reservar** almacenamiento para un miembro activo. Una reserva hace dos cosas a la vez: aparta el espacio para esa persona y además fija su límite. El diálogo lo dice claramente: **«Este espacio queda reservado para [nombre] y es también su límite. Nadie más de la familia puede usarlo.»**

1. Inicia sesión con la cuenta que paga, abre **Facturación** y busca la tarjeta **Plan familiar**.
2. Junto a un miembro activo, elige **Reservar**. Las invitaciones pendientes no admiten reserva hasta que se aceptan.
3. Indica la cantidad en GB enteros con los botones de menos y más, o escríbela. El diálogo muestra cuánto usa ahora esa persona y el máximo que puedes reservarle. **Máx.** rellena esa cifra.
4. Elige **Reservar [tamaño]**. Después, el botón junto a ese miembro muestra el tamaño reservado en lugar de **Reservar**. Elígelo para cambiar la cantidad y luego elige **Guardar [tamaño]**.

Lo máximo que puedes reservar para una persona es el almacenamiento del plan menos lo que ya está reservado para el resto. Si la cantidad no cabe, el diálogo muestra **«Solo quedan [tamaño] libres para reservar a [nombre]. Reduce la reserva de otra persona para liberar más.»** Reducir una reserva siempre funciona, aunque las reservas superen la cuota.

Si reservas menos de lo que esa persona ya tiene guardado, no se borra nada. Sus subidas se detienen hasta que baje de la nueva cantidad, y el diálogo te avisa antes de guardar.

El miembro ve **Reservado para ti por [quien paga]** y **«Este espacio es solo tuyo. Las subidas se detienen en [tamaño].»** Quienes no tienen reserva comparten lo que queda, que aparece como **Libre para todos**. El espacio apartado que aún no se usa aparece como **Reservado sin usar**.

Para finalizar una reserva, elige **Quitar reserva**. Los archivos de esa persona se mantienen y vuelve a compartir el espacio libre de la cuota. Las reservas requieren un plan de pago: si termina el plan de quien paga, las reservas dejan de aplicarse junto con el resto del plan familiar.

## Controles y consecuencias para miembros

Un miembro ve **Compartidos contigo** y puede elegir **Salir del plan familiar**. La confirmación avisa de que vuelve al plan gratuito de **5 GB**. No se borra nada al salir, pero si guarda más de 5 GB se pausan las subidas hasta que reduzca el uso o elija un plan de pago.

No puedes comprar un plan propio mientras seas miembro. Si tu pertenencia sigue vinculada a la cuota de quien paga, el proceso de pago devuelve **«Leave the family plan before buying a plan of your own»**.

Si acaba o se reembolsa la suscripción de quien paga, los miembros activos también vuelven a las reglas del plan gratuito. Revisa [las consecuencias del reembolso](/account/request-refund) antes de revertir ese pago reciente.

## Resultado esperado

Quien paga ve la cuenta aceptada como activa en Miembros. Ambos ven el total de la cuota familiar y ninguna cuenta obtiene acceso a los archivos privados de la otra.

## Solución de problemas

**La invitación ha caducado.** Pide a quien paga que la reenvíe: el enlace renovado tiene otros siete días de validez.

**La persona ya pertenece a una familia.** Cada cuenta solo puede pertenecer a una cuota familiar. Debe salir de la actual antes de unirse a otra.

**Invitar está desactivado.** Comprueba si todas las plazas están ocupadas, hay invitaciones pendientes, sobran miembros o acabó el plan de pago.

**El uso supera los archivos de quien paga.** Incluye sus datos almacenados y los de todos los miembros activos de la cuota familiar.

**Un miembro no puede subir archivos aunque la cuota tiene espacio libre.** Puede que haya llegado a su reserva. Quien paga puede ampliarla o quitarla desde el tamaño reservado que aparece junto a ese miembro.

**La tarjeta familiar dice «Las reservas suman más que tu plan.»** El almacenamiento del plan ha quedado por debajo de lo reservado, por ejemplo tras un cambio de plan. Reduce las reservas hasta que quepan para que todo el mundo pueda subir archivos.

## Guías relacionadas

- [Elige un plan para tu almacenamiento](/account/choose-plan)
- [Mejora tu plan o añade almacenamiento](/account/upgrade-storage)
- [Entiende las cuotas del plan gratuito](/account/free-plan-allowances)
- [Pide un reembolso y conoce sus efectos](/account/request-refund)

