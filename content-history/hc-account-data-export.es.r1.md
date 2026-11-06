---
{
  "articleId": "hc-account-data-export",
  "locale": "es",
  "revision": 1,
  "title": "Solicita una exportación de los datos de tu cuenta",
  "summary": "Solicita una copia verificada de tus datos y descarga el informe y las partes ZIP en siete días. Consulta los límites de códigos, archivos comprimidos, conservación y reintentos.",
  "category": "account",
  "articleSlug": "account-data-export",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/account/privacy-section.tsx, apps/web/src/lib/data-rights.ts, apps/api/src/pages/api/me/data/index.ts, apps/api/src/pages/api/me/data/verify.ts y apps/api/src/lib/account/export/constants.ts el 14/10/2026. No se probó la interfaz en producción.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "exportación de datos de cuenta",
    "privacidad y acceso de cuenta",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "8b36e26367ecb04636699785d4f2bc355a988a52ad829717934434e049a5b0bd"
}
---
Abre **Perfil → Privacidad y tus datos → Obtener una copia de tus datos** desde un navegador con sesión. Una clave de API no puede consultar ni iniciar esta solicitud de la cuenta.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/account-data-export-workflow-map-2026-10-14.webp" alt="Privacidad: Solicitar, confirmación de seis dígitos, preparación y descargas de informe y ZIP válidas siete días." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Privacidad y tus datos lleva de Solicitar a Confirmar y después al informe, manifiesto y archivos comprimidos numerados que caducan en siete días. <a class="workflow-map-full" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Pulsa **Solicitar**. dosya registra una solicitud de acceso con plazo de respuesta de 30 días y envía un código de seis dígitos por correo.
2. Introdúcelo en **Te hemos enviado un código por correo** y pulsa **Confirmar**. Dura 15 minutos. Solo se reenvía cada 60 segundos y cinco intentos erróneos lo invalidan.
3. Deja la página abierta mientras aparece **Tu código se ha aceptado y estamos preparando tu copia.** Si la preparación se atasca 15 minutos, se marca como fallida y aparece **Reintentar**.
4. Descarga el informe legible, el manifiesto y todos los archivos comprimidos ZIP numerados. Caducan siete días después de crearse.
5. Si lo pides de nuevo en una hora, dosya devuelve la misma copia actual sin recorrer otra vez la cuenta.

El informe contiene registros de cuenta y espacios de trabajo, con JSON/CSV estructurados. Los archivos comprimidos incluyen tus subidas si tienes permiso para descargarlas. La planificación se detiene en 50.000 archivos, divide partes a las 5.000 entradas o 4 GiB y conserva hasta 10.000 registros recientes de actividad. Una entrega incompleta mantiene abierta la solicitud y explica qué falta.


<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil para confirmar la cuenta con sesión a la que pertenecerá la solicitud de datos personales." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba el correo del perfil antes de pedir la copia: la exportación pertenece a esa cuenta autenticada. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Privacidad y tus datos registra la solicitud y el plazo. Una respuesta completa ofrece informe y todas las partes comprimidas disponibles hasta su caducidad. Pedir la copia no cambia archivos, ajustes ni sesiones.

Si aparece **That code is not correct**, reintenta el código actual antes del quinto fallo. Si aparece **That code has expired. Request a new one.**, usa **Enviarme un código** tras la cuenta atrás. Conserva el registro de solicitud si caducó la exportación: el registro legal permanece aunque desaparezcan sus descargas.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Elimina una cuenta](/account/delete-account)
