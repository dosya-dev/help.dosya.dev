---
{
  "articleId": "hc-move-rename",
  "locale": "es",
  "revision": 1,
  "title": "Mueve y renombra archivos o carpetas",
  "summary": "Renombra sin cambiar de ubicación o mueve dentro del espacio de trabajo activo, tras comprobar los posibles conflictos de nombres y los permisos.",
  "category": "files",
  "articleSlug": "move-and-rename",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron la página inglesa Archivos y el código web/API actual el 2026-10-12. Las capturas locales, con un espacio de trabajo aislado de un propietario y datos controlados de la API actual, muestran diálogos reales. El código y las pruebas confirman los permisos de archivos y carpetas, el rechazo del mismo destino y de nombres duplicados, la prevención de ciclos, los nombres de un solo tramo y los movimientos múltiples. Los diálogos se revisaron antes del envío; no se probaron traslados entre espacios ni el efecto en cada configuración de enlace existente.",
  "related": [
    "hc-organize-files",
    "hc-search-files",
    "hc-create-link",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "mover archivo",
    "mover carpeta",
    "renombrar archivo",
    "renombrar carpeta",
    "Mover a carpeta",
    "nombre duplicado",
    "extensión de archivo",
    "espacio de trabajo"
  ],
  "sourceRevision": 1,
  "sourceHash": "e84d3ead886f07af172144bc66b21b34cd78c704c0ed99692434555bc3ed7c88"
}
---
Usa **Renombrar** para cambiar el nombre sin cambiar de ubicación y **Mover a…** para cambiar de ubicación dentro del espacio de trabajo activo. El selector solo contiene carpetas de ese espacio: no permite transferir entre espacios.

## Antes de empezar

- Confirma el espacio de trabajo y la carpeta: un elemento con el mismo nombre en otro espacio es otro elemento.
- Revisa los permisos: renombrar archivos, renombrar carpetas y mover archivos pueden controlarse por separado según el rol.
- Si puedes, cierra los editores o la sincronización que estén modificando el elemento.
- Busca nombres iguales en el destino: los conflictos se rechazan sin sobrescribir.
- Tras organizar, prueba los enlaces para compartir activos, los clientes de protocolo o la sincronización de escritorio que usen el elemento. No se ha supuesto que todas las rutas externas funcionen igual.

## Pasos: renombra un archivo o una carpeta

1. Abre **Archivos** y busca el elemento.
2. Haz clic derecho o abre el menú de tres puntos.
3. Pulsa **Renombrar**.
4. Escribe el nombre nuevo. Si es un archivo, conserva la extensión salvo que quieras cambiarla: cambiarla no convierte el contenido.
5. Pulsa **Renombrar**.
6. Confirma el nombre en la misma carpeta y abre el elemento una vez para comprobar que has elegido la fila correcta.

<figure class="help-screenshot">
  <a href="/screenshots/rename-file-dialog-2026-10-12.webp"><img src="/screenshots/rename-file-dialog-2026-10-12.webp" alt="Renombrar con FY27 budget forecast seleccionado y la extensión de archivo xlsx intacta." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Cambia el nombre del archivo en la misma ubicación y conserva la extensión si no cambia el formato. <a href="/screenshots/rename-file-dialog-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: mueve un elemento

1. Abre el menú del archivo o la carpeta y elige **Mover a…**.
2. En **Mover a carpeta**, elige **Raíz** o una carpeta de destino.
3. Despliega una carpeta para ver sus subcarpetas o usa **Buscar carpetas…** si la jerarquía del espacio de trabajo es grande.
4. Revisa el destino indicado.
5. Pulsa **Mover**.
6. Abre el destino y confirma que el elemento esté allí. Vuelve al origen y comprueba que ya no esté en su ubicación anterior.

<figure class="help-screenshot">
  <a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Mover a carpeta con Projects seleccionado sobre los destinos Brand assets y Client contracts." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>El selector muestra carpetas del espacio de trabajo activo. Aquí está elegido como destino <strong>Projects</strong> antes de Mover. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: mueve varios elementos

