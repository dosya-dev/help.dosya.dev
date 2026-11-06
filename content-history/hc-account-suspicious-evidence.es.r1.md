---
{
  "articleId": "hc-account-suspicious-evidence",
  "locale": "es",
  "revision": 1,
  "title": "Documenta actividad sospechosa de la cuenta para soporte",
  "summary": "Guarda la hora de la sesión, el dispositivo, el navegador, la IP y la ubicación disponibles para soporte. Mantén en privado contraseñas, códigos, cookies y claves.",
  "category": "account",
  "articleSlug": "account-suspicious-evidence",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/profile/sessions.tsx, apps/web/src/pages/profile/shared.tsx y apps/api/src/pages/api/me/sessions/index.ts el 14/10/2026. No se probó la recepción de solicitudes de soporte en producción.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "pruebas de actividad sospechosa en la cuenta",
    "revisión de sesiones y seguridad de la cuenta",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "56bc9319fb3feb93ad4ebcc3481509648529fd61e577b5d6a97981a38adbdafd"
}
---
Usa **Perfil → Sesiones** para identificar un inicio de sesión desconocido antes de contactar con soporte. La lista es de toda la cuenta y requiere una sesión autenticada de navegador.


<figure class="help-screenshot"><a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp"><img src="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp" alt="Sesiones activas: revisar un dispositivo desconocido, insignia Actual y Revocar todas las demás sesiones." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Guarda primero los datos de la sesión sospechosa. Usa después Revocar todas las demás sesiones y espera a Sesiones revocadas. <a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Busca la fila sospechosa en **Sesiones activas**. Anota dispositivo, navegador, IP o ubicación disponibles y tiempo relativo de actividad. Indica si otra fila lleva **Actual**.
2. Anota la zona horaria del dispositivo y la URL exacta de dosya o identificador del espacio de trabajo o archivo afectado. Describe la acción observada y cuándo ocurrió por primera y última vez.
3. Guarda los avisos o errores tal cual aparecen. Incluye una captura con los datos sensibles ocultos si aclara la fila o el recurso afectado.
4. Elige **Revocar todas las demás sesiones** si no reconoces alguna sesión distinta de la actual. Si funciona, aparece **Sesiones revocadas** y se cierran esas sesiones. La actual se conserva.
5. Envía las pruebas a soporte por la vía privada. Excluye contraseñas, códigos de verificación por correo o en dos pasos, claves de recuperación, claves de API, cookies de sesión, contraseñas de enlaces y datos completos de tarjetas.

La revocación conjunta elimina las otras sesiones de navegador, marca como revocados los otros tokens móviles y programa la invalidación de sus cachés. No recupera trabajo sin guardar. Si la fila sospechosa es la actual, protege la cuenta desde otro dispositivo de confianza y cambia la contraseña: el control conserva expresamente la sesión que hace la petición.


<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Página Sesiones con dispositivo, navegador, IP o ubicación, tiempo de actividad y estado Actual para documentar pruebas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anota las pruebas de las filas de sesión y excluye del informe contraseñas, códigos, cookies y claves de seguridad. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Soporte recibe una secuencia reproducible vinculada a una sesión y un recurso concretos, sin revelar credenciales reutilizables. Tras revocar, siguen la sesión actual, las credenciales de Archivos o File Provider vinculadas al mismo dispositivo y cualquier sesión autenticada después.

Si Sesiones indica **No hay sesiones** o no carga, recarga sin cerrar sesión y anota la hora del fallo. Si falla la revocación conjunta, aparece **No se pudo revocar.** con el mensaje del servidor. No des por cerradas las otras sesiones hasta ver **Sesiones revocadas**.

## Guías relacionadas

- [Revisa las sesiones activas](/account/sessions)
- [Responde a actividad sospechosa](/account/suspicious-activity)
