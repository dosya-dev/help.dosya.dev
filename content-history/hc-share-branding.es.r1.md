---
{
  "articleId": "hc-share-branding",
  "locale": "es",
  "revision": 1,
  "title": "Personaliza la identidad visual de páginas compartidas",
  "summary": "Añade logotipo, nombre, color y alias para compartir permanente al espacio de trabajo. Controla qué identidad visual ven los destinatarios en archivos compartidos y correos.",
  "category": "sharing",
  "articleSlug": "custom-branding",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con código local de identidad visual e interfaz, derechos de uso, alias, logotipo, plantilla de correo y pruebas API: apps/web/src/pages/settings/branding.tsx; apps/api/src/pages/api/workspaces/[id]/branding.ts; apps/api/src/pages/api/workspaces/[id]/branding/logo.ts; apps/api/src/pages/api/workspaces/[id]/branding/handle.ts; apps/api/src/lib/branding/entitlement.ts; apps/api/src/lib/branding/handle.ts. No se comprobó el comportamiento en producción para este procedimiento.",
  "related": [
    "hc-share-preview-branding",
    "hc-create-link"
  ],
  "keywords": [
    "identidad visual al compartir",
    "logotipo personalizado",
    "colores de página compartida",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "cfa46a0f94c190fa069b11993944087875e490c6c8179f1871b89131ae38b2f7"
}
---
La identidad visual del espacio de trabajo añade nombre, logotipo, color y alias permanente a elementos compartidos. Contraseña, caducidad, destinatarios concretos y controles de descarga siguen decidiendo el acceso.

La identidad visual está disponible en Starter y planes de pago superiores. Cambiarla exige **access_settings** y **manage_branding**: un rol personalizado con uno solo no puede guardar ni subir. Solo el propietario puede reservar el alias del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/custom-branding-workflow-map-2026-10-14.webp" alt="Identidad visual del espacio de trabajo: subida de logotipo, nombre, color, opciones de destinatario, alias permanente, vista previa y guardado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fija la identidad visual, decide en qué páginas y correos la verán los destinatarios, previsualiza y guarda texto y opciones. <a class="workflow-map-full" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la web, abre **Ajustes del espacio de trabajo → Identidad visual**. Un miembro de solo lectura ve los valores guardados, pero recibe **Puedes ver estos ajustes, pero tu rol no permite cambiarlos.** Un espacio de trabajo revocado muestra **La identidad visual está desactivada en este espacio de trabajo. Abajo se muestran tus valores, pero no se pueden cambiar. Contacta con soporte para saber por qué.**
2. En **Logotipo**, pulsa **Subir**. Usa PNG, JPEG o WebP de hasta 2 MiB. SVG devuelve **No se aceptan logotipos SVG. Exporta tu logotipo como imagen PNG, JPEG o WebP.**; formato no compatible, **Usa una imagen PNG, JPEG o WebP.**; archivo vacío, **That file is empty.**; imagen demasiado grande, **Los logotipos deben ocupar 2 MB o menos.** La subida se aplica al instante y sustituye el identificador público anterior: no espera al guardado final.
3. Introduce **Nombre de marca**. Es obligatorio para aplicar identidad visual a destinatarios, admite hasta 48 caracteres y no permite saltos de línea ni controles. Los mensajes son **El nombre de marca no puede superar los 48 caracteres.** y **El nombre de marca no puede contener saltos de línea ni caracteres de control.** Sin nombre guardado, se mantienen valores de dosya en enlaces y correos aunque haya color o logotipo.
4. Fija **Color de marca** con seis dígitos hexadecimales tras `#`, como `#B4472E`. El campo indica **Usa un color hexadecimal de seis dígitos que empiece por #.** Este color de acento se aplica a la página; el correo sigue en blanco y negro.
5. Configura **Página y enlaces para compartir**. **Identidad visual en la página para compartir** activa nombre, logotipo, acento y alias reservado. **Ocultar el botón Guardar en dosya** quita esa acción solo si se aplica identidad visual a la página. No oculta **Descargar** ni **Copiar enlace**.
6. En **Correo**, activa **Identidad visual en correos** si el correo debe usar nombre y logotipo. Cambia el nombre visible del remitente, pero sale de `noreply@dosya.dev`. El asunto se genera con remitente y contenido, como **Firat shared a file with you: Q4-report.pdf**. No se sustituye esa fórmula.
7. Sin alias, introduce en **Alias para compartir** de 3 a 30 letras ASCII minúsculas, cifras o guiones simples. Debe empezar y acabar con letra o cifra, sin guiones seguidos ni palabras reservadas. Se comprueba tras 400 ms: muestra **Comprobando…** y después **Ese alias está disponible.** si se puede reservar.
8. Pulsa **Reservar alias**, revisa **¿Reservar este alias?** y elige **Reservar permanentemente**. Solo puede hacerlo el propietario. No se cambia desde la interfaz, sigue reservado al desactivar identidad visual o espacio de trabajo y exige soporte para alterarlo. Rechazos posibles: **Only the workspace owner can claim a share handle.**, **That handle is taken. Pick another.** y **This workspace already has a share handle. Contact support to change it.**
9. Usa **Vista previa → Ver** para revisar el borrador y pulsa **Guardar identidad visual**. Guardar correctamente indica **Guardado — Se ha actualizado tu identidad visual.**. Si no se completa, muestra **No se pudo guardar.** con el motivo devuelto por la API o **No se pudo conectar con el servidor. Inténtalo de nuevo.**

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de seguridad para confirmar que compartir con identidad visual sigue la política activa de acceso del espacio de trabajo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La identidad visual no sustituye los permisos del espacio de trabajo ni las protecciones de enlace que regulan el acceso. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Verifica la identidad visual guardada

Abre un enlace no confidencial sin sesión. Confirma nombre y logotipo opcional, la legibilidad de los controles con el color de acento, `@handle` en la URL si se activa identidad visual de página y que los enlaces protegidos sigan pidiendo contraseña o código de un solo uso.

Un plan de pago vencido deja de aplicar identidad visual, pero conserva los valores. Volver a un plan apto los restaura sin otra subida. La revocación administrativa también la suprime e impide editar.

## Quita o restablece la identidad visual

**Quitar** en Logotipo actúa al instante. **Restablecer marca dosya → Restablecer** borra nombre, color y logotipo; conserva los tres interruptores y el alias permanente. No se deshace. Si fue un error, vuelve a escribir el nombre y vuelve a subir otro logotipo. Un restablecimiento completo indica **Restablecido — Se han borrado tu nombre, color y logotipo.**. Si no se puede borrar el objeto tras vaciar los campos de texto, indica **Restablecimiento parcial — Se han borrado tu nombre y color, pero no se pudo quitar el logotipo.**

## Resultado esperado

Las URL activas nuevas y existentes usan la identidad visual guardada mientras el espacio de trabajo tenga derecho a usarla y esté activa. No cambian restricciones de acceso, bytes de archivos ni copias descargadas.

## Guías relacionadas

- [Previsualiza la identidad visual del espacio de trabajo](/sharing/preview-branding)
- [Crea un enlace para compartir](/sharing/create-link)
- [Audita una entrega confidencial](/sharing/audit-delivery)
