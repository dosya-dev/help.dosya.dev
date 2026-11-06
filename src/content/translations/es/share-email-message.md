---
{
  "articleId": "hc-share-email-message",
  "locale": "es",
  "revision": 1,
  "title": "Envía un enlace para compartir con un mensaje",
  "summary": "Envía una URL de dosya y una nota de 500 caracteres a hasta 50 personas. Interpreta los detalles de entrega web y el resultado más sencillo del móvil.",
  "category": "sharing",
  "articleSlug": "share-email-message",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 2026-10-14 con apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/hooks.ts, apps/api/src/lib/share/email.ts, apps/api/src/pages/api/files/[id]/share-email.ts y apps/api/src/pages/api/files/share-message-cap.unit.test.ts. Estado de producción: no se envió ningún correo.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "enviar enlace para compartir con mensaje",
    "enviar archivo de nube por correo",
    "destinatarios de archivos compartidos",
    "compartir por correo con dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "874a252ad81f323f577bf9272123dddf4765654a136a06f9adaa54ac3b2e1f01"
}
---
dosya crea una URL, la envía a una lista y añade una nota personal opcional al correo con identidad visual. La nota da contexto; caducidad, contraseña, solo lectura, límites de descarga y verificación de destinatarios siguen controlando el acceso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-email-message-workflow-map-2026-10-14.webp" alt="Compartir por correo: destinatarios, nota personal limitada, política de enlace y resultado de envío." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Da contexto en la nota. Usa otro canal para los secretos y controla el acceso con los ajustes del enlace. <a class="workflow-map-full" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites y comportamiento de entrega

Un enlace acepta hasta 50 correos normalizados y únicos. El mensaje opcional admite 500 caracteres tras recortar espacios. La API devuelve **Message is too long (max 500 characters)** para una nota mayor, antes de crear el enlace. No escribas contraseña, código de verificación ni contenido confidencial: lo recibe cada destinatario elegido.

Enviar exige **Crear enlaces para compartir** y acceso al destino. Se aplican las reglas del espacio de trabajo y los límites de Free. Los destinatarios registrados pueden recibir también aviso en su bandeja de la aplicación y notificación push. Los externos reciben el correo con URL.

## Pasos

1. Abre **Compartir** del archivo o carpeta. En la web puedes elegir varios archivos para un enlace de conjunto.
2. Elige **Por correo** en la web o **Enviar por correo** en el móvil.
3. Añade direcciones en **Destinatarios** o **Para**. Quita las que no deban recibirlo.
4. Escribe una nota breve en **Mensaje** (en la web, **Mensaje (opcional)**), con la acción y el plazo, hasta 500 caracteres.
5. Decide si activar **Solo estas personas pueden abrirlo.** Si está activada, exige verificar el correo invitado; si no, permite usar una URL reenviada.
6. Revisa **Caduca en** o **Caduca** y configura contraseña y restricciones de descarga.
7. Pulsa **Enviar** en la web o **Enviar a N personas** en el móvil.
8. Lee el resultado antes de cerrar. La web confirma **Se ha compartido con N destinatarios.** si todos se envían, e identifica fallos si son parciales. El móvil muestra **Correo enviado** con cualquier respuesta HTTP correcta.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Estadísticas tras compartir por correo para revisar verificación, aperturas y descargas, no el transporte del mensaje." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Las estadísticas empiezan con verificación y acceso al enlace. No prueban la entrega por correo de la nota. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Interpreta el resultado del envío

La web muestra **Se ha compartido en privado** para entrega restringida o **Se ha compartido** para pública. Con fallos parciales indica **Se envió a X de N. No se pudo contactar con: dirección...**. Los fallos no cancelan los correos enviados correctamente ni quitan el enlace creado.

El móvil omite el número de envíos y las direcciones a las que no se pudo enviar. Muestra **Correo enviado** si HTTP responde correctamente, aunque solo se haya contactado con parte de los destinatarios. Usa la web para saber qué correos fallaron. Si fallan todos, el servidor devuelve **Could not send email**. Revisa **Compartido** antes de reenviar: el enlace se crea antes del correo.

**Registro de accesos** del propietario registra aperturas y descargas, no entrega SMTP. En enlaces restringidos, **Invitado** pasa de **Sin abrir** a **Verificado** tras verificar el código. Un envío público no prueba qué propietario de buzón usó una URL reenviada.

## Resultado esperado

Cada dirección a la que se envía correctamente recibe la misma URL con sus controles de acceso y la misma nota. La web detalla entrega completa o parcial; el móvil solo confirma que la solicitud se ha completado correctamente. Las estadísticas empiezan al verificar, abrir o descargar.

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Lee la actividad del enlace](/sharing/link-activity)
