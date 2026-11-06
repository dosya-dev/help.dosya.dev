---
{
  "articleId": "hc-mobile-two-factor-signin",
  "locale": "es",
  "revision": 1,
  "title": "Completa el inicio de sesión móvil con 2FA",
  "summary": "Completa el acceso móvil a dosya con un código de correo, de autenticación o de recuperación sin usar. Resuelve la caducidad y los límites de intentos con seguridad.",
  "category": "account",
  "articleSlug": "mobile-two-factor-signin",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión del código el 14/10/2026: apps/mobile/app/(auth)/2fa.tsx, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/authStore.ts, apps/api/src/pages/api/auth/mobile/login.ts, apps/api/src/pages/api/auth/mobile/2fa.ts, apps/api/src/lib/totp.ts, apps/api/src/lib/totp-consume.ts y apps/api/src/lib/recovery.ts. No se probaron correos reales, dispositivos de autenticación, teléfonos físicos ni sesiones de producción.",
  "related": [
    "hc-mobile-signin",
    "hc-two-factor",
    "hc-sessions"
  ],
  "keywords": [
    "2FA móvil de dosya",
    "inicio de sesión con código de verificación por correo",
    "aplicación de autenticación almacenamiento en la nube",
    "iniciar sesión con código de recuperación",
    "límite de intentos de verificación en dos pasos"
  ],
  "sourceRevision": 6,
  "sourceHash": "47a14fa7aedbd00446453010a992f9f86ada1f41e5e74079c54a4dd1da15340a"
}
---
dosya pide un segundo factor tras acceder con contraseña o proveedor de identidad si tienes verificación en dos pasos por correo o con una aplicación de autenticación. El primer factor correcto crea un reto de **cinco minutos**, pero aún no abre una sesión móvil.

La pantalla móvil acepta el método de la cuenta y ofrece **Usar un código de recuperación**. Los roles de espacios de trabajo y planes de suscripción no alteran esta comprobación de seguridad de la cuenta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" alt="Inicio de sesión móvil con dos pasos: reto de cinco minutos, elección de verificación y sesión nueva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Completa el método de la cuenta antes de que caduque el reto o usa un código de recuperación guardado. <a class="workflow-map-full" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Empieza en **Hola de nuevo** y completa el paso de contraseña, Google, GitHub o Apple para la cuenta prevista.
- Para la verificación en dos pasos por correo, usa el último mensaje de la cuenta de dosya cuyo asunto empiece por el código de seis dígitos.
- Con una aplicación de autenticación, usa los seis dígitos actuales de `dosya.dev`.
- Si no dispones de ninguno, busca un código de recuperación sin usar, guardado al activar o regenerar la verificación con autenticador.

## Pasos

1. Espera la pantalla **Verificación en dos pasos**.
2. Lee el subtítulo: **Introduce el código enviado por correo** para correo o **Introduce el código de tu aplicación de autenticación** para autenticador.
3. Introduce seis dígitos en **Código** y pulsa **Verificar**. El código del autenticador cambia cada 30 segundos. dosya acepta el intervalo actual y el anterior y posterior para tolerar desfases del reloj.
4. Para recuperar el acceso, pulsa **Usar un código de recuperación**. El campo pasa a **Código de recuperación** y la acción secundaria a **Usar un código de autenticación**.
5. Introduce un código guardado. Tienen ocho caracteres con formato `XXXX-XXXX`; se ignoran espacios y guion al verificarlos.
6. Pulsa **Verificar** una vez. Se consume el factor válido y se abren las pestañas de la sesión.
7. Ve a **Ajustes**, pulsa la tarjeta de identidad, abre **Sesiones** y busca la fila **Este dispositivo**. Demuestra que se completó el segundo factor y se creó una sesión móvil.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil de dosya para confirmar la cuenta tras superar el reto móvil de verificación en dos pasos." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Tras verificar, confirma el correo de la cuenta antes de usar la sesión nueva. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La pantalla solo se cierra cuando el servidor acepta el factor. dosya guarda un token móvil de una hora y una credencial de renovación renovable de hasta 60 días, muestra la cuenta prevista y añade el teléfono a **Sesiones**.

## Límites y efectos irreversibles

- Con el reto vigente, cada valor no vacío enviado consume uno de cinco intentos. El error indica cuántos quedan.
- Al agotarlos, dosya devuelve **Too many attempts. Please log in again.** Debes volver a acceder con contraseña o proveedor.
- El reto caduca cinco minutos después del primer factor. No hay botón de reenvío en la pantalla móvil de 2FA: reinicia el acceso para crear otro reto y código de correo.
- Un valor de autenticador aceptado para una acción protegida no puede reutilizarse en la misma ventana de tiempo.
- Cada código de recuperación sirve una vez. Dos peticiones simultáneas con el mismo código no pueden funcionar ambas.
- Al activar TOTP se crean diez códigos de recuperación. Consulta cuántos quedan en **Ajustes → Seguridad**. Regenerarlos invalida el juego anterior.

## Solución de problemas

**Aparece «Invalid code. 4 attempts remaining.»** Confirma el método, usa el correo más reciente o espera al siguiente intervalo del autenticador. No sigas probando al azar: cada rechazo consume un intento.

**dosya indica «This challenge has expired. Please log in again.»** Vuelve a **Hola de nuevo**, repite el primer factor y completa el nuevo reto en cinco minutos.

**Aparece «This challenge has already been used. Please log in again.»** Una petición anterior correcta consumió el token. Inicia otro acceso en vez de reenviar esta pantalla.

**El código del autenticador se rechaza justo después de otro acceso.** El servidor solo acepta una vez cada intervalo TOTP. Espera a que la app muestre los siguientes seis dígitos.

**El correo no llega.** Revisa spam y la dirección de la cuenta. Si el primer paso indica **Could not send verification email. Try again.**, repite el acceso completo más tarde. Si falla el envío no se guarda un reto válido.

## Guías relacionadas

- [Inicia sesión en dosya desde el móvil](/account/mobile-sign-in)
- [Configura la verificación en dos pasos](/account/two-factor)
- [Revisa y revoca sesiones](/account/sessions)
