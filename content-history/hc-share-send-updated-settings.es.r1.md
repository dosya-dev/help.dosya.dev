---
{
  "articleId": "hc-share-send-updated-settings",
  "locale": "es",
  "revision": 1,
  "title": "Envía el enlace actualizado tras cambiar ajustes",
  "summary": "Edita un enlace activo en el móvil, conserva la URL, prueba las reglas nuevas y explica a destinatarios existentes qué se aplica ahora.",
  "category": "sharing",
  "articleSlug": "share-send-updated-settings",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código vigente revisado localmente el 2026-10-14; no se verificó despliegue en producción. Código: apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/api.ts, apps/mobile/src/share/payload.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/access.ts, apps/api/src/lib/auth.ts y apps/web/src/pages/shared.tsx.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "enviar enlace con ajustes actualizados",
    "ciclo de entrega de enlace compartido",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d67df3b7480a7774353743a499ffd0df80afcec24190b74099a26041e790ed7"
}
---
La app móvil edita el mismo enlace activo; Compartido web no. Guardar mantiene la URL y sustituye los ajustes elegidos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" alt="Cuatro pasos: Editar este enlace, cambiar controles móviles, entender vaciado de lista invitada y probar igual URL en sesión nueva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guarda cambios compatibles en el token existente. Ten en cuenta límites de lista invitada y acceso de 30 minutos; prueba reglas vigentes en navegador limpio. <a class="workflow-map-full" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el móvil, abre **Enlaces** → **Compartidos por mí**, elige el enlace activo, **Editar** y **Editar este enlace**. Dice **La dirección no cambia. Los cambios se aplican al guardarlos.**
2. Cambia solo lo previsto: **Caduca**, **Contraseña**, **Solo lectura, sin descargas**, **Quién puede abrirlo** o **Límite de descargas**. No añade ni quita correos invitados.
3. Para contraseña nueva, al menos 8 caracteres. El campo vacío conserva la actual. No deja quitarla si la exige la política del espacio de trabajo o sigue el bloqueo completo.
4. Restringir exige al menos un correo ya invitado. Pasar de restringido a público borra la lista; móvil no puede volver a restringirlo. Crea otro por correo restringido si necesitas esa barrera otra vez. El máximo de descargas debe ser al menos las ya gastadas y hasta 10.000.
5. Pulsa **Guardar cambios**. Se mantiene el mismo token; cambiar contraseña reinicia su bloqueo por intentos fallidos; pasar a público borra la lista previa.
6. Abre la URL existente en una ventana privada nueva, prueba controles y descarga y comunica cambios. Un navegador con acceso anterior de correo o contraseña puede conservar hasta 30 minutos al no cambiar token: prueba las reglas actuales en una sesión limpia.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmación de creación con URL que se conserva al editar después ajustes activos en móvil." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Usa la misma URL tras **Save changes**; solo cambian ajustes de acceso aplicados. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La URL aplica los ajustes guardados a sesiones nuevas y conserva estadísticas. Navegadores autorizados antes pueden mantener acceso de destinatario o contraseña ligado al token hasta 30 minutos.

**La web actual permite copiar, ver estadísticas y revocar, pero no editar ajustes.**
**Un enlace revocado es definitivo: editar no lo reactiva.**

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Audita una entrega](/sharing/audit-delivery)
