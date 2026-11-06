---
{
  "articleId": "hc-workspace-policy-public-links",
  "locale": "es",
  "revision": 1,
  "title": "Restringe los enlaces públicos para compartir en un espacio de trabajo",
  "summary": "Impide crear enlaces públicos o exige contraseña. Fija la caducidad máxima y predeterminada y comprueba las URL existentes y los plazos acortados sin aviso.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-public-links",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/settings.tsx, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/update.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts y apps/api/src/lib/share/create.unit.test.ts. No se cambió ningún enlace en producción.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política del espacio de trabajo de enlaces públicos",
    "aplicación de políticas del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "932e6572effce99fe110f6d1df9eee3c5b6c1845a171001b1c860d030f51bee5"
}
---
Los ajustes de seguridad del espacio de trabajo regulan los enlaces para compartir nuevos y editados. Impedir crearlos no revoca las URL existentes. Revisa y revoca los enlaces activos por separado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" alt="Política de enlaces públicos en cuatro pasos: regla de seguridad, aviso de ajustes actualizados, rechazo exacto por contraseña obligatoria y revisión de enlaces antiguos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prueba un enlace desechable tras propagarse los ajustes y gestiona las URL existentes aparte. Exigir contraseña devuelve el error documentado del espacio de trabajo. <a class="workflow-map-full" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Necesitas **Acceder a Ajustes** y **Gestionar ajustes**.
- Quien haga la prueba también necesita **Crear enlaces para compartir** y acceso al archivo o carpeta elegido.
- Prepara un elemento de prueba. Revocar su URL es irreversible para ese token.

## Pasos

1. Abre **Ajustes del espacio de trabajo → Seguridad** en el espacio de trabajo previsto.
2. Activa **Desactivar enlaces públicos para compartir** o **Exigir contraseña en enlaces compartidos**, o elige **Caducidad máxima de enlaces para compartir** y **Caducidad predeterminada de enlaces para compartir**.
3. Guarda la fila y espera **Ajustes actualizados — Se ha guardado tu ajuste de seguridad.**
4. Cuando se actualicen las cachés, abre el diálogo para compartir el elemento de prueba desde una sesión de miembro normal.
5. Intenta crear un enlace y abre la URL devuelta en una ventana privada para comprobar la contraseña y la caducidad efectiva.
6. Abre **Compartido** para revisar por separado los enlaces antiguos y revoca los que ya no cumplan la política.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de restricción de enlaces públicos: controles de política del espacio de trabajo de dosya para compartir, seguridad y acciones de miembros." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de restricción de enlaces públicos: controles de política del espacio de trabajo de dosya para compartir, seguridad y acciones de miembros. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo se aplican las reglas

Si se desactiva la creación, el servidor devuelve **Share links are disabled for this workspace**. Si se exige contraseña y no se indica ninguna, devuelve **Este espacio de trabajo exige contraseña en todos los enlaces para compartir.**. Las contraseñas de enlaces requieren al menos ocho caracteres.

La web ofrece Sin límite, 1, 7, 30, 90 o 365 días como máximo de caducidad. El servidor acepta un número entero hasta 3.650 días. Si pides un plazo mayor, se reduce sin aviso al máximo del espacio de trabajo. El valor predeterminado fija la opción inicial y no debe superar ese máximo.

## Resultado esperado

El comportamiento del enlace nuevo coincide con la regla guardada. La prueba confirma la contraseña y la duración efectivas. Cada enlace antiguo que deba retirarse se revoca por separado.

## Resolución de problemas

**You don’t have access to workspace settings.** El rol no tiene **Acceder a Ajustes**.

**You don’t have permission: manage settings.** Tener acceso a la página no basta. El rol necesita permiso para guardar los campos de seguridad.

**La caducidad del enlace es menor de lo elegido.** El máximo del espacio de trabajo acorta sin aviso los plazos solicitados. Revisa el enlace creado en vez de fiarte del formulario.

## Guías relacionadas

- [Fija políticas del espacio de trabajo](/workspaces/policies)
- [Elige roles](/workspaces/roles)
