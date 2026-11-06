---
{
  "articleId": "hc-desktop-office-preview",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza un documento de Office en escritorio",
  "summary": "Lee archivos de Office convertidos a PDF en el servidor desde escritorio. Consulta el límite de 50 MiB del original y resuelve errores de conversión o red.",
  "category": "desktop",
  "articleSlug": "desktop-office-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/desktop/src/renderer/components/files/OfficePreview.tsx, apps/desktop/src/renderer/lib/file-type.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts y apps/desktop/tests/e2e/office-preview.spec.ts. Se verificaron los formatos, límite de 50 MiB, reintento cada 3 segundos, máximo de 20 intentos, versiones y mensajes de fallo exactos. No se repitieron pruebas de comportamiento en producción.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "vista previa de Office en escritorio",
    "visor de archivos de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fdcd5371b128691fc7b5cc81f968b257ba8c24d4bcf615a9bbc45161ec08a58"
}
---
La aplicación pide convertir el documento a PDF en el servidor y muestra el resultado en un visor integrado de solo lectura. La conversión no ocurre solo en tu dispositivo. Previsualizar no edita el original.

<figure class="help-screenshot"><a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp" alt="Vista previa de Office: estado de conversión en el servidor y PDF de solo lectura en la ventana de escritorio." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosya convierte el original de Office apto en el servidor e integra el PDF temporal para leerlo. <a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Usa un archivo DOCX, XLSX, PPTX, DOC, XLS, PPT, ODT, ODS, ODP, RTF o CSV de hasta **50 MiB**. Debes iniciar sesión y tener permiso para verlo. No hay un control de rol separado para esta vista previa.

## Pasos

1. Abre el archivo de Office desde **Archivos**.
2. Mientras se convierte en el servidor, mantén el visor abierto en **Preparando vista previa…**. Si el servidor está ocupado, la aplicación reintenta cada **3 segundos**, hasta **20 intentos**.
3. Lee el resultado con los controles PDF integrados. Es una vista de lectura. Para modificar contenido, usa el flujo de edición separado del producto.
4. Si elegiste una versión antigua antes de abrir el visor, verifica las páginas de esa versión. La versión actual se guarda en caché aparte de las solicitudes de versiones concretas.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Archivos de dosya en escritorio con el original de Office antes de convertirlo a PDF en el servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El PDF es una representación para leer. El original de Office sigue siendo el objeto guardado de referencia. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Al cerrar el componente se revoca la URL del PDF temporal. Solo se limpia el recurso local de vista previa, no el documento de Office guardado.

## Resultado esperado

Las páginas convertidas se leen en la ventana de escritorio. El original de la nube y su historial de versiones no cambian.

## Resolución de problemas

Al agotarse los reintentos, aparece **«La vista previa está tardando demasiado. Descarga el archivo.»** Si el original supera el límite, aparece **«Este archivo es demasiado grande para la vista previa. Descarga el archivo.»**

**«No se puede previsualizar este tipo de archivo. Descarga el archivo.»** indica un tipo no admitido. **«No se pudo conectar con el servidor.»** indica un problema de conexión. **«No se pudo preparar la vista previa de este archivo.»** cubre otros fallos de conversión. Descarga el original si los reintentos no consiguen una vista previa.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Previsualiza archivos](/files/preview-files)
