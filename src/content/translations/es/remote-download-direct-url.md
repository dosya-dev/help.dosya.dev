---
{
  "articleId": "hc-remote-download-direct-url",
  "locale": "es",
  "revision": 1,
  "title": "Distingue una URL directa a un archivo de una página para compartir",
  "summary": "Comprueba con seguridad si una URL HTTPS devuelve bytes de archivo con tamaño fiable en vez de una página HTML para compartir, inicio de sesión o redirecciones bloqueadas.",
  "category": "integrations",
  "articleSlug": "remote-download-direct-url",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Distingue una URL directa a un archivo de una página para compartir» frente a la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/ssrf-guard.ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes. No se describe comportamiento sin publicar.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "URL directa de descarga remota",
    "detalles de fallos de descarga remota",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1150e8134b1169e54fdcb73030e26cce571049899607e0416e456b8648279960"
}
---
El formulario Descarga remota espera una URL que devuelva bytes de archivo directamente. dosya la comprueba con `GET` y `Range: bytes=0-0`. Las respuestas HTML y XHTML se tratan como páginas para compartir aunque el navegador muestre un botón de descarga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre la URL sin cookies del proveedor y comprueba que devuelve bytes de archivo. Revisa cada redirección: HTTPS público y puerto 443. Comprueba cabeceras de tamaño finales: total de Content-Range o Content-Length. Compara nombre y tamaño en cola con el archivo del proveedor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Abre la URL sin cookies del proveedor y comprueba que devuelve bytes de archivo». Sigue con «Revisa cada redirección: HTTPS público y puerto 443» y «Comprueba cabeceras de tamaño finales: total de Content-Range o Content-Length». Termina en «Compara nombre y tamaño en cola con el archivo del proveedor». <a class="workflow-map-full" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Usa una URL HTTPS pública autorizada en el puerto 443. El origen debe funcionar sin tu sesión del navegador: dosya no reenvía cookies, estado de inicio de sesión interactivo ni cabeceras personalizadas.

Una respuesta válida indica tamaño total positivo mediante `Content-Range` si responde `206`, o `Content-Length` numérico en otro caso. dosya sigue hasta cinco redirecciones y comprueba la dirección pública en cada salto.

## Pasos

1. Abre el enlace candidato en una ventana privada sin sesión del proveedor.
2. Descarta páginas que pidan iniciar sesión, muestren controles para compartir o devuelvan HTML en vez de la respuesta real del archivo.
3. Revisa la dirección HTTPS final tras las redirecciones. No debe usar servidor local, IP privada ni puerto distinto de 443.
4. Confirma un tamaño positivo en bytes. Un flujo fragmentado sin total no puede reservarse como descarga remota.
5. Pega la URL directa final en **Integraciones → Descarga remota**, elige destino y pulsa **Obtener archivo**.
6. Exige **Descarga iniciada** y compara nombre en cola y bytes totales con el archivo del proveedor antes de salir.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia de «Distingue una URL directa a un archivo de una página para compartir»: página Descarga remota de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Distingue una URL directa a un archivo de una página para compartir»: página Descarga remota de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La comprobación acepta la respuesta, obtiene el nombre de `Content-Disposition` o la URL final y crea una tarea con bytes totales conocidos. El nombre guardado se normaliza y limita a 200 caracteres.

**No es un enlace directo a un archivo** indica que el origen devolvió HTML. **El origen devolvió HTTP N** indica un estado HTTP de error final. Genera una URL de descarga del proveedor, sin reutilizar su página para compartir.

## Guías relacionadas

- [Resuelve problemas de descargas remotas](/integrations/remote-download-errors)
- [Inicia una descarga remota](/integrations/remote-download-start)
