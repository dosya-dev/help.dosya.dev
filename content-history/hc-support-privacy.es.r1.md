---
{
  "articleId": "hc-support-privacy",
  "locale": "es",
  "revision": 1,
  "title": "Comparte datos de diagnóstico con soporte de dosya de forma segura",
  "summary": "Prepara pasos reproducibles, horas, datos del cliente, ID, registros y capturas con datos ocultos sin exponer credenciales, enlaces privados ni contenido de archivos.",
  "category": "troubleshooting",
  "articleSlug": "support-privacy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/web/src/pages/support.tsx; apps/web/src/pages/support-ticket.tsx; apps/web/src/components/support/attach-images.tsx; apps/web/src/components/support/report-problem-dialog.tsx; apps/api/src/pages/api/support/tickets/index.ts; apps/api/src/pages/api/support/tickets/[id]/reply.ts; apps/api/src/lib/support.ts; apps/help/src/content/articles/contact-support.md; apps/help/src/content/articles/suspicious-activity.md. No se envió ninguna solicitud de soporte. Solo pruebas del repositorio local; ninguna solicitud a producción. Comprobación puntual del código el 23/10/2026: attach-images.tsx usa MAX_BYTES = 5 * 1024 * 1024 y solo rechaza tamaños superiores. El límite inclusivo de 5 MiB difiere del texto inglés del formulario «under 5 MB». Se conserva la fecha de la revisión completa original.",
  "related": [
    "hc-contact-support",
    "hc-suspicious-activity",
    "hc-vault-recovery"
  ],
  "keywords": [
    "solicitud de soporte segura",
    "ocultar datos de registros de diagnóstico",
    "privacidad del soporte de dosya",
    "compartir errores de forma segura"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cc59ea7aac74517f97d3482b72c4a09f0d2986fff3f9f5531c8fe89c4aa6182"
}
---
Soporte necesita datos para reproducir y relacionar un fallo, pero no secretos de autenticación ni archivos privados completos. Centra el informe en una acción, un intervalo de tiempo y las pruebas mínimas que muestran el resultado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/support-privacy-workflow-map-2026-10-14.webp" alt="Informe seguro a soporte: reproduce una vez, anota hora y entorno, copia el error exacto con datos ocultos, recorta adjuntos, revisa secretos y conserva el ID de la solicitud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Las horas que se pueden relacionar y los identificadores no secretos son más útiles que registros extensos. Revisa cada campo y adjunto antes de crear la solicitud. <a class="workflow-map-full" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Consulta primero [status.dosya.dev](https://status.dosya.dev/) si fallan varias áreas a la vez. Reproduce la acción una vez solo si no puede duplicar un pago, invitación, eliminación, subida, tarea de webhook, enlace público o mensaje externo.

Anota:

- Tarea, pasos en orden, resultado esperado y real.
- Fecha, hora local, zona horaria y última hora conocida en que funcionó.
- Aplicación o interfaz de dosya y versión: navegador, móvil, escritorio, CLI, API, S3, SFTP, WebDAV o integración.
- Sistema operativo y versión del cliente o entorno de ejecución pertinente.
- Nombre/ID del espacio de trabajo activo e ID del recurso afectado no secreto, si es seguro.
- Error exacto, estado HTTP/SFTP, código de salida de CLI o ID de solicitud/entrega/tarea.
- Si ocurre siempre y qué comprobaciones seguras ya has hecho.

Usa un elemento desechable si puedes. Si falla un archivo confidencial, empieza por tipo, tamaño aproximado, destino y resultado de la política, sin adjuntar el original.

## Elimina secretos y datos que dan acceso privado

Excluye contraseñas de dosya, códigos de verificación del correo/autenticación/recuperación, cookies de sesión, tokens Bearer, claves de API, secretos de S3/firma de webhooks, contraseña/clave de recuperación de Vault, número/código de seguridad de tarjeta y URL privadas para compartir/solicitar archivos.

Una URL de descarga firmada, un código de autorización OAuth o un token de enlace privado dan acceso aunque no parezcan contraseñas. Oculta consultas y fragmentos de las URL. En solicitudes HTTP, elimina `Authorization`, `Cookie`, `X-Dosya-Signature` y demás cabeceras de credenciales antes de compartirlas. Sustituye los secretos por etiquetas como `[API KEY REDACTED]`; no dejes visibles sus caracteres iniciales ni finales.

Si ya publicaste una credencial, renueva su valor o revócala de inmediato e indica a soporte qué tipo se expuso y cuándo. Editar un mensaje posterior no garantiza que no hubiera copias fuera de la conversación visible.

## Recorta registros y capturas

Incluye solo líneas cercanas a la solicitud fallida. Conserva el error exacto, el estado, la operación, la hora y el ID no secreto. Elimina volcados del entorno, cabeceras de autorización, usuarios locales, rutas de la carpeta personal, archivos ajenos al problema, correos y contenido de peticiones o archivos.

El control de adjuntos admite PNG, JPEG, WebP y GIF: hasta tres imágenes por mensaje, de hasta 5 MiB (5.242.880 bytes) cada una. El formulario dice «Cada imagen debe ocupar menos de 5 MB.». Recorta hasta el control y el error pertinentes antes de subir. No admite vídeos de pantalla, archivos comprimidos, documentos ni cualquier original que falle. Descríbelo y espera un medio de transferencia privada autorizado.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Ejemplo de ajustes de seguridad de un espacio de trabajo de dosya con controles propios que debes recortar y ocultar antes de adjuntar a una solicitud de soporte." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Los ajustes del espacio de trabajo pueden revelar nombres, políticas y opciones de acceso. Conserva solo el control necesario para explicar el problema y oculta los demás valores. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Crea y revisa la solicitud privada

1. En la web con sesión iniciada, abre el menú de perfil y elige **Obtener ayuda**.
2. Selecciona **Crear solicitud** y la categoría más adecuada, como **Problema técnico**.
3. Escribe un asunto con la acción y el resultado. Admite hasta 200 caracteres.
4. Añade los pasos para reproducirlo y las pruebas. La descripción admite hasta 10.000 caracteres.
5. Adjunta hasta tres imágenes admitidas con datos ocultos, de hasta 5 MiB (5.242.880 bytes) cada una.
6. Relee todo el borrador, incluidos nombres de archivo y barras de dirección visibles. Selecciona **Crear solicitud** una vez.

La conversación creada aparece en **Abierto**. Añade nuevas pruebas a la misma solicitud para conservar juntas las horas y las respuestas; no abras duplicados solo para pedir novedades. **Informar de error** es otro proceso con datos de diagnóstico estructurados. Revisa qué enviará antes de hacerlo. Usa **Crear solicitud** para conversar con soporte sobre tu cuenta.

## Ejemplos de diagnóstico por aplicación o interfaz

| Problema | Pruebas útiles | Excluye |
| --- | --- | --- |
| Subida/descarga | Tipo, bytes aproximados, espacio de trabajo/carpeta, estado, cambio de red, error exacto | Bytes confidenciales originales, URL de descarga firmadas, cookies |
| Compartir/solicitar archivos | Fase de creación/apertura/descarga, caducidad, destinatario/navegador, ID de solicitud/enlace si es seguro | Token público, contraseña/código de acceso, datos privados del destinatario innecesarios |
| MCP/OAuth | Cliente/versión, URL del servidor, fase de consentimiento, espacio de trabajo, herramienta y respuesta exacta no secreta | Token de acceso/renovación, código de autorización, texto de archivos expuesto |
| API/S3/SFTP/CLI | Método/operación, versión, punto de conexión/puerto, estado/código, hora, ID de solicitud con datos ocultos | Clave, secreto, cabecera Authorization, ruta privada completa del objeto |
| Copia de seguridad móvil | Plataforma/versión, etiqueta Copia de seguridad, alcance del permiso, política, espacio de trabajo, tipo/tamaño | Fotos, lista completa de biblioteca, credenciales de copia del dispositivo |
| Facturación/cuenta | Plan, fecha de factura, últimos cuatro dígitos solo si se piden, método de acceso, error | Tarjeta completa, código de seguridad, contraseña, datos 2FA/recuperación |

## Resultado esperado

Busca en el borrador y los adjuntos `dos_`, `DOSYA`, `whsec_`, `Authorization`, `Cookie`, `token=`, `code=`, consultas largas, códigos QR y URL privadas. Confirma que la hora incluye zona horaria y que el informe identifica una operación concreta que falla. Conserva la referencia de la solicitud creada.

Una respuesta legítima de soporte no necesita tu contraseña, código de verificación en dos pasos, clave de recuperación de Vault ni secreto completo de API/S3. Si los pide, no los facilites. Usa la conversación de soporte existente con sesión iniciada para cuestionar la petición y proteger cualquier credencial ya revelada.

## Guías relacionadas

- [Contacta con soporte](/troubleshooting/contact-support)
- [Responde ante actividad sospechosa](/account/suspicious-activity)
- [Recupera el acceso a Vault](/files/vault-recovery)
