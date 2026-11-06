---
{
  "articleId": "hc-share-close-after-review",
  "locale": "es",
  "revision": 1,
  "title": "Cierra un enlace al finalizar la revisión",
  "summary": "Conserva las pruebas de actividad necesarias, revoca el enlace correcto y verifica su cierre permanente sin borrar registros.",
  "category": "sharing",
  "articleSlug": "share-close-after-review",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código vigente revisado localmente el 2026-10-14; no se verificó despliegue en producción. Código: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/revoke.ts y src/components/share/ShareShell.astro.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "cerrar enlace tras revisar",
    "ciclo de entrega de enlace compartido",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "9b8416b715249585fae2647ea5923f214f1ccd43b54750d4e095e425b5532bd9"
}
---
Revocar es permanente. Desactiva al instante la URL elegida sin borrar estadísticas ni archivo, carpeta o conjunto originales.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" alt="Cuatro pasos: identificar enlace, conservar estadísticas, confirmar revocación irreversible y probar URL con Link revoked." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guarda pruebas necesarias del propietario antes de revocar el token exacto y confirma el cierre definitivo de su URL pública. <a class="workflow-map-full" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Compartido** → **Míos**, elige el enlace exacto y compara nombre y URL. Necesitas `view_all_shares` o `view_own_shares` y ser creador; se aplica el ámbito de carpetas.
2. Revisa estadísticas antes de cerrar. Anota intervalo de 7, 30 o 90 días y filas de eventos recientes necesarias: revocar no las borra, pero conservar contexto ayuda.
3. Pulsa **Revocar**, lee **¿Revocar este enlace?** y confirma **Revocar enlace**. Indica pérdida inmediata de acceso para todos y acción irreversible.
4. Espera **Enlace revocado**. Cambia a **Revocado**, quita **Copiar enlace** y ofrece **Crear un enlace nuevo**; repetir devuelve **Already revoked**.
5. Abre la URL antigua en privado. Debe mostrar **Link revoked** y **The owner revoked this share link.**; la API pública da HTTP 410.
6. Vuelve a **Compartido** y conserva la fila como registro de auditoría. Crea otro solo si debe volver el acceso: el token antiguo nunca se reactiva.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmación de creación con URL y controles de entrega para identificar después el enlace que cerrar." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Anota la URL exacta al crear para que **Revoke** y prueba privada posteriores se apliquen al enlace previsto. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La URL antigua es inutilizable para siempre; las estadísticas y la fecha de revocación siguen visibles. El contenido de origen permanece en su espacio de trabajo.

**Revocar afecta a ese enlace: otros del mismo contenido siguen funcionando.**
**Si falta el destino, puede impedir revocar como propietario: la ruta exige su recurso asociado.**

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Audita una entrega](/sharing/audit-delivery)
