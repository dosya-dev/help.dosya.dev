---
{
  "articleId": "hc-remote-download-address-not-allowed",
  "locale": "es",
  "revision": 2,
  "title": "Entiende el error de descarga remota «Dirección no permitida»",
  "summary": "Sustituye la dirección bloqueada, local, privada, sin HTTPS o redirigida por una URL HTTPS pública de archivo. Confirma que dosya acepta la nueva descarga.",
  "category": "integrations",
  "articleSlug": "remote-download-address-not-allowed",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local de la guía del error de descarga remota «Dirección no permitida» frente a la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/ssrf-guard.ts`, `apps/api/src/lib/remote-download/probe.ts` y `apps/api/src/pages/api/remote-downloads/index.ts`. `apps/web/src/router.tsx` y los controladores API correspondientes siguen dando acceso a la pantalla en producción. No se describe comportamiento sin publicar. Revisado el 2026-12-18 para los límites de descargas remotas según el plan, en apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "descarga remota dirección no permitida",
    "Detalles de fallos en descargas remotas",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "6353497320193fd96ba56c6f91a1b8885fc28249782a2796204ab307bf00a845"
}
---
dosya solo admite orígenes HTTPS públicos para descargas en el servidor. La protección de direcciones rechaza entradas no seguras antes de crear la tarea. Por eso, aparece **This address isn’t allowed** en el aviso **No se pudo iniciar la descarga.**, sin un elemento fallido en la tabla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" alt="Cuatro pasos para entender una dirección rechazada: Revisa la URL y sus redirecciones; anota el esquema, el host, el puerto y la dirección final. Descarta destinos locales o privados; usa HTTPS público en el puerto 443. Envía una vez la URL del archivo público, pulsa Obtener archivo y espera el aviso. Comprueba el aviso Descarga iniciada y la nueva fila Queued correspondiente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema recorre el error de dirección no permitida desde «Revisa la URL y sus redirecciones; anota el esquema, el host, el puerto y la dirección final.» hasta «Descarta destinos locales o privados; usa HTTPS público en el puerto 443.» y «Envía una vez la URL del archivo público, pulsa Obtener archivo y espera el aviso.», y termina con «Comprueba el aviso Descarga iniciada y la nueva fila Queued correspondiente.». <a class="workflow-map-full" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre **Integraciones → Descarga remota** en el espacio de trabajo deseado. Debes ser miembro y tener permiso de rol para añadir archivos. Obtén una URL de origen cuyo propietario autorice a descargar desde el servidor de dosya.

Se rechazan esquemas sin HTTPS, puertos explícitos distintos de `443` y hosts `localhost`, `.local` o `.internal`. En IPv4 se bloquean bucle local, redes privadas, enlace local, NAT de operador, el origen propio de dosya y el rango multicast y reservado `224.0.0.0/3`. En IPv6 se bloquean `::`, `::1`, `fc00::/7`, `fe80::/10` y formas IPv4 mapeadas o compatibles con una IPv4 bloqueada dentro. También se comprueban las respuestas DNS y cada redirección; se permiten cinco saltos.

## Pasos

1. Copia la dirección rechazada en una nota privada. Identifica el esquema, el host, el puerto opcional y el destino de redirección sin exponer los tokens que contenga.
2. Sustituye `http://` por una URL de descarga `https://` real emitida por el proveedor. Cambiar solo el texto no sirve si el punto de conexión HTTPS aún resuelve a una dirección bloqueada.
3. Quita cualquier puerto distinto de 443. Evita nombres de equipos locales, direcciones de rúteres, puntos de conexión privados de la nube y URL que redirijan a una red interna.
4. Prueba la nueva URL en una ventana privada. Debe responder con un archivo público sin VPN, DNS local, cookies ni inicio de sesión interactivo.
5. Pégala en el campo de descarga remota, conserva el destino deseado y pulsa **Obtener archivo** una vez.
6. Comprueba que aparezcan el aviso **Descarga iniciada** y una nueva fila **Queued**. Si se repite el rechazo, revisa todas las redirecciones en vez de reenviar la URL original.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia del error de descarga remota «Dirección no permitida»: página general de descargas remotas de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia del error de descarga remota «Dirección no permitida»: página general de descargas remotas de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

dosya acepta el origen HTTPS público y crea una tarea en cola. Puedes cerrar el navegador tras el aviso de éxito: la transferencia se ejecuta en los servidores de dosya.

Un fallo de consulta DNS muestra **Couldn’t reach that URL**. Una URL pública que redirige a un destino privado se rechaza como dirección no segura. El intento bloqueado no ocupa ninguna plaza de tarea activa ni cuenta en ningún recuento de descargas remotas de 24 horas, porque no se insertó ninguna tarea.

## Guías relacionadas

- [Resuelve problemas de descargas remotas](/integrations/remote-download-errors)
- [Inicia una descarga remota](/integrations/remote-download-start)
