---
{
  "articleId": "hc-share-preview-branding",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza la identidad visual del espacio de trabajo",
  "summary": "Compara páginas en escritorio y teléfono, vista bloqueada y plantilla real de correo antes de guardar la identidad visual del espacio de trabajo.",
  "category": "sharing",
  "articleSlug": "preview-branding",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con implementación local y pruebas del punto de conexión: apps/web/src/pages/settings/branding.tsx; apps/web/src/pages/settings/branding-share-preview.tsx; apps/web/src/pages/settings/branding.test.tsx; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.ts; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.unit.test.ts. No se probó la vista previa publicada en producción.",
  "related": [
    "hc-share-branding",
    "hc-create-link"
  ],
  "keywords": [
    "vista previa de identidad visual",
    "vista previa de página para compartir",
    "logotipo del espacio de trabajo",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "128a9fd3a27293b6555e39e98add0abcbb716ecde9a1aeca145c9a6a8cc1a626"
}
---
La vista previa de los ajustes de Identidad visual muestra la presentación sin crear enlaces, enviar correos ni cambiar acceso. Un miembro con **access_settings** abre la vista local **Página para compartir** aunque solo pueda leer. Los editores aptos también ven cambios sin guardar y solicitan la vista **Correo** generada por el servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-branding-workflow-map-2026-10-14.webp" alt="Vista previa de identidad visual con Share page/Email, anchos Desktop/Phone y prueba de contraseña Password protected." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa cada pestaña y ancho del borrador. Guarda antes de comparar con un enlace sin sesión. <a class="workflow-map-full" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la web, ve a **Ajustes del espacio de trabajo → Identidad visual**. Requiere pertenencia al espacio y **access_settings**. **Ver** sigue disponible con `can_edit` falso, incluso por plan vencido, revocación administrativa o rol sin **manage_branding**. Se muestran los valores guardados sin editar.
2. Si puedes editar, introduce **Nombre de marca**, elige **Color de marca** de seis dígitos, sube logotipo si hace falta y fija **Identidad visual en la página para compartir**, **Identidad visual en correos** y **Ocultar el botón Guardar en dosya**. Un lector previsualiza valores guardados. Sin nombre, usa la presentación de dosya: una identidad visual incompleta no se aplicaría.
3. Pulsa **Ver** en **Vista previa**. Se titula **Lo que ven los destinatarios** y explica: **Archivo y remitente de ejemplo. Se muestran los cambios sin guardar. Los destinatarios solo los ven después de que los guardes.**
4. Elige **Página para compartir** y alterna **Escritorio**/**Teléfono**. Teléfono simula 390 píxeles. Revisa el archivo de muestra `Q4-report.pdf`, sus 2,4 MB y tipo PDF, remitente, **Descargar**, **Copiar enlace** y, salvo ocultación, **Guardar en dosya**. Usa el ámbito de tokens de la página oscura de destinatario de dosya en ambos temas: cambia anchura en vez de esperar diseños claro y oscuro distintos.
5. Activa **Protegido con contraseña**. Debe mostrar **Este archivo está protegido con contraseña**, campo de contraseña, **Desbloquear** y **No hace falta tener cuenta.** Antes de desbloquear se ocultan nombre, tamaño y remitente; sigue la identidad visual permitida. Desactívalo para la muestra abierta.
6. Elige **Correo**. A diferencia de la simulación local, envía el borrador al servidor y exige **access_settings**, **manage_branding**, un plan de pago apto y espacio de trabajo no revocado. Sin plan apto devuelve **Branding is available on paid plans.**; revocado, **Branding has been disabled for this workspace. Contact support.**; sin permiso de edición, **You do not have permission to change branding**. Espera 400 ms tras el último cambio. Mientras tanto indica **Generando el correo…**; un fallo pasa a **No se pudo generar la vista previa del correo.**
7. Revisa cabecera, logotipo y nombre del espacio en el correo. No usa el color de marca: sigue blanco y negro. El remitente sigue en `noreply@dosya.dev`; previsualizar no envía el mensaje.
8. Cierra, corrige nombres cortados, poco contraste o logotipo inadecuado y vuelve a pulsar **Ver** en los ajustes. Si está bien, pulsa **Guardar identidad visual**. Subir o quitar logotipo ya se aplicó; nombre, color e interruptores necesitan guardarse.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Política del espacio de trabajo junto a vista previa de identidad visual para confirmar que los controles de seguridad sigan configurados." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Revisa el acceso aparte: la vista previa muestra la presentación, no aplicación de contraseña, destinatarios, caducidad ni descargas. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué no prueba la vista previa

Página para compartir replica la pantalla localmente. Correo viene de la plantilla del servidor y se limita a editores autorizados. Ninguno crea eventos de acceso, envía correo, guarda ajustes de identidad visual, valida tokens reales ni confirma entrega al buzón. Tampoco prueba nombres de archivo inusualmente largos: la muestra usa valores fijos.

## Verifica después de guardar

Crea o reutiliza un enlace activo no confidencial, abre sin sesión y compara nombre del espacio de trabajo, logotipo, color de acento, botones y bloqueo con el borrador. Si importa la identidad visual del correo, envía la prueba a una dirección propia y revisa cabecera, nombre y `noreply@dosya.dev`. Es la prueba de que los ajustes guardados, derechos y entrega coinciden.

## Resultado esperado

Las dos pestañas muestran el borrador sin enviar contenido ni cambiar el espacio de trabajo. Tras **Guardar identidad visual**, las páginas y los correos habilitados lo usan con sus protecciones de acceso independientes.

## Guías relacionadas

- [Personaliza la identidad visual al compartir](/sharing/custom-branding)
- [Crea un enlace para compartir](/sharing/create-link)
- [Lee estadísticas del enlace](/sharing/analytics)
