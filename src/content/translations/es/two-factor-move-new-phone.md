---
{
  "articleId": "hc-two-factor-move-new-phone",
  "locale": "es",
  "revision": 1,
  "title": "Pasa la verificación en dos pasos a un móvil nuevo",
  "summary": "Pasa el autenticador de dosya a otro móvil sin perder acceso. Conserva las opciones de recuperación y desactiva y reactiva la verificación de forma segura.",
  "category": "account",
  "articleSlug": "two-factor-move-new-phone",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en código local con apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/disable.ts y apps/api/src/pages/api/me/2fa/verify-totp.ts. No se hicieron cambios de verificación en dos pasos en producción.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "pasar verificación en dos pasos a otro móvil",
    "gestión de verificación en dos pasos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "87828d2a15950116c7e019f8a2f8149e26c488e067e82aa8bf5956cc93288f20"
}
---
La web no tiene un botón para cambiar de móvil. Debes desactivar la verificación en dos pasos y activar otra vez **App de autenticación**: sustituye el secreto y los códigos de recuperación. Conserva el móvil antiguo, la sesión actual y un código sin usar hasta completar la nueva configuración.

<figure class="help-screenshot"><a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp" alt="2FA en otro móvil: Desactivar, Contraseña actual, QR nuevo, Verificar y activar y nuevos códigos de recuperación." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El cambio borra el secreto y los códigos antiguos antes de registrar el nuevo móvil y probar otro inicio de sesión. <a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en un navegador de confianza y confirma que conoces la contraseña. Si solo accedes con OAuth, usa antes **Establecer una contraseña**: desactivar la verificación exige una contraseña.
2. Guarda un código de recuperación sin usar fuera de línea. No borres aún el móvil antiguo.
3. En **Perfil → Contraseña y 2FA**, pulsa **Desactivar**, introduce **Contraseña actual** y elige **Desactivar 2FA**. Una contraseña errónea devuelve **Incorrect password**.
4. Desactivar borra los secretos activos y pendientes del autenticador y todos los códigos de recuperación. La cuenta queda temporalmente sin segundo factor.
5. Pulsa **Activar aplicación de autenticación**, escanea el QR nuevo con el móvil nuevo, introduce seis dígitos recientes y pulsa **Verificar y activar**.
6. Guarda los 10 códigos nuevos. Confirma la insignia **App de autenticación** antes de cerrar sesión o borrar el móvil antiguo.
7. Prueba otro inicio de sesión con el móvil nuevo. El reto de verificación caduca a los 5 minutos y admite 5 intentos. Los fallos repetidos obligan a iniciar el acceso de nuevo.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Pantalla de contraseña y 2FA de dosya: App de autenticación sin activar y botón verde Activar aplicación de autenticación." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La captura muestra la fila del autenticador sin activar y el botón para configurarlo bajo la tarjeta Contraseña. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Desactivar y reactivar genera avisos de seguridad obligatorios. Si no hiciste alguna de esas acciones, cambia la contraseña y revisa las sesiones de inmediato.

## Resultado esperado

Solo el secreto del móvil nuevo genera códigos de autenticación válidos. El secreto anterior y todos los códigos de recuperación antiguos quedan invalidados. Cada uno de los diez códigos nuevos permite recuperar el acceso una vez.

## Guías relacionadas

- [Configura la verificación en dos pasos](/account/two-factor)
- [Recupera el acceso con 2FA](/account/two-factor-recovery)
