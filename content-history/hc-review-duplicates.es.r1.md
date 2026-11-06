---
{
  "articleId": "hc-review-duplicates",
  "locale": "es",
  "revision": 1,
  "title": "Revisa duplicados exactos antes de eliminar copias",
  "summary": "Compara grupos de archivos idénticos, elige qué copia conservar, mueve las demás a Eliminado y elimínalas definitivamente solo después de revisarlas.",
  "category": "files",
  "articleSlug": "review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados la página Duplicados en inglés, el código web/API y pruebas específicas el 12/10/2026. Las capturas usan un espacio de trabajo local aislado de propietario, datos controlados de la API actual y grupos ficticios de copias exactas. Se confirmó agrupación SHA-256 tras filtrar visibilidad, orden por más reciente, selección salvo el más reciente, casillas manuales, cálculo de bytes seleccionados, aviso de todas las copias, envío por lotes a papelera, progreso, límite de 100 grupos y análisis en segundo plano de hasta 256 MiB. No se analizó ningún espacio de trabajo ni se hizo limpieza destructiva en producción.",
  "related": [
    "hc-permanent-delete",
    "hc-restore-deleted",
    "hc-organize-files",
    "hc-storage-usage"
  ],
  "keywords": [
    "archivos duplicados",
    "copias exactas",
    "eliminar duplicados",
    "Seleccionar todos salvo el más reciente",
    "recuperar almacenamiento",
    "búsqueda de duplicados",
    "mover a la papelera",
    "conservar el más reciente"
  ],
  "sourceRevision": 1,
  "sourceHash": "e838cbf45efe05d6b3980ae250502da78334582f84558e4393270d781037fd4e"
}
---
Duplicados agrupa archivos cuyos bytes almacenados tienen la misma huella de contenido, calculada con un algoritmo criptográfico. Nombres y carpetas pueden diferir. Fotos parecidas, exportaciones redimensionadas y documentos editados por separado no son duplicados salvo que sus bytes sean idénticos.

Mover copias a la papelera es recuperable, pero los bytes siguen contando para el almacenamiento hasta eliminarlas definitivamente de **Eliminado**. Revisa qué copia conservarás en cada grupo antes de ambas acciones.

## Antes de empezar

- Confirma el espacio de trabajo activo. Los resultados no combinan espacios de trabajo.
- Usa la búsqueda de la cabecera, introduce `Duplicados` y elige **Duplicados** para abrir la página.
- Espera a que acabe el recuento **La búsqueda de duplicados sigue en curso** antes de dar los resultados por completos.
- Comprueba si alguna copia tiene nombre, carpeta, enlace para compartir, comentarios o historial más útiles. El contenido idéntico no hace intercambiables los registros.
- Tu rol debe permitir acceder a Archivos y eliminar las copias elegidas.
- Usa primero **Mover a la papelera**. Elimina definitivamente solo tras verificar la copia conservada.

## Pasos: compara grupos de duplicados

1. Abre **Duplicados** en el espacio de trabajo correcto.
2. Lee el número de grupos y los bytes recuperables totales de arriba.
3. Revisa cada tarjeta: muestra cuántas copias idénticas hay, el tamaño de cada una y los bytes de todas salvo la que conservarías.
4. Compara nombre, carpeta y fecha de creación de cada archivo.
5. Usa la ruta junto a una copia para abrir su carpeta si necesitas contexto.
6. Decide qué copia conservar. La primera lleva **Más reciente**, según cuándo se creó en dosya.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Duplicados de dosya con dos grupos ficticios de copias exactas, etiquetas de más reciente, rutas de carpeta y totales de bytes recuperables." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Cada tarjeta contiene archivos idénticos en bytes y contexto de ubicación y fecha para elegir qué copia conservar. Nombres y datos son ficticios y locales. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>


## Pasos: selecciona copias con seguridad

1. En un grupo, elige **Seleccionar todos salvo el más reciente** en su tarjeta si quieres conservar la copia más reciente de dosya.
2. Para aplicar esa regla a todos los grupos visibles, elige **Seleccionar todos salvo el más reciente** arriba.
3. Ajusta casillas individuales si otra copia tiene mejor nombre o ubicación. Deja sin seleccionar al menos una copia que quieras conservar en cada grupo.
4. Revisa el recuento seleccionado y las filas resaltadas antes de seguir.
5. Si están todas las copias de un grupo seleccionadas, detente y desmarca al menos una. La confirmación avisa, pero no decide cuál conservar.

## Pasos: mueve copias seleccionadas a Eliminado

