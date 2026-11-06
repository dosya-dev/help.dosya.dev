---
{
  "articleId": "hc-share-preflight-private-window",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba un enlace para compartir en privado antes de enviarlo",
  "summary": "Prueba sin sesión ni cookies de acceso, supera controles en el orden del servidor y verifica caducidad, identidad, vista previa y descargas antes de entregar.",
  "category": "sharing",
  "articleSlug": "share-preflight-private-window",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 2026-10-14; no se verificó el despliegue en producción. Referencias: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "comprobar enlace en ventana privada",
    "ciclo de entrega de enlaces para compartir",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a6670e1b0790910d6f04a2268eec1556ee88907aaa5c2a62bf7fb8d681c178d"
}
---
Una ventana privada reproduce una sesión nueva sin tu cuenta de dosya ni cookies anteriores de enlace. Prueba la URL final exacta tras fijar cada control de acceso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" alt="Cuatro pasos: copiar URL activa, verificar correo y después contraseña, revisar View only o descargas y repetir en sesión limpia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prueba el recorrido exacto del destinatario en un navegador limpio, con orden de controles y política de descargas, antes de enviar esa URL. <a class="workflow-map-full" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Copia el enlace exacto del resultado o de **Compartido**. Confirma que esté activo: un token revocado no se reutiliza.
2. Abre una ventana privada o de incógnito y pega toda la URL `/s/<token>`. No inicies sesión: el acceso público no exige cuenta de dosya.
3. Sigue el orden del servidor: los restringidos piden correo invitado y seis dígitos; después, los protegidos muestran **Unlock**. El control de bloqueo completo retiene metadatos del archivo.
4. Revisa la barra superior: nombre o título de conjunto/carpeta, tamaño si existe, tipo, caducidad y contador de vistas deben coincidir con lo previsto.
5. Abre muestras y navega carpetas o cuadrícula de conjunto. El modo de solo lectura muestra **View only** sin descargar; el contenido descargable muestra **Download · size** o **Download all · size**.
6. Cierra, abre otra sesión limpia y repite el control crítico. Envía después la misma URL probada y la contraseña por otro canal.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmación de creación con el enlace final copiado para probar en privado." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Prueba la URL exacta creada. Un enlace duplicado nuevo tiene sus propios controles y estadísticas. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La URL final exacta funciona desde un navegador limpio, muestra solo lo previsto y aplica los ajustes de destinatario, contraseña, caducidad y descarga.

**Las cookies de destinatario y contraseña duran 30 minutos; una sesión privada nueva evita reutilizarlas.**
**Todo lo visible se puede capturar, aunque no se permita descargar.**

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Audita la entrega](/sharing/audit-delivery)
