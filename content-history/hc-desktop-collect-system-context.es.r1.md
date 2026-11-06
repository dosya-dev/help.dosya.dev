---
{
  "articleId": "hc-desktop-collect-system-context",
  "locale": "es",
  "revision": 1,
  "title": "Recopila la versión de escritorio y el contexto del sistema",
  "summary": "Recopila la versión y el canal de dosya, el sistema, el espacio de trabajo, el resumen de sincronización, la referencia del error y su hora, sin datos privados innecesarios.",
  "category": "desktop",
  "articleSlug": "desktop-collect-system-context",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local con apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/ipc.ts, apps/desktop/src/main/bug-report.ts y apps/desktop/src/renderer/lib/bug-report.ts. No se envió ningún informe al servicio de soporte de producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "recopilar contexto del sistema de escritorio",
    "diagnóstico y recuperación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "c34f7859a03a546570f173516996a8b320d2abefa9528d447c8a70e042ec7381"
}
---
Un registro útil identifica la versión y el ordenador sin copiar contenido de archivos. **Acerca de dosya** da un resumen reutilizable del cliente; el diagnóstico del informe añade nombre y versión del núcleo del sistema, ID del espacio de trabajo, página y error capturado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" alt="Cuatro paneles: anota los datos de Acerca de dosya, usa Copiar detalles, revisa Diagnóstico del incidente y quita contexto innecesario antes de compartir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Combina el bloque estable de Acerca de dosya con el diagnóstico del incidente y quita datos de cuenta o secretos que el cambio automático de rutas no garantice ocultar. <a class="workflow-map-full" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Mantén la sesión de la cuenta afectada y el espacio de trabajo correspondiente elegido.
- Reproduce una vez el problema si no sobrescribe datos y anota de inmediato la hora local.

## Pasos

1. Abre **Acerca de dosya** y anota `Versión`, **Canal**, **Sistema** y **Motor**. **Sistema** incluye el nombre reconocible del sistema, versión del núcleo y arquitectura.
2. Pulsa **Copiar detalles** y espera a **Copiado**. La confirmación dura 1,5 segundos; el bloque copiado también incluye cuenta y contexto de sincronización, si están disponibles.
3. Abre **Ayuda → Informar de un problema…** o pulsa `Cmd/Ctrl+Shift+B`. No envíes todavía; revisa antes la tarjeta Diagnóstico.
4. Anota las filas que aparezcan: **Aplicación**, **Sistema**, **Espacio de trabajo**, **Página**, **Referencia del error**, **Error** y **Sincronización**. El valor **Sistema** incluye nombre reconocible del sistema y versión del núcleo.
5. Añade la hora del incidente y la acción exacta anterior al fallo. El diagnóstico guarda `captured_at` en segundos Unix, pero la tarjeta no sustituye tu cronología.
6. Copia solo el contexto necesario a la conversación con soporte. Las rutas habituales de usuario se sustituyen por `<path>` y cada texto de diagnóstico se limita a 300 caracteres, pero no se garantiza quitar cualquier secreto.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Actividad de sincronización para anotar la hora del evento y el contexto de sincronización del problema comunicado." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Usa el estado visible de sincronización y la hora local del incidente como referencia para los detalles copiados de Acerca de dosya y del diagnóstico. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El registro separa datos de versión y del incidente: Acerca de dosya identifica el cliente instalado y el canal; Diagnóstico aporta sistema operativo, ID del espacio de trabajo activo, ruta, resumen de sincronización y error capturado.

Si falta una fila, no la inventes. **Espacio de trabajo** requiere un espacio de trabajo activo; los errores solo aparecen si el diálogo se abrió con el contexto de error correspondiente.

## Guías relacionadas

- [Resuelve problemas de sincronización](/desktop/sync-issues)
- [Crea un informe de problemas de escritorio](/desktop/desktop-problem-report)
