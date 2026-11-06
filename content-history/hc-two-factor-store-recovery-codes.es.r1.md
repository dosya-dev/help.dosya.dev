---
{
  "articleId": "hc-two-factor-store-recovery-codes",
  "locale": "es",
  "revision": 1,
  "title": "Guarda los códigos de recuperación de dosya",
  "summary": "Guarda sin conexión los diez códigos de recuperación de dosya. Aprende a usarlos una sola vez y a regenerarlos si una copia se pierde o queda expuesta.",
  "category": "account",
  "articleSlug": "two-factor-store-recovery-codes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local mediante revisión de apps/web/src/pages/profile/password.tsx, apps/api/src/lib/recovery.ts y apps/api/src/pages/api/me/2fa/recovery-codes.ts. No se cambió la verificación en dos pasos en producción.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "guardar códigos de recuperación",
    "operaciones de verificación en dos pasos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ce4364fc5ed4891f6e14ff6129cac6ff1de4cadbad3b04e761a92132835916d3"
}
---
Al activar la aplicación de autenticación aparecen 10 códigos de recuperación XXXX-XXXX. dosya los muestra en texto sin cifrar en esa respuesta y guarda sus hashes. Cada código válido solo permite iniciar sesión una vez.

<figure class="help-screenshot"><a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp" alt="Conservación de los diez códigos: Copiar todo o Descargar, uso único y Regenerar códigos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El flujo mantiene los códigos separados del móvil con la aplicación de autenticación y muestra que regenerarlos invalida todos los anteriores. <a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Códigos de recuperación**, elige **Copiar todo** para un gestor de contraseñas fiable o **Descargar** para guardar dosya-recovery-codes.txt.
2. Guarda los códigos fuera del móvil con tu aplicación de autenticación. Una copia en el mismo dispositivo perdido no ayuda.
3. Al iniciar sesión, elige **Usar un código de recuperación**, introduce un código y pulsa **Usar código de recuperación**. Se normalizan mayúsculas, espacios y guiones.
4. Tras usarlo, el servidor marca el código como usado. La fila de ajustes indica cuántos de los diez originales quedan.
5. Si una copia queda expuesta o quedan pocos códigos, pulsa **Regenerar códigos**. Introduce la contraseña actual y pulsa **Regenerar**.
6. Se borran todos los códigos antiguos antes de generar diez nuevos. El aviso **Esto invalida tus códigos actuales** es literal e irreversible.
7. Si la cuenta no tiene contraseña, establece una primero. Regenerar está desactivado porque exige confirmar la contraseña.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Pantalla de contraseña y 2FA antes de activarla: aplicación de autenticación sin activar y botón Activar aplicación de autenticación." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La captura muestra **Contraseña**, **Verificación en dos pasos** y la fila inicial **App de autenticación** con el botón verde **Activar aplicación de autenticación**. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Sin contraseña aparece **Contraseña necesaria — Introduce tu contraseña actual para continuar.** Si es incorrecta, devuelve **Incorrect password**. Solo se regeneran códigos para la verificación en dos pasos mediante aplicación de autenticación.

## Resultado esperado

Tienes una copia separada y protegida de los diez códigos actuales y sabes cuántos quedan. Tras regenerarlos, ningún código antiguo permite autenticarte y un aviso de seguridad obligatorio deja constancia de la sustitución.

## Guías relacionadas

- [Configura la verificación en dos pasos](/account/two-factor)
- [Recupera el acceso con un código](/account/two-factor-recovery)
