---
{
  "articleId": "hc-contact-support",
  "locale": "es",
  "revision": 1,
  "title": "Contacta con soporte y aporta información útil",
  "summary": "Abre una solicitud privada con pasos reproducibles, datos de diagnóstico seguros y capturas con datos ocultos para que soporte investigue sin recibir secretos de tu cuenta.",
  "category": "troubleshooting",
  "articleSlug": "contact-support",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Página actual Get help en inglés verificada localmente el 12/10/2026 con una cuenta y un espacio de trabajo de prueba aislados. Se confirmaron New ticket, la categoría técnica, asunto y descripción, el control para adjuntar imágenes y las pestañas Open y Closed. El código web y API confirmó la validación de longitud de asunto y mensaje, hasta tres imágenes PNG, JPEG, WebP o GIF por mensaje de hasta 5 MiB (5.242.880 bytes) cada una y los diagnósticos separados de Report a bug. No se envió la solicitud ni se creó ningún registro de soporte en producción. Se revisaron imagen y textos repetidos según las instrucciones de esta guía y el tema de la captura; migración: apps/help/scripts/rewrite-task-copy.mjs. No cambió el comportamiento del producto ni las imágenes. El límite exacto es MAX_BYTES = 5 * 1024 * 1024 (5.242.880 bytes); el error del formulario dice «under 5 MB».",
  "related": [
    "hc-failed-upload",
    "hc-sessions",
    "hc-navigate-web-app",
    "hc-two-factor"
  ],
  "keywords": [
    "contactar con soporte",
    "solicitud de soporte",
    "informar de un error",
    "datos de diagnóstico",
    "adjuntar captura",
    "problema técnico",
    "datos seguros para soporte"
  ],
  "sourceRevision": 3,
  "sourceHash": "e45b8cd978121b701aaadc84f0af2775828f54c1d7094eb8fb3a7ff20c9e6fb2"
}
---
Usa **Obtener ayuda** tras iniciar sesión en dosya para consultas privadas de cuenta, facturación o problemas técnicos. Explica la tarea, el resultado esperado, qué ocurrió y cuándo. Aporta contexto suficiente para reproducir el problema sin incluir contraseñas, códigos de verificación, claves ni enlaces privados.

