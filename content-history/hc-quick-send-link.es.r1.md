---
{
  "articleId": "hc-quick-send-link",
  "locale": "es",
  "revision": 1,
  "title": "Abre un enlace de Quick Send o soluciona uno que no funciona",
  "summary": "Descarga un archivo que alguien te ha enviado con Quick Send, consulta el tiempo que queda y descubre por qué un enlace de Quick Send dice que ya no funciona.",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a src/pages/send/[code].astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids,store}.ts, apps/api/src/pages/api/send/[code]/{meta,download,report}.ts y apps/api/migrations/0563_quick_send.sql. No se probaron en producción las descargas, las descargas reanudadas ni el formulario de denuncia.",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "enlace de quick send caducado",
    "this link no longer works",
    "descargar archivo de quick send",
    "enlace dosya.dev/send",
    "código de quick send incorrecto",
    "denunciar archivo de quick send",
    "falla la descarga de quick send"
  ],
  "sourceRevision": 1,
  "sourceHash": "ff461ccbf74af57d24f314e84afe1385479513e4bf647d6e5b617798dae06b81"
}
---
Cuando alguien te envía un archivo con Quick Send, recibes un enlace que empieza por dosya.dev/send/. No necesitas cuenta ni aplicación para descargarlo. El enlace solo funciona durante seis horas desde que el remitente terminó la subida, así que descarga el archivo poco después de recibirlo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="Cuatro paneles: la página de Quick Send con el nombre y el tamaño del archivo, la cuenta atrás, el botón Download y el archivo guardado en la carpeta de descargas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La cuenta atrás de la página es el único plazo. Cuando llega a cero, el archivo desaparece para todos. <a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué muestra la página

Un enlace que funciona muestra el nombre del archivo, su tamaño y «available for» seguido de las horas y minutos que quedan. Debajo está el botón **Download**. El archivo siempre se guarda como descarga y nunca se abre dentro del navegador. Abre solo archivos que esperabas.

Puedes volver a descargar el archivo, o pasar el enlace a otra persona, tantas veces como quieras hasta que se acabe el tiempo.

## Pasos

1. Abre el enlace tal como lo recibiste, sin añadir ni quitar caracteres.
2. Comprueba que el nombre y el tamaño del archivo coinciden con lo que te dijo el remitente.
3. Fíjate en el tiempo que queda junto a «available for».
4. Selecciona **Download** y elige dónde guardar el archivo si el navegador te lo pregunta.
5. Espera a que el navegador termine la descarga y abre el archivo desde tu carpeta de descargas.
6. Si el archivo parece incorrecto o dañino, abre **Report this file**, elige un motivo y selecciona **Send report**.

## Cuando la página dice This link no longer works

Todos los problemas muestran el mismo mensaje, **This link no longer works**, así que la página no puede decirte cuál ha ocurrido. Las causas habituales:

- **Han pasado las seis horas.** Eliminamos el archivo poco después de que caduque el enlace y no podemos restaurarlo. Pide al remitente que vuelva a enviarlo.
- **El código es incorrecto.** Un código tiene 12 caracteres, con letras minúsculas y los dígitos del 2 al 9. Nunca contiene 0, 1, o, l ni i. Es fácil equivocarse con un código copiado de una captura o dictado en voz alta, así que pide el enlace en texto.
- **La subida no llegó a terminar.** Si el remitente cerró la pestaña antes de tiempo, no se creó ningún enlace.
- **El archivo se denunció o se retiró.** Cuando varias personas distintas denuncian un archivo, el enlace deja de funcionar mientras lo revisamos.

## Problemas con la descarga

Si una descarga grande se detiene a medias, vuelve a empezarla. Se admiten los gestores de descargas que reanudan desde donde se quedaron. Si pides el archivo muchas veces en un minuto desde la misma conexión, tendrás que esperar un poco antes del siguiente intento. Cuando la cuenta atrás llega a cero, la página se recarga y el enlace deja de funcionar, así que empieza una descarga grande con tiempo de sobra.

## Resultado esperado

El archivo está en tu carpeta de descargas con el nombre que mostraba la página, y su tamaño coincide con el que indicaba la página.

## Guías relacionadas

- [Envía un archivo sin cuenta con Quick Send](/sharing/quick-send)
- [Resuelve un enlace para compartir no disponible](/sharing/unavailable-link)
- [Crea un enlace seguro para compartir archivos](/sharing/create-link)
