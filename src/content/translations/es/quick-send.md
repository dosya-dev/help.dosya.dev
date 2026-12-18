---
{
  "articleId": "hc-quick-send",
  "locale": "es",
  "revision": 1,
  "title": "Envía un archivo sin cuenta con Quick Send",
  "summary": "Usa Quick Send en dosya.dev/send para subir un archivo de hasta 1 GB, copiar un enlace que funciona durante seis horas y saber cuándo te conviene más un enlace para compartir de tu cuenta.",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a src/pages/send/index.astro, src/pages/send/[code].astro, src/components/send/{SendWidget,SendLimitsTable}.astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids}.ts, apps/api/src/pages/api/send/init.ts, apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts y apps/api/migrations/0563_quick_send.sql. No se probaron en producción las subidas, la comprobación antibots ni el límite diario.",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "quick send",
    "enviar archivo sin cuenta",
    "enviar archivo grande gratis",
    "subir archivo de forma anónima",
    "enlace temporal para un archivo",
    "dosya.dev/send",
    "enviar enlace de archivo sin registrarse"
  ],
  "sourceRevision": 1,
  "sourceHash": "f02faf3215025afe047171a3d0470acbaaaa7f2d17be39aa241ecda3a14e07d2"
}
---
Quick Send es una página de dosya.dev que convierte un archivo en un enlace de descarga, sin cuenta y sin dirección de correo por ninguna de las dos partes. El enlace dura seis horas desde que termina la subida, y después eliminamos el archivo. Va bien para una entrega puntual, como un vídeo para una revisión rápida o un instalador para un amigo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="Cuatro paneles: elegir un archivo en dosya.dev/send, el porcentaje de subida, el enlace listo con Copy link y la hora a la que deja de funcionar el enlace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un archivo, un enlace, seis horas. Guarda tu propia copia, porque un archivo caducado no se puede recuperar. <a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Los límites

- **Tamaño del archivo:** un archivo por enlace, de hasta 1 GB. Para enviar una carpeta o varios archivos, comprímelos antes en un zip y envía el zip.
- **Duración del enlace:** seis horas, contadas desde que termina la subida. No se puede cambiar.
- **Subidas:** cinco archivos al día por conexión. Una conexión compartida, como la red de una oficina o la salida de una VPN, comparte ese recuento.
- **Descargas:** todas las que quiera el destinatario mientras el enlace esté activo.

Quick Send funciona igual tanto si has iniciado sesión en dosya como si no. El archivo no entra en ningún espacio de trabajo y no usa tu almacenamiento.

## Pasos

1. Abre [dosya.dev/send](https://dosya.dev/send/) en cualquier navegador, en un ordenador o en un móvil.
2. Selecciona **Choose a file** o suelta el archivo en el recuadro.
3. Espera mientras aparece **One moment…**. Aquí se hace una breve comprobación antibots, normalmente sin ningún desafío.
4. Sigue el porcentaje bajo **Sending your file…** y mantén la pestaña abierta hasta que termine.
5. Cuando aparezca **Your link is ready**, selecciona **Copy link** y pega el enlace en un chat, un correo o un SMS.
6. Lee la línea bajo el botón, que indica cuándo deja de funcionar el enlace, y díselo al destinatario.

Para enviar otra cosa, selecciona **Send another file**.

## Si la subida se detiene

La página indica el problema. **That file is too big** significa que el archivo supera 1 GB. **You have sent 5 files today** muestra la hora a partir de la que puedes volver a enviar. **We could not check you are a person** te pide que recargues la página y lo intentes de nuevo. **The upload stopped** suele deberse a una conexión caída: selecciona **Try again**. Si cierras la pestaña durante la subida, no se puede reanudar, así que empieza de nuevo.

## Cuándo es mejor un enlace para compartir de tu cuenta

Quick Send funciona de una sola manera, y es a propósito. Si necesitas una contraseña, tu propia fecha de caducidad, un límite de descargas, un registro de quién abrió el archivo o un archivo de más de 1 GB, súbelo a tu espacio de trabajo de dosya y crea ahí un enlace para compartir. Una cuenta gratuita incluye 5 GB de almacenamiento. Consulta [Crea un enlace seguro para compartir archivos](/sharing/create-link).

## Resultado esperado

Tienes un enlace con la forma dosya.dev/send/ seguida de un código de 12 caracteres. Al abrirlo se ven el nombre del archivo, su tamaño, el tiempo que queda y un botón **Download**. Pasadas seis horas, el mismo enlace muestra **This link no longer works**.

## Guías relacionadas

- [Abre un enlace de Quick Send o soluciona uno que no funciona](/sharing/quick-send-link)
- [Crea un enlace seguro para compartir archivos](/sharing/create-link)
- [Fija y comprueba la caducidad real de un enlace](/sharing/link-expiry)
- [Protege con contraseña un enlace para compartir archivos](/sharing/password-link)
- [Enviar archivos entre dispositivos por la red local](/sharing/lan-transfer)
