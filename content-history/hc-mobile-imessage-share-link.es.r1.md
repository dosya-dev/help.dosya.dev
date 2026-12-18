---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "es",
  "revision": 1,
  "title": "Envía un enlace de dosya desde la app Mensajes",
  "summary": "Usa la app de dosya en el cajón de Mensajes del iPhone para elegir un archivo del espacio de trabajo y poner un enlace para compartir en la conversación, con caducidad y contraseña opcional.",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js, apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/app.config.ts y apps/api/src/lib/share/create.ts. No se probó en un iPhone físico: el nombre y la posición del botón de apps de Mensajes vienen de iOS y cambian entre versiones de iOS, y no se revisó la vista previa de la página del enlace que ven los destinatarios.",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya en iMessage",
    "enviar enlace de dosya en Mensajes",
    "app de iMessage de dosya",
    "compartir enlace de archivo en Mensajes del iPhone",
    "cajón de Mensajes dosya",
    "Desbloquea dosya.dev en Mensajes",
    "caducidad y contraseña del enlace en iMessage"
  ],
  "sourceRevision": 1,
  "sourceHash": "e6bba68d4e837a480d30a1824648ae37dde0334ff19874de81339f26e2cfbbe4"
}
---
La aplicación de dosya para iPhone incluye una pequeña app para Mensajes. Te permite recorrer tus espacios de trabajo dentro de una conversación, tocar un archivo y obtener un enlace para compartirlo escrito en el campo del mensaje. El archivo en sí no se adjunta: los destinatarios reciben un enlace, así que funciona igual con iMessage, con SMS y con personas que usan otros móviles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir dosya desde el cajón de apps de Mensajes, elegir un archivo, configurar las opciones del enlace y enviar el enlace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Al tocar un archivo se crea un enlace para compartir nuevo y se coloca en tu mensaje, listo para enviarlo. <a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Inicia sesión en la aplicación de dosya en el mismo iPhone. La app de Mensajes usa esa sesión. Si no has iniciado sesión, muestra «Inicia sesión en dosya para usarlo aquí.» con un botón **Abrir dosya**.

Tu rol en el espacio de trabajo necesita permiso para crear enlaces para compartir, y las reglas que haya fijado un administrador para los enlaces se siguen aplicando. Los espacios de trabajo de Vault y las carpetas bajo un bloqueo de carpeta no aparecen.

## Encontrar el archivo

Si eres miembro de más de un espacio de trabajo, el nombre del espacio de trabajo de la parte superior es un menú. En el nivel superior de un espacio de trabajo ves **Recientes**, con sus archivos más nuevos, seguido de las carpetas y de **En esta carpeta**. Arrastra el cajón hacia arriba hasta la vista a altura completa para que aparezca el campo **Buscar**. Mensajes recuerda el último espacio de trabajo desde el que enviaste.

## Ajustes del enlace

La barra que hay bajo la lista muestra qué usará el próximo enlace, por ejemplo «Caduca · Por defecto». Toca **Opciones** para abrir **Ajustes del enlace**:

- **Caduca:** **Por defecto** (el ajuste propio del espacio de trabajo), **24 horas**, **7 días**, **30 días**, **90 días** o **Nunca**. Con el plan gratuito, los enlaces duran como mucho 7 días, elijas lo que elijas.
- **Contraseña (opcional):** al menos 8 caracteres. Se aplica solo al próximo enlace y después se borra, mientras que la caducidad que elegiste se mantiene.

Después de enviar, la barra muestra la fecha de caducidad que ha recibido realmente el enlace.

## Pasos

1. Abre una conversación en Mensajes y toca el botón de apps junto al campo del mensaje.
2. Elige **dosya** en la lista de apps.
3. Elige el espacio de trabajo en el menú de la parte superior y abre la carpeta donde está tu archivo.
4. Toca **Opciones** si quieres otra caducidad o una contraseña, y después toca **Listo**.
5. Toca el archivo. Aparece un indicador de carga en su fila mientras se crea el enlace, y después el enlace aparece en el campo del mensaje.
6. Pulsa Enviar en Mensajes y comprueba que la barra muestra la caducidad que esperabas.

Cada toque crea un enlace distinto. Para que uno deje de funcionar más adelante, revócalo como cualquier otro enlace para compartir.

## Con el Bloqueo de app activado

Si tienes configurado el **Bloqueo de app** en dosya y la aplicación está bloqueada, el cajón de Mensajes muestra un candado y **Desbloquea dosya.dev** en lugar de tus espacios de trabajo y los nombres de tus carpetas. Toca **Abrir dosya**, desbloquéala y vuelve a la conversación. No se crea ningún enlace mientras el bloqueo está activo.

## Resultado esperado

El campo del mensaje contiene un enlace de dosya, la persona lo recibe cuando pulsas Enviar y la barra bajo la lista muestra la caducidad real del enlace.

## Guías relacionadas

- [Comparte un archivo de dosya desde el móvil](/sharing/mobile-share)
- [Revoca un enlace para compartir](/sharing/revoke-link)
- [Fija y comprueba la caducidad real de un enlace](/sharing/link-expiry)
- [Protege con contraseña un enlace para compartir archivos](/sharing/password-link)
- [Configurar un PIN y el desbloqueo biométrico en el móvil](/account/mobile-biometric-lock)
