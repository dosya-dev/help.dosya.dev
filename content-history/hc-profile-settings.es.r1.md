---
{
  "articleId": "hc-profile-settings",
  "locale": "es",
  "revision": 1,
  "title": "Cambia tu perfil y los ajustes de la cuenta",
  "summary": "Explora los ajustes del perfil de dosya, actualiza tu identidad y conoce las cuentas solo OAuth y qué cambios de seguridad cierran sesiones de forma segura.",
  "category": "account",
  "articleSlug": "profile-settings",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local: apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/name.ts, apps/api/src/pages/api/me/avatar.ts, apps/api/src/lib/access/rest-scope.ts y apps/api/src/lib/auth-guards.ts. No se modificaron perfiles en producción. El párrafo sobre el idioma de la interfaz se comprobó con código el 22/10/2026: apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/language-field.tsx y apps/web/src/components/language-menu.tsx.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-api-key"
  ],
  "keywords": [
    "perfil",
    "cambiar nombre",
    "cambiar correo",
    "foto de perfil",
    "ajustes de la cuenta",
    "notificaciones",
    "almacenamiento seguro en la nube",
    "ayuda de dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "b68351af4c99698942c81002dd6e377b92bedd4a8acfb63d4dcb415019e91aee"
}
---
dosya separa los ajustes de la cuenta en páginas del perfil. En escritorio, la barra izquierda agrupa **Identidad**, **Apariencia**, **Contraseña y 2FA**, **Claves API**, **Sesiones**, **Notificaciones**, **Integraciones**, **Aplicaciones de IA conectadas**, pertenencias a espacios de trabajo, privacidad y eliminación de cuenta. En pantallas del ancho de un móvil, /profile muestra los mismos destinos en una lista. Los ajustes web usan la sesión iniciada. En la API, las claves con ámbito completo pueden actualizar el nombre visible con `PUT /api/me/name` y subir un avatar con `POST /api/me/avatar`. Las claves restringidas no pueden. Los flujos de correo, contraseña, verificación en dos pasos, sesiones, privacidad y eliminación aplican sus propias restricciones de uso exclusivo con sesión.

<figure class="help-screenshot"><a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp"><img src="/screenshots/profile-settings-help-workflow-2026-10-14.webp" alt="Perfil en cuatro pasos: menú Perfil, avatar de menos de 2 MB, control Cambiar del correo y petición de contraseña actual." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Las tarjetas muestran cómo abrir Perfil, elegir un avatar pequeño, cambiar el correo e introducir la contraseña actual. <a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Identidad** para revisar nombre, correo, avatar, mes de alta y número de espacios de trabajo de la cuenta con sesión iniciada.
2. Edita el nombre y pulsa **Guardar**. No se envía un nombre vacío tras quitar los espacios. Si se guarda, aparece **Guardado — Se ha actualizado tu nombre.**
3. Para cambiar el avatar, elige la foto. El selector admite PNG, JPEG, WebP o GIF. El cliente rechaza archivos de más de 2 MB con **Archivo demasiado grande — La imagen debe ocupar menos de 2 MB**.
4. Cambiar el correo es una operación de seguridad. Introduce la nueva dirección, confirma la contraseña actual y usa el código de seis cifras enviado al nuevo correo. Caduca a los 10 minutos y admite 5 intentos. Pedir códigos tiene una espera de 30 segundos. El correo antiguo sigue siendo la identidad de inicio de sesión hasta confirmar. Las cuentas solo OAuth deben establecer una contraseña antes.
5. Usa **Contraseña y 2FA** para contraseñas y segundos factores. Si la cuenta se creó solo con Google, GitHub o Apple, indica **Sin configurar** y **Establecer una contraseña**. Establecerla añade el acceso con correo y contraseña.
6. Revisa **Sesiones** tras cambiar la contraseña. El cambio conserva la credencial de quien lo solicita y revoca de inmediato las demás credenciales de navegador y móvil.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Identidad de dosya con Nombre completo, Guardar, correo verificado, fecha de alta y número de espacios de trabajo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La tarjeta de identidad muestra el nombre guardado sobre el correo verificado de solo lectura y los datos de pertenencia. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Elige el idioma de la interfaz en **Perfil → Apariencia → Idioma**. Se guarda en este navegador. La eliminación de cuenta tiene su propia página de riesgo y queda fuera de una edición normal del perfil.

## Resultado esperado

Cada cambio guardado actualiza el perfil y muestra su aviso de confirmación. Los cambios de identidad afectan a la cuenta en todos los espacios de trabajo. Las operaciones de seguridad pueden avisar por correo al titular y revocar otros dispositivos. Cambiar el avatar o el nombre visible no altera archivos ni roles de los espacios de trabajo.

## Guías relacionadas

- [Configura la verificación en dos pasos](/account/two-factor)
- [Revisa las sesiones activas](/account/sessions)
- [Crea una clave de API](/developers/api-key)
