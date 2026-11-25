---
{
  "articleId": "hc-mobile-offline-files",
  "locale": "es",
  "revision": 3,
  "title": "Guardar archivos sin conexión en el móvil",
  "summary": "Guarda archivos y carpetas en un móvil, comprueba el espacio que usan y quita copias sin borrar los originales.",
  "category": "files",
  "articleSlug": "mobile-offline-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se probó la función en un dispositivo físico. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-mobile-save-device",
    "hc-storage-usage"
  ],
  "keywords": [
    "archivos sin conexión",
    "almacenamiento móvil",
    "quitar copia"
  ],
  "sourceRevision": 1,
  "sourceHash": "9da17c49e116b4961322abe2db94a742afa3517b7ce14df5c922155f96a6e1cb"
}
---
Usa **Hacer disponible sin conexión** para guardar un archivo o carpeta dentro de dosya en este móvil. Conéctate a internet y espera a que termine la descarga antes de necesitarlo sin conexión. Guardarlo en un móvil no lo deja disponible sin conexión en otros dispositivos.

## Guarda y abre una copia

1. Abre **Archivos**, elige el espacio de trabajo y busca el archivo o carpeta.
2. Abre su menú y selecciona **Hacer disponible sin conexión**. Si una carpeta necesita descargar más de 1 GB, revisa el número de archivos y el tamaño, y confirma **Descargar**.
3. Abre **Ajustes**. En **Archivos sin conexión**, toca **Almacenamiento de archivos sin conexión** para abrir **Sin conexión**.
4. Comprueba el estado. **Pendiente de descarga** o **Descargando** indica que aún no está listo. La marca **Disponible sin conexión** señala la copia guardada.
5. Abre el archivo desde **Sin conexión**. Si guardaste una carpeta, ábrela y luego abre el archivo. Esta pantalla usa la copia del móvil.

Con conexión, usa **Sincronizar** para comprobar cambios. Una copia guardada puede estar desactualizada mientras espera Wi-Fi, espacio o cuota. Algunos tipos muestran **Vista previa no disponible sin conexión** aunque se haya guardado el original.

No puedes guardar elementos de Vault ni archivos o carpetas restringidos por bloqueo. Los archivos restringidos dentro de una carpeta guardada no se descargan.

## Gestiona espacio y descargas

En **Ajustes → Archivos sin conexión**:

- **Almacenamiento de archivos sin conexión** muestra lo que ocupan las copias en este móvil.
- **Descargar con datos móviles** permite descargar fuera de Wi-Fi. Está desactivado por defecto. Las comprobaciones de cambios pueden ejecutarse con cualquier conexión.
- **Límite de espacio** ofrece **Desactivado**, **5 GB**, **10 GB**, **25 GB** o **50 GB**. Desactivado significa que no hay límite opcional. Una descarga se detiene si superaría el límite elegido.

Si aparece **Esperando Wi-Fi**, conéctate a una red Wi-Fi o permite los datos móviles. Una VPN puede hacer que la conexión no se considere apta para descargas solo por Wi-Fi. Si aparece **No hay espacio suficiente en este móvil**, libera almacenamiento. Si aparece **Supera tu límite de espacio sin conexión**, quita copias o aumenta el límite. Después, usa **Sincronizar**.

## Elimina las copias sin conexión

Abre **Sin conexión** y toca **Quitar** junto a un elemento, o elige **Quitar del móvil** en su menú. Se quita la selección sin borrar el archivo en la nube. Una copia puede permanecer si otra carpeta o archivo guardado aún la necesita.

Para borrar todas las copias, abre **Ajustes → Archivos sin conexión → Quitar todos los archivos sin conexión**, toca **Quitar** y confirma. El diálogo indica que los archivos permanecen en dosya. Puedes hacerlo sin conexión.

El botón **Borrar** de **Almacenamiento en caché** no elimina los archivos sin conexión. Cerrar sesión borra las copias y ajustes de esa cuenta en el móvil. Si pierdes acceso a un archivo de la nube, dosya solo podrá quitar la copia al reconectar y comprobar el acceso.

## Resultado esperado

El elemento muestra **Disponible sin conexión** y se abre desde **Sin conexión** sin red si el tipo admite la vista previa. Quitar la selección deja intacto el archivo de la nube.

## Guías relacionadas

- [Guardar un archivo en el dispositivo](/files/mobile-save-device)
- [Comprender los límites de almacenamiento](/uploading/storage-usage)
