---
{
  "articleId": "hc-share-recipient-download-file",
  "locale": "es",
  "revision": 1,
  "title": "Descarga un archivo permitido desde un enlace",
  "summary": "Supera los controles necesarios, usa Download y reconoce solo lectura, límite de descargas, tamaño de archivo comprimido y transferencias interrumpidas.",
  "category": "sharing",
  "articleSlug": "share-recipient-download-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código vigente el 2026-10-14; no se verificó despliegue en producción. Código: apps/api/src/lib/share/access.ts, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts y apps/api/src/lib/share/downloads.ts. Corrección concreta el 2026-10-23 con src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts y apps/api/src/lib/share/apply-update.ts: entrega ZIP de conjuntos y recuperación de errores de red actuales. No recibir respuesta no prueba que no se procesara la solicitud; cambiar contraseña no reinicia el límite independiente por token/IP. Fecha de revisión completa y capturas conservan ámbito original. No se actuó como destinatario en producción.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "descargar archivo como destinatario",
    "acceso de destinatario de enlace",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d1bcb396bb183aaa934d54842b8c4e7589d45fd6e677e6510429ab6d5e2b7e7"
}
---
Tras concederse acceso, un elemento descargable muestra **Download · size**. Las páginas de carpeta y conjunto de archivos ofrecen ZIP con **Download all · size** si lo permiten sus políticas de acceso y descarga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" alt="Cuatro pasos: superar controles, descargar archivo o carpeta, gestionar solo lectura (View only) y verificar nombre y bytes guardados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa solo la acción ofrecida al destinatario, respeta límites de archivos comprimidos y políticas y compara el archivo local terminado con el mostrado. <a class="workflow-map-full" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la URL completa. Si es privada, verifica el código del correo invitado; si tiene contraseña, introduce la del remitente. No necesitas cuenta de dosya.
2. Confirma nombre, tamaño y tipo en la barra superior. En carpeta o conjunto, abre primero el elemento previsto si solo necesitas un archivo.
3. Elige **Download · size** para uno. En carpeta o conjunto, **Download all · size** crea un ZIP de los archivos compartidos visibles, con límite de 10.000 entradas y 5 GiB. Abre un elemento primero para descargarlo solo.
4. Si el panel dice **View only**, no ofrece descarga ni permite que el destinatario anule la restricción. Pide otro enlace que permita descargar. Una captura es posible, pero no es el original.
5. Ante **This link has reached the number of downloads its sender allowed.**, no sigas reintentando. El remitente debe aumentar o quitar el límite en móvil o emitir otro enlace.
6. Espera a que termine y compara nombre y bytes locales con la página. Reintenta un corte de red desde el mismo enlace mientras siga activo.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Control de acceso previo a mostrar descargas de un enlace protegido o restringido." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Supera primero el control de acceso. El panel ofrece la descarga exacta o indica solo lectura. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Llega el archivo permitido o ZIP de carpeta/conjunto con la descarga elegida. Verifica los archivos guardados: el tamaño total de los originales mostrado no es el del ZIP comprimido. Los rechazos por política siguen siendo explícitos.

Un rechazo indica **Too many files to archive at once (max 10000)** o **Archive too large (max 5 GiB)**.
**Borrar, revocar, caducar o restringir por región el origen puede inutilizar una URL antes válida.**

## Guías relacionadas

- [Abre un enlace no disponible](/sharing/unavailable-link)
- [Usa verificación de destinatario](/sharing/share-recipient-verification)