1. Elige **Mover _n_ a la papelera**.
2. Lee el recuento y la estimación de bytes seleccionados.
3. Elige **Mover a la papelera**.
4. Espera al mensaje de finalización y a que se actualice Duplicados.
5. Abre la copia conservada desde su carpeta y confirma que funcione.
6. Abre **Archivos** → **Eliminado** y verifica que solo estén las copias deseadas.
7. Restaura cualquier selección errónea. Tras la revisión, elimina definitivamente las copias no deseadas para liberar almacenamiento del espacio de trabajo.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp"><img src="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp" alt="Confirmación de dosya para mover tres duplicados a la papelera con una estimación de 55 MB seleccionados." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>El diálogo confirma cuántas copias van a la papelera y sus bytes seleccionados. Se pueden recuperar y siguen contando para el almacenamiento hasta eliminarlas definitivamente. <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>


## Resultado esperado

Las copias elegidas van a **Eliminado**; la conservada sin seleccionar sigue en su carpeta original. Duplicados se actualiza y quita los grupos que ya no tienen al menos dos copias visibles sin eliminar.

Solo se recupera almacenamiento del espacio de trabajo tras eliminar definitivamente las copias no deseadas de Eliminado. Hasta entonces, la papelera permite recuperarlas.

## Límites del análisis y permisos

- Los grupos usan la huella de contenido almacenada, no nombre, extensión, aspecto ni similitud de metadatos.
- El análisis se activa por espacio de trabajo y se hace en segundo plano. Si no ha acabado, puede omitir grupos temporalmente.
- El analizador actual no calcula huellas de archivos de más de 256 MiB. Sin huella completada, no aparecen: una página vacía no prueba que se hayan comparado todas las copias posibles.
- La página muestra los 100 grupos más grandes, pero los totales de grupos y bytes recuperables abarcan todos los resultados. Tras limpiar pueden aparecer más grupos.
- La visibilidad de ocultos y el confinamiento a carpetas se aplican antes de agrupar. Solo ves copias a las que tu rol tiene acceso.
- **Más reciente** es la copia creada más recientemente en dosya. Con bytes idénticos, es una opción práctica por defecto, no un juicio sobre nombre, carpeta o actividad.
- La estimación seleccionada cuenta el tamaño completo de cada copia elegida. Moverla a Eliminado aún no reduce el indicador de almacenamiento.
- Se elimina por lotes limitados. Un fallo puede dejar parte en la papelera y parte sin eliminar; usa la página actualizada para ver qué queda.

## Solución de problemas

**Duplicados muestra Buscando duplicados en tus archivos.** Deja activo el análisis del espacio de trabajo y vuelve después. Se actualiza mientras quedan candidatos pendientes.

**No hay duplicados pese a la coincidencia de nombres.** El nombre no basta. Los bytes pueden diferir, el análisis puede estar desactivado o pendiente, los archivos superar su límite o la visibilidad excluir una copia.

**Fotos parecidas están en grupos distintos o en ninguno.** Redimensionar, recomprimir, recortar, editar metadatos o exportar de nuevo cambia los bytes. El buscador actual detecta copias exactas, no similitud visual.

**He seleccionado todas las copias.** Desmarca al menos una antes de confirmar. Si ya las moviste, restaura desde Eliminado la que quieras conservar antes de cualquier eliminación definitiva.

**Los bytes recuperables no cambiaron el indicador.** Mover a la papelera conserva los archivos y su uso de almacenamiento. Elimina definitivamente de Eliminado las copias revisadas que no quieras conservar.

**Quedan copias seleccionadas en la página.** Lee el mensaje de finalización y recarga. Resuelve fallos de propiedad, bloqueo o permisos y reintenta solo las restantes.

## Preguntas frecuentes

### ¿Las fotos parecidas se consideran duplicados?

Solo si sus bytes almacenados son idénticos. Imágenes parecidas con otras exportaciones, metadatos o ediciones no se agrupan como copias exactas.

### ¿Qué copia queda tras Seleccionar todos salvo el más reciente?

La primera copia de cada grupo, la más reciente en dosya, queda sin seleccionar. Puedes cambiar casillas si quieres conservar otro nombre o carpeta.

### ¿Mover a la papelera libera los bytes de inmediato?

No. Crea un estado recuperable en la papelera. Tras comprobar la copia conservada, elimina definitivamente las demás de Eliminado.

## Guías relacionadas

- [Elimina archivos definitivamente y libera almacenamiento](/files/permanently-delete-files)
- [Restaura un archivo o carpeta eliminados](/files/restore-deleted)
- [Organiza archivos con carpetas, favoritos y grupos](/files/organize-files)
- [Entiende el uso de almacenamiento y los fallos de cuota](/uploading/storage-usage)
