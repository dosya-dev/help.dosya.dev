---
{
  "articleId": "hc-two-factor-reenroll-after-recovery",
  "locale": "es",
  "revision": 1,
  "title": "Reconfigura la verificación en dos pasos tras recuperar el acceso",
  "summary": "Tras entrar con un código de recuperación, reconfigura la aplicación de autenticación de dosya. Sustituye el secreto anterior y confirma los códigos nuevos antes de cerrar sesión.",
  "category": "account",
  "articleSlug": "two-factor-reenroll-after-recovery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local mediante revisión de apps/web/src/pages/login-2fa.tsx, apps/api/src/pages/api/auth/2fa/verify.ts, apps/api/src/pages/api/me/2fa/disable.ts y apps/api/src/pages/api/me/2fa/verify-totp.ts. No se cambió la verificación en dos pasos en producción.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "reconfigurar verificación en dos pasos tras recuperar acceso",
    "operaciones de verificación en dos pasos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c361c472c480214b0e843d4d510ba364b6d385c0d56a372a406d0e7363b03971"
}
---
Un código de recuperación permite entrar una vez. No desactiva el factor de la aplicación de autenticación ni restaura el secreto perdido. Sustituye el factor desde la sesión de confianza antes de que finalice.

<figure class="help-screenshot"><a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp" alt="Reconfiguración tras recuperar el acceso: código de recuperación de un uso, Desactivar 2FA, nuevo secreto de autenticación y códigos nuevos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la sesión recuperada para eliminar el factor perdido, completar **Verificar y activar** y guardar el nuevo conjunto de códigos. <a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión con correo y contraseña, elige **Usar un código de recuperación**, introduce un código XXXX-XXXX y pulsa **Usar código de recuperación**. Se normalizan espacios y guiones. Un código aceptado se marca como usado de forma atómica.
2. La comprobación de inicio de sesión dura 5 minutos y permite 5 intentos. Los errores descuentan intentos: **Invalid code. N attempts remaining.** Al llegar al límite, aparece **Too many attempts. Please log in again.**
3. Abre **Perfil → Contraseña y 2FA**. Confirma que conoces la contraseña actual. Una cuenta solo OAuth debe establecer una antes de desactivar la verificación en dos pasos.
4. Pulsa **Desactivar**, introduce la contraseña y completa **Desactivar 2FA**. Se destruyen el secreto anterior y todos los códigos de recuperación antiguos restantes.
5. Pulsa de inmediato **Activar aplicación de autenticación**, escanea el QR nuevo, introduce el código de seis dígitos que genere la aplicación y pulsa **Verificar y activar**.
6. Guarda los diez códigos de recuperación nuevos y confirma la insignia **App de autenticación**.
7. Revisa las sesiones si perdiste el factor por robo o acceso no autorizado a la cuenta.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Ajustes de contraseña y 2FA con Contraseña y 2FA resaltado en la barra lateral y Activar aplicación de autenticación visible." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La fila visible de la aplicación de autenticación indica que no está activada y ofrece el botón para iniciar otra configuración. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Desde que desactivas el factor hasta que activas el nuevo, la cuenta queda brevemente sin segundo factor. Mantén privado el navegador autenticado y completa la sustitución sin dejarlo desatendido.

## Resultado esperado

El código de recuperación usado para entrar no puede reutilizarse y el secreto perdido ya no funciona. La aplicación nueva proporciona códigos TOTP válidos. Solo queda disponible el nuevo conjunto de códigos de recuperación.

## Guías relacionadas

- [Configura la verificación en dos pasos](/account/two-factor)
- [Recupera el acceso con un código](/account/two-factor-recovery)
