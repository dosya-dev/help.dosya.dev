---
{
  "articleId": "hc-two-factor-scan-qr-safely",
  "locale": "es",
  "revision": 1,
  "title": "Escanea el QR de autenticación con seguridad",
  "summary": "Escanea el QR de dosya localmente, protege el secreto compartido que contiene y confirma el código de seis dígitos sin exponer credenciales.",
  "category": "account",
  "articleSlug": "two-factor-scan-qr-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de código en apps/web/src/pages/profile/password.tsx y apps/api/src/lib/totp.ts. No se cambió la verificación en dos pasos en producción.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "escanear QR de autenticación con seguridad",
    "Operaciones de verificación en dos pasos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "835ec83b5f986ff9e276672a69f87ebb3f6e2fd13d184c51f5a0585d4ea4e166"
}
---
El QR contiene el mismo secreto compartido sin cifrar que aparece debajo. Quien copie cualquiera de los dos puede generar tus códigos futuros. Trata la pantalla de configuración como una contraseña.

<figure class="help-screenshot"><a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp" alt="Configuración segura: activar la aplicación, generar el QR localmente, escanear en dispositivos controlados, verificar y guardar los códigos aparte." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La configuración mantiene el secreto reutilizable del QR en dispositivos que controlas y exige un código nuevo de seis dígitos para activarse. <a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Usa un dispositivo privado y abre **Perfil → Contraseña y 2FA → Activar aplicación de autenticación**.
2. dosya genera el QR dentro del navegador a partir de la URI otpauth. No la envía a un servicio externo de imágenes QR.
3. Escanéalo con una aplicación de autenticación que controles. Si falla, introduce el secreto mostrado a mano.
4. Confirma que la entrada identifica **dosya.dev** y el correo de tu cuenta. La URI indica SHA-1, seis dígitos y periodos de 30 segundos.
5. No envíes el QR ni el secreto por chat, correo, solicitudes de soporte o capturas. La imagen QR es una credencial reutilizable, no un código de acceso de un solo uso.
6. Escribe un código nuevo en **Código de 6 cifras** y elige **Verificar y activar**. dosya acepta un intervalo adyacente de 30 segundos a cada lado por desfases de reloj.
7. Cuando aparezcan los códigos de recuperación, guárdalos aparte y cierra el diálogo con **Listo**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Ajustes antes de configurar el QR: aplicación de autenticación desactivada y Activar aplicación de autenticación resaltado en verde." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Contraseña y 2FA muestra la aplicación de autenticación desactivada sobre el botón verde de activación. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si expusiste el QR antes de confirmar, cancela y vuelve a configurar para generar otro secreto pendiente. Si ocurrió tras activarlo, sustituye el factor desactivándolo y activándolo otra vez bajo tu control.

## Resultado esperado

La aplicación de autenticación genera códigos que dosya verifica. El QR solo permanece en dispositivos de configuración que controlas y los ajustes muestran **App de autenticación**. Escanear sin **Verificar y activar** no activa la verificación en dos pasos.

## Guías relacionadas

- [Configura la verificación en dos pasos](/account/two-factor)
- [Recuperación de la verificación en dos pasos](/account/two-factor-recovery)
