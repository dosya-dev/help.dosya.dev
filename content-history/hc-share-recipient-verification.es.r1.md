---
{
  "articleId": "hc-share-recipient-verification",
  "locale": "es",
  "revision": 1,
  "title": "Usa un código de verificación de destinatario",
  "summary": "Usa el código de seis dígitos de un enlace privado. El correo dice 10 minutos, pero el servidor lo acepta durante 15 minutos.",
  "category": "sharing",
  "articleSlug": "share-recipient-verification",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 14/10/2026 con apps/mobile/app/s/[token].tsx, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/email.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/request-code.ts y apps/api/src/pages/api/share/[token]/verify-code.ts. Estado de producción: no se pidió ningún código.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "verificación de destinatario de enlace",
    "código de acceso a archivo compartido",
    "código de enlace privado",
    "compartir archivos con seguridad"
  ],
  "sourceRevision": 6,
  "sourceHash": "3713bf8eacac70188d6c0619652d3379e485f96ea9a26dc0f8bfca0149916204"
}
---
Un enlace privado de dosya solo se abre tras demostrar que controlas un correo invitado. El código de seis dígitos vale 15 minutos en el servidor. Verificarlo da acceso a este navegador o aplicación durante 30 minutos. No necesitas cuenta de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" alt="Acceso privado: correo invitado, código de seis dígitos y archivo compartido desbloqueado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Introduce la dirección invitada y usa cuanto antes el código más reciente. El correo dice 10 minutos, pero el servidor permite actualmente 15. <a class="workflow-map-full" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de introducir el código

Este control aparece solo con **Solo estas personas pueden abrirlo.** Introduce el correo invitado exacto: dosya compara un valor normalizado en minúsculas. La respuesta siempre indica **If that address was invited, a code is on its way.**, esté o no invitado, para no revelar la lista de destinatarios.

Pedir otro reemplaza el código pendiente. Cada código permite cinco intentos incorrectos. Se permiten cinco solicitudes por enlace e IP de visitante cada 15 minutos y diez verificaciones en ese intervalo. Estos límites de los puntos de conexión son distintos del máximo de cinco códigos incorrectos.

## Pasos

1. Abre la URL privada. En móvil, indica **Este enlace es solo para ti**.
2. Introduce el correo al que se envió y elige **Enviarme un código**.
3. Busca el asunto **Your dosya.dev access code**. El mensaje indica el remitente o el elemento si se conocen. El correo dice que caduca en 10 minutos; el servidor lo guarda y acepta durante 15.
4. Vuelve a la misma página e introduce los seis dígitos actuales en el campo de código.
5. Pulsa **Verificar**. dosya actualiza el enlace tras dar acceso al destinatario para esa URL concreta.
6. Si también tiene contraseña, completa aparte **Contraseña necesaria**.
7. Abre o descarga el archivo según lo permitido. Los enlaces de solo lectura omiten descargas incluso tras verificar la identidad.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Actividad de enlace restringido con destinatarios en Verified o Not opened tras usar códigos por correo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verificar el código marca el correo invitado como verificado para el propietario. Las filas individuales del registro de accesos siguen anónimas. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resuelve problemas de verificación

- **That code is not correct** consume uno de cinco intentos. Revisa el mensaje más reciente y reescribe los seis dígitos.
- **That code has expired. Request a new one.** indica que pasaron más de 15 minutos. Vuelve al paso del correo y pide otro.
- **Too many incorrect codes. Request a new one.** aparece tras el quinto fallo y exige pedir otro código.
- **Request a new code to continue** indica que no hay código activo guardado para ese destinatario.
- **Could not send the code. Try again shortly.** indica un fallo de entrega. Espera antes de pedir otro.
- Si se limita la frecuencia, espera el plazo indicado. Pulsar repetidamente no alarga el código anterior.

La verificación correcta marca el correo como verificado y envía al creador un evento en la aplicación que indica qué dirección invitada superó el control. El acceso caduca a los 30 minutos: una visita posterior puede requerir otro código aunque la lista del propietario siga en **Verificado**.

Los 10 minutos del correo no coinciden con los 15 del servidor. Entre los minutos 11 y 15, el código más reciente aún puede funcionar si quedan intentos y el enlace está disponible. Pedir otro lo reemplaza al instante. Tras los 15 minutos del servidor, se aplica el error de caducidad.

## Resultado esperado

El elemento solo carga tras verificar el código actual de un buzón invitado. Los no invitados no acceden, los códigos agotados o caducados fallan y reenviar la URL por sí solo no basta.

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Lee la actividad del enlace](/sharing/link-activity)