Consulta primero [status.dosya.dev](https://status.dosya.dev/) si fallan varias páginas a la vez. Una incidencia conocida puede explicar lo ocurrido y evitar que repitas una acción arriesgada.

## Antes de empezar

- Inicia sesión en la cuenta de dosya afectada. La solicitud queda vinculada a ella y puede incluir el contexto del espacio de trabajo activo.
- Repite la acción una vez solo si es seguro. Anota el error exacto en lugar de repetir pagos, invitaciones, eliminaciones o transferencias grandes.
- Anota fecha y hora aproximadas y zona horaria. Si el fallo es intermitente, indica cuándo funcionó por última vez.
- Oculta los datos privados de las capturas antes de adjuntarlas: nombres de archivo, correos, tokens de enlaces, códigos de recuperación, datos de pago y contenido ajeno al problema.
- Nunca envíes contraseñas, códigos de verificación de seis dígitos ni de verificación en dos pasos, códigos de recuperación, cookies de sesión, claves de API, secretos de WebDAV/S3, URL privadas para compartir ni números completos de tarjeta.

## Pasos: abre una solicitud privada de soporte

1. En la aplicación web, abre el menú de perfil arriba a la derecha y elige **Obtener ayuda**.
2. Selecciona **Crear solicitud**.
3. Escribe un asunto breve con la acción y el resultado, como «La subida se detiene al reconectar». Evita asuntos como «Ayuda», que no identifican el problema.
4. Elige la categoría más adecuada. Usa **Problema técnico** para fallos de funcionamiento; elige cuenta, facturación, propuesta de función u otra si encaja mejor.
5. En la descripción, indica la tarea, los pasos exactos, el resultado esperado y el real, la hora y la zona horaria, versión de la aplicación o navegador y del sistema operativo, y el error visible.
6. Adjunta solo imágenes con datos privados ocultos que ayuden a localizar el control o error.
7. Comprueba que el mensaje no contenga secretos y selecciona **Crear solicitud** una sola vez.

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Diálogo New support ticket de dosya con un asunto breve y detalles para reproducir un problema técnico." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Un informe útil indica tarea, resultado esperado y real, hora, entorno y error. La cuenta y los datos son ejemplos locales ficticios; no se envió la solicitud. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Usa esta plantilla para la descripción

Copia los apartados que correspondan y sustituye los ejemplos:

```text
Task: Upload a 2 GB sample file to Onboarding samples.
Steps: Open Uploads, choose the file, disconnect Wi-Fi, then reconnect.
Expected: The upload resumes.
Actual: The item remains paused.
Time: 12 Oct 2026, 14:20 AEST.
Environment: Chrome 140 on macOS 15.
Error: Upload paused.
Frequency: Reproduced twice with this sample file.
Already tried: Reloaded once and confirmed enough workspace storage.
```

Usa un nombre de archivo de ejemplo sin datos sensibles cuando puedas. Si el problema solo afecta a un archivo confidencial, describe primero su tipo y tamaño aproximado. Soporte puede indicar si hace falta una transferencia privada; no adjuntes el original mediante el control habitual de capturas.

## Datos útiles según el problema

| Problema | Incluye | No incluyas |
| --- | --- | --- |
| Subida o descarga | Tipo, tamaño aproximado, destino, cambio de conexión, progreso, error exacto | Contenido confidencial, URL de descarga firmadas, cookies de sesión |
| Enlace para compartir | Si falla al crear, abrir o descargar; navegador; caducidad; hora | Token privado o contraseña del enlace en el primer mensaje |
| Sincronización de escritorio | Versión, sistema operativo, modo, ruta relativa afectada, última sincronización correcta | Rutas completas de tu carpeta personal si revelan nombres, contraseñas o archivos de claves |
| API, WebDAV o S3 | Protocolo, método o cliente, estado HTTP, hora, identificador de solicitud con datos ocultos | Cabeceras de autorización, claves de API, secretos de acceso o cuerpos completos con datos privados |
| Acceso a la cuenta | Correo, método de inicio de sesión, hora aproximada y error | Contraseñas, códigos de verificación o recuperación, tokens del proveedor de identidad |
| Facturación | Plan, fecha de factura o últimos cuatro dígitos solo si hacen falta, error | Número completo de tarjeta, código de seguridad o credenciales bancarias |

## Límites de solicitudes y adjuntos

El asunto admite hasta 200 caracteres y la descripción hasta 10.000. Cada mensaje admite hasta tres imágenes PNG, JPEG, WebP o GIF, de hasta 5 MiB (5.242.880 bytes) cada una.

Recorta o comprime las imágenes demasiado grandes, manteniendo legibles la etiqueta del control y el error. El control de imágenes no admite vídeos cortos de pantalla ni documentos. Describe la secuencia y espera a que soporte pida otro medio de transferencia si hace falta.

Para un problema del producto, **Informar de error** en **Obtener ayuda** abre otro proceso que puede recoger datos de diagnóstico estructurados. Revísalos antes de enviarlos. Usa **Crear solicitud** si necesitas una conversación con soporte o ayuda específica sobre tu cuenta.

## Resultado esperado

La solicitud aparece en **Abierto** con su categoría y primer mensaje. Vuelve a **Obtener ayuda** para leer respuestas y añadir los datos pedidos en la misma solicitud. Resuelto el problema, la conversación puede pasar a **Cerrada**.

## Límites de seguridad y privacidad

Soporte no necesita secretos de autenticación para investigar. Una respuesta legítima no debería pedir contraseñas, códigos de verificación en dos pasos o recuperación ni secretos completos de API. Si un registro diagnóstico contiene cabeceras de autorización, cookies, URL privadas, usuarios locales o rutas de archivo, elimina esos valores antes de pegarlo.

Las capturas adjuntas forman parte de la conversación de soporte, pero pueden revelar datos al personal que atiende la solicitud. Incluye solo el área mínima pertinente y usa datos ficticios u ocultos al reproducir un problema visual.

## Solución de problemas

**No se abre Obtener ayuda.** Comprueba que hayas iniciado sesión y recarga la aplicación web una vez. Consulta la página pública de estado. Si falla el acceso a la cuenta, usa la vía de soporte de la pantalla de inicio de sesión o verificación.

**Crear solicitud sigue desactivado.** Rellena asunto y descripción. No superes los 200 caracteres en el asunto ni los 10.000 en la descripción.

**Se rechaza una imagen.** Adjunta solo PNG, JPEG, WebP o GIF. Cada imagen debe ocupar como máximo 5 MiB (5.242.880 bytes) y cada mensaje puede incluir hasta tres.

**El problema afecta a un enlace para compartir privado o una clave de API.** No pegues el secreto. Describe la acción, la hora y el identificador con datos privados ocultos. Si ya se expuso, revócalo de inmediato e indica a soporte que lo has renovado.

**Ya hay una solicitud sobre el mismo problema.** Responde en ella para conservar el historial. Añade nuevas horas o resultados de las pruebas en lugar de abrir duplicados.

**Un error del navegador o la aplicación no muestra detalles.** Anota la página o función, la hora, la versión y la última acción correcta. Usa **Informar de error** si sus diagnósticos cubren el fallo o pregunta a soporte qué registro adicional puedes facilitar sin riesgo.

## Preguntas frecuentes

### ¿Envío mi contraseña por correo para que soporte reproduzca el problema?

No. Soporte no necesita tu contraseña ni códigos temporales de autenticación.

### ¿Puedo adjuntar el archivo que no consigo subir?

El formulario admite imágenes, no cualquier archivo original. Describe el tipo y el tamaño y adjunta una captura con datos privados ocultos. Si hace falta el original, espera a que soporte facilite un medio privado autorizado para transferirlo.

### ¿Abro otra solicitud para añadir novedades?

No. Añádelas a la solicitud existente en **Abierto** para conservar el historial y las horas en un mismo lugar.

### ¿Qué datos de fecha y hora son útiles?

Indica fecha, hora local y zona horaria. Así soporte puede localizar tu acción en los registros del servicio y de auditoría.

## Guías relacionadas

- [Recupera una subida fallida o interrumpida](/troubleshooting/failed-upload)
- [Revisa las sesiones activas](/account/sessions)
- [Navega por la aplicación web](/account/navigate-web-app)
- [Activa la verificación en dos pasos](/account/two-factor)
