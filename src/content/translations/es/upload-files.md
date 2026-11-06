---
{
  "articleId": "hc-upload-files",
  "locale": "es",
  "revision": 1,
  "title": "Sube archivos y carpetas a dosya",
  "summary": "Elige un espacio de trabajo y una carpeta en la nube, sube archivos sueltos o un árbol de carpetas completo y verifica cada elemento completado en dosya.",
  "category": "uploading",
  "articleSlug": "files-and-folders",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/pages/uploads.tsx, apps/web/src/pages/role-create.tsx, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/dropped-entries.test.ts, apps/web/src/lib/folder-upload.ts, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/upload-drop.test.ts, apps/web/src/lib/upload-tree.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/folders/batch.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts y apps/api/src/lib/upload/init-gates.ts. Se verificaron las etiquetas exactas de destino y selectores, los permisos Acceder a Subidas, Subir archivos y Crear carpetas, la omisión de ramas fallidas, la conservación de nombres de origen, la reconstrucción de directorios vacíos arrastrados, el máximo de 2.000 archivos al expandir y el rechazo exacto, la alternativa al arrastre, los controles de simultaneidad, las políticas del espacio de trabajo y las acciones de elementos completados. Se inspeccionaron las tres capturas con la interfaz actual; no se cambió ningún recurso. Comprobación puntual el 2026-10-23: apps/web/src/pages/uploads.tsx muestra upload.action.selectFiles y upload.action.selectFolder en la zona de subida. Solo se actualizaron las etiquetas citadas a Select files y Select folder; no se hizo ninguna subida en producción.",
  "related": [
    "hc-create-link",
    "hc-failed-upload"
  ],
  "keywords": [
    "subir",
    "carpeta",
    "explorar",
    "arrastrar y soltar",
    "archivos"
  ],
  "sourceRevision": 4,
  "sourceHash": "37f134c0148fd809fcb5b8c8abd69cad4cd30b4fb672f34256598cd97d6d2c92"
}
---
Abre **Subidas**, elige el destino en **Opciones de subida → Carpeta** y usa **Elegir archivos** o **Seleccionar carpeta**. Espera a **Hecho** en la cola de subida antes de revisar o compartir los archivos subidos.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev) y selecciona el espacio de trabajo que debe recibir los archivos.
- Tu rol necesita **Acceder a Subidas** para abrir `/uploads` y **Subir archivos** para transferir bytes. Para subir un árbol de directorios también necesita **Crear carpetas** cuando dosya deba recrear un directorio que falte.
- El espacio de trabajo debe tener capacidad y admitir el tamaño y la extensión del archivo según sus políticas actuales.
- Conserva los originales disponibles en tu dispositivo y el navegador activo hasta que acabe la transferencia. Evita cambiarlos durante la subida.
- Estos pasos corresponden al almacenamiento normal del espacio de trabajo. [Vault](https://dosya.dev/vault/) tiene un proceso de cifrado aparte. Elegir un archivo en esta página no lo convierte automáticamente en una subida a Vault.

## Pasos: elegir el destino

1. **Abre Subidas.** Selecciona **Subidas** en la navegación. El título de la página es **Subir archivos**. También puedes abrir [Subidas](https://app.dosya.dev/uploads) directamente o elegir **Subir** en la barra de **Archivos**.
2. **Comprueba el espacio de trabajo.** Confirma el elegido en el selector de la aplicación. Los archivos irán a ese espacio: elígelo antes de iniciar otro lote.
3. **Elige la carpeta.** Busca **Opciones de subida** y después **Carpeta**. El botón muestra inicialmente **Raíz**, salvo que hubiera un destino al abrir la página. Raíz significa el nivel superior del espacio de trabajo.
4. **Confirma otro destino si hace falta.** Pulsa el botón de carpeta, elige una en **Seleccionar carpeta** y confirma con **Seleccionar carpeta**. Comprueba el nombre actualizado antes de añadir archivos. Cambiar el destino afecta a los archivos que añadas después; no traslada un lote que ya está en cola.

<figure class="help-screenshot">
  <a href="/screenshots/files-upload-2026-10-10.webp">
    <img src="/screenshots/files-upload-2026-10-10.webp" alt="Página de archivos con muestras y una carpeta: el número 1 señala la navegación de archivos y la 2 el botón de subida de la barra superior." width="1440" height="520" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Abre Archivos en el espacio de trabajo elegido. <strong>2.</strong> El botón Subir de la barra también abre el proceso de subida. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: añadir archivos o una carpeta

1. **Elige archivos sueltos.** Selecciona **Elegir archivos** en la zona de subida, elige los archivos y confirma. Se guardan directamente en el destino elegido en **Carpeta**.
2. **O elige una carpeta entera.** Selecciona **Seleccionar carpeta** y confirma el directorio. El navegador proporciona rutas relativas con el nombre de la carpeta elegida, por lo que `Photos/a.jpg` se guarda como `destination/Photos/a.jpg`.
3. **O arrastra y suelta.** Suelta archivos o un directorio en **Suelta aquí archivos o carpetas para subirlos**. Si el navegador admite el arrastre de directorios, se conservan el nombre de la carpeta superior y la estructura anidada. También se recrean los directorios vacíos anidados y un directorio arrastrado completamente vacío.
4. **Revisa la cola.** **Cola de subida** aparece al añadir archivos. Revisa los nombres, el tamaño total y el progreso individual. Un archivo no termina de subirse hasta que su fila muestre **Hecho**.
5. **Ajusta las subidas simultáneas si resulta útil.** El navegador usa 3 archivos a la vez por defecto y ofrece de 1 a 5. Un máximo inferior del espacio de trabajo elimina las opciones que lo superan. Reduce el valor si varias transferencias saturan la conexión.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp">
    <img src="/screenshots/upload-destination-2026-10-10.webp" alt="Página de subida con zona para soltar y opciones: el número 1 señala la carpeta y la 2 el botón de destino en la raíz." width="1160" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Busca Carpeta en Opciones de subida. <strong>2.</strong> Comprueba o cambia el destino antes de añadir archivos. Raíz significa el nivel superior del espacio de trabajo. <a href="/screenshots/upload-destination-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: confirmar la finalización

1. **Espera a Hecho.** Mantén la pestaña abierta hasta que terminen las subidas necesarias. Ir a otra página de la aplicación puede mantener disponible el panel de subidas mientras avanzan las subidas. Cerrar o recargar la pestaña es otra acción.
2. **Abre el resultado completado.** Usa **Ver archivo** junto a una fila completada para encontrar el archivo o **Ir a la ubicación** para abrir su carpeta.
3. **Comprueba el destino.** En **Archivos**, confirma los nombres y la estructura de carpetas en el espacio de trabajo previsto. Abre un archivo pequeño de prueba al comprobar un proceso nuevo.
4. **Limpia la cola completada cuando quieras.** **Quitar completadas** quita las entradas finalizadas de la cola. Los archivos completados siguen en el almacenamiento.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp">
    <img src="/screenshots/upload-completed-2026-10-10.webp" alt="Cola de subida tras completar una muestra: el número 1 señala el estado Hecho y la 2 la acción para ver el archivo." width="1160" height="460" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Hecho confirma que acabó esta subida. <strong>2.</strong> Elige Ver archivo para revisar el resultado o Ir a la ubicación para abrir su carpeta. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Los archivos sueltos completados aparecen directamente en la carpeta elegida del espacio de trabajo. Un directorio seleccionado o arrastrado conserva el nombre de la carpeta superior y las rutas anidadas, sin aplanar sus archivos. Por ejemplo, añadir `Photos/a.jpg` a `Client delivery` produce `Client delivery/Photos/a.jpg`.

dosya crea el árbol de directorios que falta antes de poner en cola las filas de archivos. Arrastrar un directorio también crea directorios vacíos si el navegador lo admite porque el navegador proporciona sus entradas. Un selector de carpetas solo proporciona rutas asociadas a archivos: un directorio elegido completamente vacío puede no aportar ninguna entrada que recrear. Un lote iniciado desde un grupo conserva estas ubicaciones y añade los archivos completados a esa colección sin jerarquía.

## Solución de problemas y límites

Si la página indica **Tu rol no permite subir archivos**, pregunta al propietario o administrador del espacio de trabajo por el permiso de subida. Elegir los mismos archivos repetidamente no cambiará tu rol.

Si una fila muestra **Error**, lee la causa indicada. Comprueba la conexión, el almacenamiento disponible y el acceso al destino. Usa **Reintentar** cuando esté disponible, o **Reintentar los fallidos** solo tras corregir la causa común. Las filas completadas no se reinician.

Si el mensaje indica **Esta carpeta está bloqueada. Introduce su contraseña para abrirla.**, desbloquea ese destino exacto antes de reintentar. Elegir otra carpeta abierta no mueve una fila ya en cola.

Si se rechaza un archivo por una regla de tamaño o extensión, la fila conserva la causa y nunca empieza a transferir. Un propietario o administrador debe cambiar la regla del espacio de trabajo, o debes elegir un archivo de origen que la cumpla.

Si el selector de carpetas no devuelve archivos, el navegador no ha proporcionado rutas relativas de archivos. Si el directorio vacío debe existir en dosya, arrástralo en un navegador que proporcione entradas de directorios o crea la carpeta a mano.

Si al crear carpetas aparece **You don't have permission to create folders**, pide **Crear carpetas** a un propietario o administrador, o sube archivos sueltos a un destino existente. **No se pudieron crear algunas carpetas** significa que se pudieron usar otras ramas; **No se pudieron crear las carpetas**, que no se pudo poner en cola ningún archivo. Se omiten los archivos de cada directorio fallido y se informa de ello, sin agruparlos en una carpeta superior perdiendo la estructura.

La expansión de la selección o el arrastre se detiene tras 2.000 archivos. Para un árbol de carpetas, dosya muestra **Demasiados archivos a la vez** y un detalle de la forma **Solo se han puesto en cola los primeros 2.000 archivos. Se han omitido _N_ archivos. Arrastra el resto por separado.** Anota cuántos se omitieron, deja acabar los que están en cola y añade el resto en otro lote. Elegir archivos sueltos sigue la vía directa a la cola y puede mostrar solo **Subiendo 2.000 archivos**. Compara cuántos elegiste con los que hay en cola y añade el resto aparte.

Los datos de transferencia pueden dejar de estar disponibles tras recargar el navegador. Si **Reintentar** está desactivado y el mensaje pide volver a añadir el archivo, elige el original del dispositivo. Revisa primero los completados para no reenviar una carpeta entera sin necesidad.

Usa [los pasos de recuperación tras un corte de red](/uploading/upload-resume-after-network) cuando la fila pase a **Interrumpido** y consulta [los estados de progreso de subida](/uploading/progress-and-states) antes de reiniciar un lote con estados distintos.

La compatibilidad del navegador con carpetas, los límites del servicio, la cuota de almacenamiento y las políticas del espacio de trabajo afectan a la subida. Los ejemplos de la zona de subida no garantizan que se admita cualquier formato o tamaño. Puedes reintentar errores de conexión recuperables, pero la subida puede necesitar supervisión.

- Un espacio de trabajo puede fijar reglas de tamaño, almacenamiento por miembro, extensiones, almacenamiento total y subidas simultáneas. La fila fallida o las opciones de simultaneidad reflejan la regla aplicable.
- Los nombres de archivos y carpetas deben pasar las comprobaciones del servidor. Cambiar localmente el nombre de un original rechazado cambia el que se enviará en el siguiente intento nuevo.
- Cada expansión de una selección o un arrastre pone en cola como máximo 2.000 archivos. En un árbol de carpetas se informa de los omitidos; para archivos sueltos, compara tú el número seleccionado con el de la cola.
- Un directorio elegido o arrastrado conserva el nombre de origen. Los archivos sueltos no tienen ruta relativa de carpeta y se guardan directamente en el destino elegido.
- Arrastrar directorios conserva las entradas explícitas de directorios vacíos. El selector solo reconstruye las rutas de directorios presentes en los archivos elegidos.
- Cambiar **Carpeta** cuando ya hay elementos en cola solo afecta a lo que añadas después. Las filas existentes conservan los ID de destino originales.
- **Quitar completadas** quita los registros finalizados de la cola y deja los archivos en la nube.

Si el problema persiste, usa [soporte privado](https://app.dosya.dev/support). Indica el navegador, el tamaño aproximado, el paso que falla y el error exacto. No necesitas publicar el archivo privado en una consulta pública.

## Preguntas frecuentes

### ¿Puedes salir de Subidas mientras hay una transferencia?

Puedes navegar por la aplicación mientras sigue la cola global. Mantén la pestaña activa y comprueba el panel de subidas o vuelve a **Subidas** para confirmar que ha acabado. Cerrar o recargar la pestaña puede interrumpir la transferencia.

### ¿Por qué esperan los archivos en lugar de subirse a la vez?

**Subidas simultáneas** limita cuántos se transfieren a la vez y un espacio de trabajo puede imponer un máximo inferior. Los elementos en espera no son necesariamente fallos. Comprueba si avanzan los que están en curso.

### ¿Quitar completadas elimina los archivos subidos?

No. Quita las entradas finalizadas de la vista de la cola. Usa **Ver archivo** o **Ir a la ubicación** antes de borrarlas si quieres comprobar dónde se guardó un archivo completado.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Mira el tutorial de subida existente](https://dosya.dev/tutorials/upload-files-and-folders/)
- [Por qué fallan las subidas grandes](https://dosya.dev/blog/why-large-uploads-fail) explica problemas generales de transferencia.
