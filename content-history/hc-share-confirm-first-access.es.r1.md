---
{
  "articleId": "hc-share-confirm-first-access",
  "locale": "es",
  "revision": 1,
  "title": "Confirma el primer acceso del destinatario",
  "summary": "Confirma la primera apertura en estadísticas sin confundir visitante identificado por hash, verificación o descarga con prueba de acceso de una persona concreta.",
  "category": "sharing",
  "articleSlug": "share-confirm-first-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código vigente revisado localmente el 2026-10-14; no se verificó despliegue en producción. Código: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/share/[token].ts y apps/api/src/pages/api/share/[token]/verify-code.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "confirmar primer acceso de enlace",
    "ciclo de entrega de enlace compartido",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "bdb71f5f8a08bc827ec911c8dee7d7a4137d9d12745c5ab34ed6058bc78adf5c"
}
---
Las estadísticas distinguen primeras aperturas, descargas y verificación. Usa la señal correcta: ninguna fila de evento individual se atribuye a un correo invitado concreto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abrir estadísticas del propietario, elegir intervalo, revisar verificación de restringidos y no atribuir eventos anónimos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma acceso con las pruebas disponibles, separando verificación de correo invitado de aperturas y descargas anónimas. <a class="workflow-map-full" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Compartido** → **Míos** y el enlace. Las estadísticas son del propietario; los destinatarios no reciben recuentos del espacio de trabajo.
2. Elige **7 d**, **30 d** o **90 d** en **Accesos a lo largo del tiempo**. La primera apertura pública debe aparecer en un minuto; volver con el mismo hash de IP no suma otra primera.
3. En un enlace público, revisa la fila **Abierto** más reciente, hora, identificador opaco de ocho caracteres, país si existe y dispositivo. Nada identifica a una persona.
4. En un enlace restringido, busca **Verificado** en **Invitado**. Esa fecha prueba que completó un código, no cada apertura.
5. No atribuyas un evento **Abierto** o **Descargado** a un correo invitado. La tabla no tiene destinatario; la cookie de acceso no identifica qué correo verificó.
6. Compara hora y canal previstos en conversación separada con el destinatario. Ante actividad sin explicar, conserva filas y revoca.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmación de creación para copiar la URL exacta entregada al destinatario previsto." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Conserva la URL con el registro de entrega y compara estadísticas del propietario de ese enlace exacto con confirmación del destinatario. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Aparece una primera apertura o verificación coincidente. La prueba de destinatario concreto sigue separada de accesos anónimos y recuentos de descarga.

Se cargan los 25 eventos más recientes. **Mostrando N de total eventos** avisa de filas anteriores fuera de tabla.
País solo se basa en eventos cargados y puede ser **Desconocido**.

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Audita una entrega](/sharing/audit-delivery)
