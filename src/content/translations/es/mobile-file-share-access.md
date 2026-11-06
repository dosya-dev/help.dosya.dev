---
{
  "articleId": "hc-mobile-file-share-access",
  "locale": "es",
  "revision": 1,
  "title": "Comparte un archivo desde el móvil con el acceso correcto",
  "summary": "Crea un enlace desde el móvil con los ajustes correctos de caducidad, destinatarios, contraseña, solo lectura, metadatos y límite de descargas. Verifica el enlace activo.",
  "category": "files",
  "articleSlug": "mobile-file-share-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/payload.ts, apps/mobile/src/share/api.ts, apps/mobile/src/lib/validationPolicy.generated.ts, apps/mobile/app/(tabs)/(files)/file/[id]/share.tsx, apps/mobile/app/shares/index.tsx y apps/mobile/app/shares/[id].tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "acceso al compartir archivos en el móvil",
    "Detalles del manejo de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "be1314cc1ad1678949e27fef69ca0709ebd3f638efb80c89917c6c35909b6f31"
}
---
Hay dos modos de entrega: **Obtener enlace** crea una URL que puedes copiar o pasar a otra aplicación; **Enviar por correo** puede limitar el acceso a destinatarios concretos que se verifican con un código de un solo uso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" alt="Uso compartido móvil: entrega por enlace o correo, controles de acceso, creación, verificación del registro del servidor en Enlaces compartidos y prueba sin sesión iniciada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Uso compartido móvil: elige entrega por enlace o correo, configura el acceso, crea el enlace, verifica su registro en **Shares** y prueba la experiencia del destinatario. <a class="workflow-map-full" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La caducidad predeterminada viene del espacio de trabajo, si está configurada; si no, el panel empieza en 7 días. Las opciones son **1 hora**, **24 horas**, **7 días**, **30 días**, **90 días**, **Elegir fecha** y **Nunca**.

## Pasos

1. Abre el archivo, elige **Enlace** y selecciona **Obtener enlace** o **Enviar por correo**.
2. Ajusta **Caduca**; elige la fecha personalizada antes de enviar. La caducidad no puede superar 3.650 días.
3. Para correo, añade todos los destinatarios y activa **Solo estas personas pueden abrirlo.** si no quieres que reenviar el enlace dé acceso a otras personas.
4. Configura **Proteger con contraseña**, **Solo lectura, sin descargas**, **Quitar metadatos de la foto** y un **Límite de descargas** entero según necesites.
5. Crea o envía el enlace; corrige el mensaje de validación concreto sin debilitar un control por error.
6. Copia la URL de **Enlace activo**. Abre **Ajustes** → **Enlaces**, elige el enlace nuevo, verifica sus ajustes en el servidor y pruébalo sin sesión iniciada.

### Qué garantiza cada control

La contraseña debe tener al menos 8 caracteres. **Solo lectura, sin descargas** quita el botón de descarga y muestra imágenes reducidas, pero se puede capturar todo lo visible. Al activar solo lectura, se oculta el límite de descargas porque no se permiten descargas.

**Quitar metadatos de la foto** quita datos EXIF, XMP e IPTC —ubicación, cámara y hora de captura— de las fotos entregadas por el enlace; no cambia el original guardado. El límite de descargas debe ser un entero de al menos 1 y detiene el enlace tras ese número de descargas.

La restricción a destinatarios solo existe en el envío por correo. Sin ella, cualquiera que consiga la URL puede abrirla. Al compartir carpetas se avisa también de cuántos elementos ocultos o bloqueados quedarán fuera.

### Mensajes exactos de validación

El panel puede indicar **Falta la fecha de caducidad del enlace. Elige una fecha o una opción preestablecida.**, **El límite de descargas debe ser un número entero de al menos 1.**, **Introduce una contraseña o desactiva la protección con contraseña.**, **Añade al menos una dirección de correo.** o nombrar un correo inválido. La política del espacio de trabajo aún puede exigir contraseña o reducir la caducidad. La frase bajo **Enlace activo** usa las etiquetas del selector local; la respuesta de creación da la URL, sin un `expires_at` definitivo. Así, una fecha personalizada puede aparecer solo como **Caduca**; una opción limitada por la política puede seguir mostrando la etiqueta solicitada. Usa el detalle de **Enlaces compartidos** como registro del resultado real del servidor.

## Resultado esperado

El enlace nuevo aparece en **Enlaces compartidos** con la caducidad y reglas de acceso devueltas por el servidor; la prueba del destinatario sin sesión se comporta conforme a ellas. El archivo original de la nube sigue igual.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga un archivo en el móvil](/files/mobile-download-file)
