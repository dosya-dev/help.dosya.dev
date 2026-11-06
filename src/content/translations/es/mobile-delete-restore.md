---
{
  "articleId": "hc-mobile-delete-restore",
  "locale": "es",
  "revision": 1,
  "title": "Elimina y restaura un archivo en la nube desde el móvil",
  "summary": "Mueve un archivo a la papelera en dosya móvil, restáuralo con seguridad y conoce cuándo la eliminación definitiva lo borra del almacenamiento en la nube.",
  "category": "files",
  "articleSlug": "mobile-delete-restore",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado el 14/10/2026 con las fuentes locales actuales de acciones móviles de archivos, pantalla Papelera, restauración, confirmación de eliminación definitiva y comportamiento del espacio de trabajo activo.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "restaurar archivo eliminado móvil",
    "papelera almacenamiento en la nube",
    "eliminar archivo de la nube",
    "recuperar archivo móvil",
    "restaurar archivo dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3f5f76243ef0328a47d5b5c3f8dfd7327a510c53c03f7c8ab7a7327fc44a959"
}
---
Eliminar un archivo primero lo mueve a **Papelera** del espacio de trabajo activo. Puedes restaurarlo desde el móvil mientras siga allí. La acción aparte de eliminación definitiva lo borra del almacenamiento en la nube y no se puede deshacer.

<figure class="help-screenshot"><a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp"><img src="/screenshots/mobile-trash-restore-map-2026-10-14.webp" alt="Mapa de la interfaz móvil: distingue la flecha Restaurar de la eliminación definitiva." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>En la papelera móvil, usa la flecha Restaurar para recuperar y el icono rojo de papelera solo para la eliminación definitiva. <a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Confirma el espacio de trabajo activo, el nombre exacto y tus permisos de borrar y restaurar archivos. Haz la primera prueba con un elemento prescindible.

## Pasos: mueve un archivo a la papelera

1. Abre **Archivos** y verifica el espacio de trabajo de la cabecera.
2. Busca el archivo y revisa su nombre, tamaño y carpeta.
3. Abre su menú de acciones y elige **Eliminar**.
4. Confirma si se solicita. dosya indica **Movido a la papelera** cuando la solicitud tiene éxito.
5. Vuelve a la lista y confirma que ya no esté en su carpeta original.

Con una Foto en directo, la aplicación puede preguntar si quieres conservar el vídeo asociado o borrar ambas partes. Lee bien la elección: la imagen y el vídeo pueden ser archivos almacenados separados.

## Restaura el archivo en el móvil

1. Abre **Ajustes** y después **Papelera**.
2. Confirma que sigues en el espacio de trabajo donde se borró. La papelera pertenece al espacio de trabajo activo.
3. Identifica el elemento por nombre, tamaño y fecha.
4. Toca la flecha **Restaurar** del color de acento junto al archivo. El icono de papelera del color destructivo es para eliminar definitivamente.
5. Espera a **Restaurado**. Vuelve a **Archivos** y actualiza la carpeta original.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados de dosya: archivos y carpetas en el almacenamiento en la nube hasta la eliminación definitiva." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista de eliminados de la versión de escritorio muestra la misma papelera del espacio de trabajo. Sus elementos siguen usando almacenamiento en la nube hasta la eliminación definitiva. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El archivo suele volver a su ubicación original. Si la carpeta padre ya no existe, el servidor puede restaurar contenido en la raíz del espacio de trabajo. Busca el nombre exacto si no aparece donde esperabas.

## Elimina un archivo definitivamente

En **Papelera** del móvil, toca la papelera roja de un archivo para abrir **¿Eliminar permanentemente?**. El diálogo indica que se borrará del almacenamiento sin posibilidad de deshacer. **Vaciar**, arriba, borra todos los elementos actualmente listados en la papelera de ese espacio de trabajo tras otra confirmación.

La eliminación definitiva puede liberar almacenamiento del espacio de trabajo. Restaurar el archivo no crea una segunda copia ni vuelve a sumar sus bytes al contador: cambia el estado del elemento guardado a activo.

## Resultado esperado

El archivo restaurado vuelve a estar activo en su carpeta original o, si ya no existe, en la raíz del espacio de trabajo.

## Solución de problemas

**El archivo no está en la papelera.** Comprueba el espacio de trabajo activo y que la solicitud de borrado tuviera éxito. Si ya lo eliminaron definitivamente, dosya no puede restaurarlo.

**Se rechaza la restauración.** Tu rol puede no permitir borrar y restaurar archivos, o un bloqueo de copia de seguridad puede impedir cambios. Pide al propietario del espacio de trabajo que confirme tus permisos y reintenta cuando se quite el bloqueo.

**El archivo se restauró, pero no lo encuentras.** Busca el nombre exacto en el espacio de trabajo. Revisa la raíz y la carpeta original.

## Límites y detalles importantes

Cada espacio de trabajo tiene su papelera. La eliminación definitiva es irreversible. Sus elementos siguen ocupando almacenamiento del espacio de trabajo hasta eliminarse definitivamente.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Gestiona los permisos del móvil](/account/mobile-permissions)
