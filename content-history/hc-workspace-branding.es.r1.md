---
{
  "articleId": "hc-workspace-branding",
  "locale": "es",
  "revision": 1,
  "title": "Configura la identidad visual del espacio de trabajo",
  "summary": "Configura la identidad visual del espacio de trabajo con un plan de pago, previsualiza páginas y correos, comprueba los límites de imágenes y conoce las reglas del alias permanente.",
  "category": "workspaces",
  "articleSlug": "branding",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, branding/logo.ts, branding/handle.ts, branding/preview-email.ts, apps/api/src/lib/branding/entitlement.ts y la migración 0196. Revisión local del código, sin acciones en producción.",
  "related": [
    "hc-share-branding",
    "hc-share-preview-branding"
  ],
  "keywords": [
    "identidad visual del espacio de trabajo",
    "logotipo del espacio de trabajo",
    "ajustes de marca",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0329dea3ed23e40cf999cc4b52b9119b25682db1eed8f674cd3e8e6622b0c27"
}
---
La identidad visual del espacio de trabajo cambia lo que ven las personas externas en las páginas públicas para compartir y los correos de aviso. Está disponible en planes de pago. El plan gratuito conserva la marca dosya.

Los roles integrados Propietario y Administrador tienen **Acceder a Ajustes** y **Gestionar identidad visual** y pueden editar la identidad visual. Un rol personalizado necesita ambos permisos. Solo el propietario puede reservar el alias permanente para compartir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/branding-workflow-map-2026-10-14.webp" alt="Proceso de identidad visual del espacio de trabajo: abre Configurar, previsualiza la página pública y guarda el nombre, logotipo y color aprobados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la vista previa del destinatario antes de guardar. El logotipo se sube al instante. El nombre, el color y los interruptores solo se aplican al pulsar **Guardar identidad visual**. <a class="workflow-map-full" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia cada control

| Control | Regla y efecto para el destinatario |
| --- | --- |
| **Logotipo** | Solo PNG, JPEG o WebP, hasta 2 MiB (2.097.152 bytes). Se rechazan archivos vacíos, GIF y SVG. Una subida correcta sustituye el logotipo público de inmediato. |
| **Nombre de marca** | Obligatorio para mostrar la identidad visual. Se recortan los espacios de los extremos. Máximo 48 caracteres, sin saltos de línea ni caracteres de control. |
| **Color de marca** | Valor hexadecimal opcional de seis dígitos, como `#B4472E`. Da color a la página para compartir. El correo sigue en blanco y negro. |
| **Página y enlaces para compartir** | Muestra nombre, logotipo y color en la página pública y usa el alias reservado en la URL. |
| **Correo** | Usa el nombre de marca en la cabecera y como remitente. La dirección sigue siendo `noreply@dosya.dev` y los asuntos siguen identificando dosya.dev. |
| **Ocultar el botón Guardar en dosya** | Quita ese botón solo si la identidad visual de la página para compartir está activada. |

## Pasos

1. En el espacio de trabajo previsto, abre **Ajustes → Información del espacio de trabajo** y busca **Identidad visual**.
2. Pulsa **Configurar**. Si la fila dice **La identidad visual está disponible desde el plan Starter.**, el plan actual del propietario no incluye la función. Si **Configurar** está desactivado, revisa el rol o contacta con soporte si el espacio indica que se ha desactivado la identidad visual.
3. Sube un logotipo sin información confidencial. Comprueba en la vista previa el relleno transparente, el recorte y el contraste en ambos temas.
4. Introduce **Nombre de marca** y, si quieres, **Color de marca**. Hace falta un nombre para aplicar el logotipo, el color o los interruptores del destinatario.
5. Elige **Página y enlaces para compartir**, **Correo** y **Ocultar el botón Guardar en dosya** según lo que haya aprobado la organización.
6. Abre **Vista previa → Ver**. La página para compartir usa el formulario sin guardar. El correo se genera con la plantilla real, se devuelve solo a tu navegador y no se envía.
7. Pulsa **Guardar identidad visual** y abre un enlace de prueba en una ventana sin sesión para revisar la vista del destinatario.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de ajustes del espacio de trabajo activo, donde se abre la fila Configurar de Identidad visual." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comprueba el nombre del espacio de trabajo activo antes de abrir Identidad visual. Cada espacio guarda su propia identidad para destinatarios. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reserva un alias para compartir

El propietario puede introducir un alias de 3–30 caracteres. Debe usar minúsculas, números y guiones simples, empezar y acabar con letra o número y evitar nombres reservados u ocupados. Cada usuario con sesión puede comprobar la disponibilidad hasta 30 veces por minuto.

Revisa el diálogo antes de pulsar **Reservar permanentemente**. El alias reservado genera URL como `dosya.dev/s/@yourname/…`. No se puede cambiar en la interfaz del espacio de trabajo, no se libera al revocar la identidad visual y solo soporte puede cambiarlo.

## Recuperación y restablecimiento

- **Usa una imagen PNG, JPEG o WebP.** El tipo MIME declarado o la firma del archivo no es compatible. Exporta otra imagen de mapa de bits.
- **Los logotipos deben ocupar 2 MB o menos.** Comprime o reduce la imagen original por debajo de 2.097.152 bytes.
- **El nombre de marca no puede superar los 48 caracteres.** Acórtalo. Al guardar se recortan los espacios de los extremos.
- **Use a six-digit hex colour, for example #B4472E.** Introduce los seis dígitos tras `#`.
- **You do not have permission to change branding.** Pide al propietario **Acceder a Ajustes** y **Gestionar identidad visual** o que haga el cambio.
- **Branding is available on paid plans.** El plan efectivo del propietario no incluye `white_label`. La identidad visual guardada se conserva para una mejora de plan posterior.
- **Restablecer marca dosya** borra el nombre y el color y luego quita el logotipo. Los tres interruptores y el alias permanente se conservan. Si falla al quitar el logotipo tras borrar el texto, aparece **Restablecimiento parcial** para que lo reintentes.

## Resultado esperado

La página guardada muestra el nombre de marca aprobado y el logotipo y color opcionales. El correo al destinatario conserva la dirección y los asuntos de dosya.dev. Al recargar Identidad visual se recuperan los valores guardados y el alias reservado sigue siendo de solo lectura.

## Guías relacionadas

- [Personaliza la identidad visual](/sharing/custom-branding)
- [Previsualiza la identidad visual](/sharing/preview-branding)
