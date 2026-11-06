---
{
  "articleId": "hc-suspicious-activity",
  "locale": "es",
  "revision": 1,
  "title": "Actúa ante actividad sospechosa en la cuenta",
  "summary": "Contén un inicio de sesión o cambio desconocido: protege el correo, cambia la contraseña, revoca sesiones y claves, revisa la actividad y contacta con soporte.",
  "category": "account",
  "articleSlug": "suspicious-activity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron los controles actuales de contraseña, sesiones, claves de API, actividad de espacios de trabajo y soporte privado frente a la app local actual y pruebas automatizadas relacionadas el 12/10/2026. Es un proceso de contención, sin garantía de análisis forense completo. Se revisaron imagen y texto repetido frente a las instrucciones y el tema de la captura de esta guía. Migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios en comportamiento ni imágenes del producto. Corrección puntual comprobada el 23/10/2026 en apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts y src/pages/contact.astro. Se precisaron la propagación de la caché y la conservación de credenciales vinculadas al solicitante cuando procede, se ajustaron las instrucciones de revocación web y contacto sin sesión y se distinguió la ventana TOTP de tres intervalos de la tolerancia al desfase del reloj. La fecha de revisión completa y las capturas mantienen su alcance original. No se actuó sobre cuentas de producción.",
  "related": [
    "hc-sessions",
    "hc-api-key",
    "hc-workspace-activity",
    "hc-contact-support"
  ],
  "keywords": [
    "actividad sospechosa",
    "cuenta comprometida",
    "dispositivo perdido",
    "revocar sesión",
    "renovar clave de API",
    "incidente de seguridad"
  ],
  "sourceRevision": 3,
  "sourceHash": "e1097eb6903dc69f2f57cdeeeab9931bdc7ffcc2d459b334d2db03c0e0cdcd11"
}
---
Si no reconoces un inicio de sesión, mensaje de restablecimiento de contraseña, acción de API o cambio del espacio de trabajo, protege la cuenta desde un dispositivo de confianza. Conserva datos útiles sin retrasar la contención ni revelar secretos.

## Antes de empezar

- Usa un dispositivo de confianza y protege el correo vinculado a dosya.
- Anota la hora, la acción visible y el espacio de trabajo o recurso afectado. No copies contraseñas, códigos de un solo uso o recuperación, secretos de claves de API ni enlaces privados.
- Si no puedes iniciar sesión, usa primero las guías de recuperación de contraseña y del segundo factor.

## Pasos para contener el acceso a la cuenta

1. Cambia la contraseña de dosya en **Perfil → Contraseña y 2FA**. Si no puedes entrar, pide restablecerla.
2. Confirma que está activa la verificación en dos pasos y sustituye los códigos de recuperación si pudieron quedar expuestos.
3. Abre **Perfil → Sesiones** e identifica **Actual**. La web no permite revocar una fila. Usa **Revocar todas las demás sesiones** para revocar otras credenciales y conservar al solicitante y sus credenciales locales vinculadas directamente. Tras propagarse la invalidación de la caché, actualiza la lista. Si tienes otro dispositivo que controles, verifica allí el rechazo con una petición autenticada nueva.
4. Abre **Perfil → Claves API**. Revoca primero las claves desconocidas o que puedan haber quedado expuestas, incluidas las guardadas en un dispositivo perdido. Crea credenciales nuevas solo para las integraciones de confianza. Las cachés de autorización de API pueden conservar brevemente el acceso antiguo mientras se propaga la invalidación.
5. Revisa integraciones y apps de IA conectadas. Desconecta las desconocidas.
6. Abre **Actividad** en cada espacio de trabajo importante y filtra por hora, miembro y acción relevantes.
7. Busca accesos inesperados en miembros, enlaces de invitación, enlaces para compartir y solicitudes de archivos.
8. Contacta con soporte privado con pruebas sin datos sensibles si no conoces el origen o el alcance.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sesiones activas de dosya: dispositivo actual y otros con sesión, con controles para revisar el acceso a la cuenta." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Revisa primero los dispositivos con sesión y revoca los desconocidos. Revocar sesiones no sustituye la renovación de las claves de API. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Claves de API de dosya: credenciales con nombre y controles para revisar y revocar el acceso mediante programas." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Revisa las claves de API por separado. Revoca y sustituye cualquier credencial que pudiera haberse copiado del dispositivo o servicio afectado. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Tras propagarse la invalidación de la caché, las sesiones y credenciales revocadas ya no autorizan peticiones nuevas. Iniciar sesión con contraseña exige la nueva y sigue aplicándose el segundo factor registrado. Los métodos OAuth vinculados son independientes. La actividad del espacio de trabajo y el estado actual de los recursos ofrecen una vista limitada de las acciones registradas que puedes incluir en una solicitud de soporte.

## Límites de la investigación

- Revocar sesiones no revoca claves de API. Revocar claves no cierra sesiones del navegador.
- Cambiar contraseñas no deshace cambios ya hechos en archivos, enlaces, miembros o ajustes.
- El registro de actividad recoge eventos y metadatos compatibles. No inspecciona el contenido ni garantiza un análisis forense completo.
- La geolocalización de IP puede reflejar una VPN, proxy, operador o pasarela corporativa.
- Las claves y el estado de desbloqueo de Vault tienen sus propios límites de recuperación y destrucción.
- Nunca publiques pruebas con URL privadas, direcciones IP o identificadores de cuenta.

## Solución de problemas

**No puedo acceder.** Protege el correo, restablece la contraseña y usa un código de recuperación guardado si está activa la verificación en dos pasos con una aplicación.

**He perdido un dispositivo.** Desde uno de confianza, revoca otras sesiones y claves quizá expuestas del dispositivo perdido, desconecta integraciones desconocidas y revisa la actividad reciente del espacio de trabajo. Confirma que la credencial no aparece al actualizar la lista. No necesitas probar el dispositivo perdido.

**Se unió un miembro desconocido.** Revoca los enlaces de invitación activos, elimina al miembro, revisa los cambios de rol y carpeta y conserva las fechas y horas de actividad.

**Cambiaron archivos o ajustes.** Usa el proceso de restauración o administración adecuado. El registro de actividad no revierte los cambios.

**Soporte necesita pruebas.** Envía la hora aproximada, el correo de la cuenta, el espacio de trabajo, la acción, el resultado y el ID de petición o sesión por [soporte privado](https://app.dosya.dev/support). No incluyas secretos en la solicitud de soporte.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Gestiona claves de API](/developers/api-key)
- [Interpreta la actividad y auditoría del espacio de trabajo](/workspaces/activity)
- [Contacta con soporte con información útil](/troubleshooting/contact-support)
