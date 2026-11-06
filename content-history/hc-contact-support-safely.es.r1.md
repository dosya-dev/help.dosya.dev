---
{
  "articleId": "hc-contact-support-safely",
  "locale": "es",
  "revision": 1,
  "title": "Qué incluir en una solicitud de soporte de dosya",
  "summary": "Prepara una solicitud de soporte con hora exacta, pasos y pruebas con datos ocultos. Mantén privadas contraseñas, códigos de recuperación y claves de API.",
  "category": "troubleshooting",
  "articleSlug": "contact-support-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Interfaz Obtener ayuda y Crear solicitud de soporte revisada localmente en apps/web/src/pages/support.tsx, validación de adjuntos en apps/web/src/components/support/attach-images.tsx y de longitud en apps/api/src/lib/validation-policy.generated.ts el 14/10/2026. El límite de adjuntos es 5 MiB (5.242.880 bytes), según MAX_BYTES y la constante MB compartida.",
  "related": [
    "hc-contact-support",
    "hc-support-privacy",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "qué incluir en una solicitud de soporte de dosya",
    "datos seguros para una solicitud de soporte",
    "ocultar datos en una captura para soporte",
    "nunca compartir claves de API con soporte"
  ],
  "sourceRevision": 2,
  "sourceHash": "e1db40f21ffcd059bfdf272f41aeac16a50d7adfc9013e1b9d1d23e7c1140f9f"
}
---
Antes de enviar una solicitud desde **Perfil → Obtener ayuda**, anota la acción, la hora exacta y zona horaria, resultado esperado y real, versión del cliente y error visible. Elimina contraseñas, códigos de acceso y recuperación, claves de API, cookies y tokens de enlaces privados del mensaje y los adjuntos.

Usa **Obtener ayuda** con sesión iniciada para ayuda sobre tu cuenta. Para ver todo el proceso de una solicitud, sigue [cómo contactar con soporte de dosya](/troubleshooting/contact-support).

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Formulario New support ticket de dosya con asunto breve, categoría técnica y detalles para reproducir el problema." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Usa **Crear solicitud de soporte** para una conversación privada sobre tu cuenta. Revisa asunto, descripción y cada imagen antes de seleccionar **Crear solicitud**. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: prepara datos útiles para soporte

1. Desde **Perfil**, abre **Obtener ayuda** y selecciona **Crear solicitud**.
2. En **Asunto**, indica la tarea fallida y el resultado en una línea.
3. En la descripción, enumera en orden las acciones exactas que causaron el problema.
4. Añade líneas **Esperado** y **Real** para aclarar la diferencia.
5. En la descripción, añade fecha, hora local y zona horaria. Si el fallo es intermitente, indica cuándo funcionó por última vez.
6. Añade la versión de la aplicación de dosya o del navegador y el sistema operativo.
7. Pega el error exacto en la descripción tras eliminar tokens, URL privadas y datos personales.

Usa una muestra sin datos sensibles si puedes reproducir el problema de forma segura. Para subidas o descargas, incluye tipo de archivo, tamaño aproximado, destino y progreso visible. Para protocolos o API, indica método, estado HTTP, hora e identificador de solicitud con datos privados ocultos.

## Datos que debes eliminar

No envíes contraseñas, códigos de verificación, de verificación en dos pasos o de recuperación, cookies de sesión, claves de API, secretos de S3, credenciales de WebDAV, URL privadas para compartir ni números completos de tarjeta. Soporte de dosya no necesita secretos de autenticación para investigar una solicitud.

Si un secreto aparece en el borrador o una captura, elimina el adjunto y ocúltalo en el texto. Si ya lo enviaste o expusiste, revócalo o renueva su valor primero e indica a soporte que lo sustituiste. Si no reconoces el acceso a tu cuenta, sigue [los pasos ante actividad sospechosa](/account/suspicious-activity).

## Prepara una captura con los datos privados ocultos

- Captura solo el control, estado o error necesario para explicar el problema.
- Tapa nombres de archivo privados, correos, rutas de usuario locales, datos de pago y tokens de enlaces.
- Revisa la imagen a tamaño completo tras ocultar los datos y antes de adjuntarla.
- Mantén legibles la etiqueta y el error para que soporte identifique el paso que falla.

El formulario admite hasta tres imágenes PNG, JPEG, WebP o GIF por mensaje, de hasta 5 MiB (5.242.880 bytes) cada una. Indica «Cada imagen debe ocupar menos de 5 MB.». Para más detalles, lee [cómo compartir datos de diagnóstico de forma segura](/troubleshooting/support-privacy).

## Resultado esperado

La solicitud describe un problema reproducible y aporta contexto suficiente sin secretos para investigarlo. Tras completarse **Crear solicitud**, la conversación se abre en **Abierto** y puedes añadir nuevas pruebas al mismo hilo.

## Guías relacionadas

- [Contacta con soporte y aporta información útil](/troubleshooting/contact-support)
- [Comparte datos de diagnóstico con soporte de forma segura](/troubleshooting/support-privacy)
- [Responde ante actividad sospechosa en la cuenta](/account/suspicious-activity)