1. Marca las casillas de los archivos y las carpetas que quieras mover.
2. Revisa el recuento en la barra de acciones múltiples.
3. Pulsa **Mover**.
4. Elige un destino y confirma.
5. Lee el resultado: si no se han movido todos, se indica cuántos se han movido y cuántos se han omitido.
6. Revisa el origen y el destino antes de volver a intentar mover los omitidos uno a uno.

## Resultado esperado

Renombrar cambia el nombre sin cambiar de carpeta. Mover quita el elemento del listado original y lo sitúa en la carpeta elegida del mismo espacio de trabajo.

Se conserva un único elemento, sin crear otra copia almacenada. Al mover una carpeta se traslada su jerarquía, con las restricciones de acceso, bloqueo y prevención de ciclos.

## Límites y permisos

- Nombres de archivo: hasta 255 caracteres; de carpeta: hasta 100. Deben tener un solo tramo seguro: sin `/`, `\`, caracteres de control, `.` ni `..`.
- No puedes mover un archivo si el destino ya contiene otro con el mismo nombre. También se rechazan las carpetas duplicadas.
- No puedes mover un elemento a su ubicación actual: no cambiaría nada.
- Una carpeta no puede moverse a sí misma ni a sus subcarpetas.
- Mover archivos exige permiso de subida en el destino; mover carpetas exige permiso para renombrar carpetas. Renombrar exige el permiso correspondiente al tipo de elemento.
- Los bloqueos, la ocultación, las restricciones de carpetas o las copias de seguridad bloqueadas pueden añadir límites.
- El selector web solo funciona dentro del espacio de trabajo activo. Para pasar a otro espacio, necesitas una copia aparte, descargar y subir, o una integración compatible.

## Solución de problemas

**No aparecen Renombrar o Mover a.** Puede faltarte el permiso de archivo o carpeta, o la acción puede no estar disponible en esa vista. Pide al propietario del espacio de trabajo que revise el rol antes de cambiar otro permiso al azar.

**Nombre duplicado.** Busca un archivo o una carpeta con el mismo nombre en el destino. Renombra uno de los dos antes de mover o cambia de carpeta. El elemento existente no se sustituye sin avisar.

**No se mueve la carpeta.** El destino no puede ser la propia carpeta ni una de sus subcarpetas. Elige la carpeta superior, otra del mismo nivel o cualquier otra carpeta.

**Falta el destino en el selector.** Confirma el espacio de trabajo y el acceso. Usa la búsqueda de carpetas. El selector no muestra elementos ocultos, inaccesibles o fuera de tu ámbito de acceso.

**Ha cambiado la extensión del archivo.** Renómbralo y restaura la extensión correcta. Pasar de `.xlsx` a `.pdf` solo cambia el nombre: no convierte los bytes de una hoja de cálculo en un PDF.

**Solo se ha movido parte de la selección.** Lee el recuento de movidos y omitidos, inspecciona el destino y vuelve a intentar mover los omitidos uno a uno para identificar el conflicto de nombre, permiso o ciclo de carpetas.

## Preguntas frecuentes

### ¿Puedo mover un archivo a otro espacio de trabajo?

El selector actual solo funciona en el espacio de trabajo activo. Para pasar a otro, usa una copia, descarga y sube los archivos o usa una integración adecuada. Verifica ambas copias antes de borrar.

### ¿Y si el nombre ya existe en el destino?

El movimiento se rechaza con un aviso de duplicado; el archivo o la carpeta existente no se sobrescribe sin avisar.

### ¿Renombrar convierte el formato de archivo?

No. Solo cambia el nombre. Para cambiar el formato del contenido, usa una aplicación que permita convertirlo.

## Guías relacionadas

- [Organiza con carpetas, favoritos y grupos](/files/organize-files)
- [Busca en el espacio de trabajo correcto](/files/search-files)
- [Crea un enlace para compartir](/sharing/create-link)
- [Resuelve conflictos de sincronización de escritorio](/desktop/sync-conflicts)
