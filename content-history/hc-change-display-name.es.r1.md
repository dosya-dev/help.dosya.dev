---
{
  "articleId": "hc-change-display-name",
  "locale": "es",
  "revision": 1,
  "title": "Cambia el nombre visible de tu cuenta",
  "summary": "Actualiza Nombre completo para todos los espacios de trabajo. Conoce el límite de 80 caracteres y comprueba el nombre guardado sin cambiar correo ni contraseña.",
  "category": "account",
  "articleSlug": "change-display-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local con apps/web/src/pages/profile/identity.tsx, apps/api/src/pages/api/me/name.ts, packages/shared/src/validation/policy.ts y apps/api/src/pages/api/me/name.unit.test.ts. Ninguna solicitud llegó a servicios de producción ni a un proveedor de identidad.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "cambiar nombre visible",
    "nombre completo de dosya",
    "nombre de perfil de la cuenta",
    "cuenta de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "a21f275c32bdebad7598a8fc022c1b4fcfdaea8caa1da5bf29edec9c4d3c56ef"
}
---
Tu nombre visible de dosya es **Nombre completo** en **Perfil → Identidad**. Lo ven tus compañeros en todos los espacios de trabajo. Al guardarlo, cambia en toda la cuenta donde se muestre. No modifica el correo, la contraseña de acceso, la propiedad de los espacios de trabajo ni la de los archivos.

Los nombres admiten espacios, apóstrofos, guiones y caracteres Unicode. dosya quita espacios de los extremos y caracteres de formato invisibles, normaliza el texto y admite hasta **80 caracteres**. Un valor vacío o formado solo por caracteres invisibles devuelve **Name is required**. Uno demasiado largo devuelve **Name is too long (max 80 chars)**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/change-display-name-workflow-map-2026-10-14.webp" alt="Flujo de Perfil e Identidad: cambia Nombre completo y guarda el nombre visible para toda la cuenta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Edita <strong>Nombre completo</strong>, guarda una vez y comprueba la cabecera de la cuenta sin cambiar <strong>Dirección de correo</strong>. <a class="workflow-map-full" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Identidad**. En el diseño web compacto, abre **Perfil** y elige **Identidad**.
2. Confirma el correo bajo el nombre actual para editar la cuenta prevista.
3. En **Nombre completo**, escribe el nombre que deban ver tus compañeros. El resultado normalizado no puede superar 80 caracteres.
4. Pulsa **Guardar** junto al campo.
5. Espera la confirmación **Guardado — Se ha actualizado tu nombre.**
6. Recarga **Identidad** y abre un espacio de trabajo donde otro miembro pueda ver tu nombre de cuenta.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Ajustes de Identidad con Nombre completo, Guardar y la fila Dirección de correo sin cambios." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El campo <strong>Nombre completo</strong> controla el nombre compartido de la cuenta. La fila aparte <strong>Dirección de correo</strong> sigue siendo la dirección de acceso y facturación. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia al guardar

El valor nuevo se guarda en la cuenta y se invalidan los registros de identidad en caché para autenticar navegadores y móviles. La siguiente lectura de identidad puede devolver el nuevo nombre en todos los clientes. Las sesiones existentes siguen abiertas.

El nombre puede aparecer en listas de miembros, invitaciones, actividad de uso compartido y otras vistas de colaboración. Es una propiedad de la cuenta: no puedes asignarte un nombre visible distinto en cada espacio de trabajo.

## Resolución de problemas

Si no ocurre nada al pulsar **Guardar**, sustituye el contenido formado solo por espacios por un nombre. Si se rechaza un nombre largo, redúcelo a 80 caracteres o menos. Un fallo muestra **No se pudo actualizar** seguido del mensaje del servidor, o **No se pudo guardar el cambio.** si no hay un motivo concreto.

Si una vista abierta conserva el nombre anterior, actualízala tras el aviso de éxito. Si cambia el correo o te pide un código de verificación, estás usando el control de cambio de correo. Cancela ese proceso antes de continuar.

## Resultado esperado

El nombre visible nuevo aparece tras actualizar y en las vistas de colaboración. El correo de acceso y las sesiones activas no cambian.

## Guías relacionadas

- [Actualiza los ajustes del perfil](/account/profile-settings)
- [Revisa las sesiones](/account/sessions)
