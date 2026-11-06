---
{
  "articleId": "hc-desktop-file-details",
  "locale": "es",
  "revision": 1,
  "title": "Abre los detalles de un archivo en escritorio",
  "summary": "Abre los metadatos de un archivo en escritorio, distingue el diálogo compacto del panel de acciones y consulta bloqueos, versiones, enlaces para compartir e identificadores.",
  "category": "desktop",
  "articleSlug": "desktop-file-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Etiquetas y acciones con acceso restringido verificadas en `apps/desktop/src/renderer/components/files/FileInfoDialog.tsx`, `FileDetailPanel.tsx`, `FileBrowserPage.tsx` y `main/menu-template.ts` el 14/10/2026. No se abrió producción.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "detalles de archivo en escritorio",
    "visor de archivos de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "1b183b22dc5270852dbb7cb0a3a1924332647cdbe61cf1f28d89b6890571eea6"
}
---
dosya ofrece dos vistas de información. **Ver → Ver detalles del archivo** abre el panel derecho **Detalles del archivo** para un único archivo seleccionado. No admite carpetas. **Información**, en el menú contextual de un archivo o una carpeta, abre el diálogo compacto de metadatos de solo lectura.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp" alt="Detalles de archivo en escritorio: selecciona un archivo, revisa los metadatos y distingue entre consultar detalles y modificar el archivo." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Selecciona un solo archivo, abre su información y comprueba el nombre y el ID antes de usar acciones. <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- Abre **Archivos** en el espacio de trabajo correcto y localiza el archivo.
- Selecciona un solo archivo para usar el menú de la aplicación. **Ver detalles del archivo** se activa en Archivos cuando el total seleccionado es uno. Solo abre el panel si es un archivo y no hay carpetas seleccionadas.
- Abrir **Información** no modifica, descarga ni elimina el elemento. Las acciones del panel lateral pueden cambiar datos en la nube. Verifica antes el nombre del archivo.
- Los miembros necesitan acceso al listado. Eliminar, compartir, restaurar y comentar siguen sujetos a rol, propiedad, ámbito de carpeta y bloqueos.

## Pasos

1. Selecciona un solo archivo en **Archivos**. Elige **Ver → Ver detalles del archivo** o pulsa **Command-I** en macOS / **Ctrl-I** en Windows o Linux. Se abre el panel derecho **Detalles del archivo**. No se abre con una carpeta.
2. En **Detalles**, revisa vista previa, historial de versiones, **Propiedades**, **Enlaces para compartir** activos y acciones disponibles: **Ver archivo**, **Descargar**, **Compartir**, **Copiar archivo** y **Eliminar archivo**. **Comentarios** muestra la conversación del archivo.
3. Para metadatos compactos, haz clic derecho en un archivo o carpeta y elige **Información**. Comprueba el nombre y el tipo de la cabecera antes de leer las filas.
4. El diálogo de archivo puede mostrar **Tipo**, **Tamaño**, **Ubicación** si se facilita, **Creado**, **Modificado**, **Versiones**, **Subido por**, **Región**, **Compartir**, **Estado** e **ID**. El de carpeta muestra recuento de elementos, tamaño total y metadatos de carpeta. El tamaño incluye valor legible y bytes exactos.
5. Revisa **Estado**. Un elemento visible sin restricciones muestra **Normal**. Puede mostrar **Bloqueado**, **Bloqueo** u **Oculto**. Pulsa la fila de ID, con ayuda **Copiar ID**, si soporte o un flujo de API necesitan el ID estable. Elige **Cerrar** al acabar. **Información** no guarda cambios.
6. Para un archivo `full_lock`, introduce su contraseña en **Contraseña** y elige **Desbloquear**. Hasta recibir un token de desbloqueo del servidor, el panel oculta versiones y enlaces para compartir y muestra **Este archivo está bloqueado**. Un intento inválido puede mostrar el error del servidor o **Contraseña incorrecta.**. Un fallo de conexión muestra **No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.**

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Aplicación de escritorio de dosya para ir a Archivos y abrir los metadatos de un solo elemento." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Usa el espacio de trabajo activo del escritorio y revisa un solo archivo cada vez para que el diálogo y el panel se refieran al objeto previsto. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El nombre y el ID seleccionados coinciden entre la fila de Archivos y la vista abierta. **Información** muestra metadatos guardados del archivo o de la carpeta sin modificarlo. **Ver detalles del archivo** solo ofrece información y operaciones para su único archivo seleccionado. Un archivo con bloqueo completo sigue restringido hasta aceptar la contraseña correcta.

Restaurar versiones, revocar enlaces y eliminar son cambios separados. Una restauración correcta muestra **Restaurado** y **Restaurado a la versión vN.** Revocar puede fallar con **No se pudo revocar.** / **No se ha podido revocar el enlace para compartir.** Eliminar inicia el flujo normal de papelera. Abrir el panel de detalles no elimina nada.

## Resolución de problemas

**Ver detalles del archivo está desactivado.** Vuelve a Archivos y selecciona un solo elemento. Se desactiva en otras vistas y con cero o varias selecciones.

**Seleccionas una carpeta, pero no se abre el panel.** El recuento del menú incluye carpetas, pero su acción rechaza todas ellas. Haz clic derecho en la carpeta y elige **Información** para sus metadatos compactos.

**No aparece Ubicación.** La fila es condicional. Usa la ruta de navegación de Archivos o la ruta de carpeta para situarlo. Que falte no significa que esté en la raíz del espacio de trabajo.

**No aparecen versiones o enlaces para compartir.** Un archivo con una sola versión no muestra historial. Se excluyen enlaces revocados. Con bloqueo completo, no se carga ninguna lista hasta desbloquearlo.

**Los metadatos parecen antiguos.** Cierra el panel o diálogo, actualiza el listado de archivos y abre el mismo ID. Usa el ID, no un nombre repetido, para distinguir copias con el mismo nombre.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Previsualiza archivos](/files/preview-files)
