---
{
  "articleId": "hc-version-history",
  "locale": "es",
  "revision": 1,
  "title": "Usa el historial y restaura una versión anterior",
  "summary": "Busca versiones guardadas en el visor de archivos, previsualiza una anterior y conviértela en actual sin descartar la que era la última.",
  "category": "files",
  "articleSlug": "version-history",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Controles de versión y metadatos de restauración verificados en la web real con una API local aislada el 2026-10-10: restaurar v1 cuando v2 era la última creó v3. Las versiones usaban datos de archivo idénticos: no se probó recuperar contenido distinto. Las capturas muestran controles de Versiones e historial resultante. Semántica de restauración, conservación y permisos comprobados en código actual; no se probó el flujo de producción.",
  "related": [
    "hc-restore-deleted",
    "hc-upload-files"
  ],
  "keywords": [
    "versiones",
    "historial de versiones",
    "restaurar",
    "revertir",
    "versión anterior",
    "subir nueva versión"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e48ae679d5ab9cc3a1cab722e8e20e841b19ba6708e575bec5d00c3e97344c5"
}
---
En **Archivos**, haz clic derecho en el archivo y elige **Historial de versiones**. En el visor, abre el inspector si hace falta, pulsa **Versiones** y después **Restaurar** junto a la versión anterior que quieras hacer actual.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev) y elige el espacio de trabajo del archivo.
- Debe estar disponible en Archivos. Si está eliminado, [restaura primero el archivo o su carpeta superior](/files/restore-deleted).
- Ver el historial depende del acceso al archivo; restaurar exige además permiso para subir o modificar archivos.
- No se pueden restaurar versiones de archivos bloqueados. Consulta al propietario el bloqueo y tu acceso antes de cambiarlo.
- Solo están disponibles las versiones conservadas. Si falta la necesaria, revisa los plazos indicados abajo.

## Pasos: restaura una versión del historial

1. Abre **Archivos** y busca el archivo del que quieres recuperar una versión.
2. Haz clic derecho y pulsa **Historial de versiones** para abrir el visor completo.
3. Busca el inspector junto a la vista previa. Si está cerrado, usa **Inspector (i)**, con etiqueta accesible **Mostrar u ocultar inspector**. En pantallas pequeñas se abre como panel desplegable en vez de lateral.
4. Pulsa **Versiones** junto a **Detalles**. La pestaña incluye el número de versiones disponibles.
5. Compara números, fechas, horas y tamaños. La actual lleva **Última versión**; también aparece quien la subió si está disponible.
6. Pulsa una fila anterior para previsualizarla si el formato lo permite. Solo cambia la vista previa; no la hace actual.
7. Cuando estés listo, pulsa **Restaurar** en esa fila. Restaura directamente, sin otra confirmación.
8. Espera **Restaurado** y revisa la lista actualizada. El contenido restaurado aparece como nueva **Última versión**, con otro número de versión.
9. Cierra y reabre el archivo o descarga la copia actual para confirmar que el contenido sea el previsto.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp">
    <img src="/screenshots/file-versions-2026-10-10.webp" alt="Visor de archivo con v3 como Última versión sobre v2 y v1: marca 1 en Versiones y marca 2 en Restaurar de v1." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Elige Versiones en el inspector. <strong>2.</strong> Pulsa Restaurar junto a la versión anterior. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Añade una versión nueva de forma deliberada

Para añadir una versión a un archivo conservando el historial disponible, haz clic derecho en Archivos y pulsa **Subir nueva versión**. Elige el reemplazo en el selector del dispositivo y sigue su progreso en el panel de subidas. Espera a que se complete antes de volver al historial.

Esta acción apunta al archivo existente. Úsala para actualizarlo y comprueba su nombre antes de elegir un reemplazo. Consulta [subir archivos y carpetas](/uploading/files-and-folders) para elegir el destino y resolver problemas de subida.

## Resultado esperado

Restaurar crea una versión actual nueva con los datos guardados de la anterior elegida. En el ejemplo, restaurar v1 cuando v2 era actual creó v3. Las versiones existentes, incluida v2, permanecen mientras lo permitan la conservación y el límite de versiones.

El archivo conserva su ubicación en el espacio de trabajo; restaurar una versión no crea otro archivo con nombre distinto en otra carpeta.

<figure class="help-screenshot">
  <a href="/screenshots/version-restored-2026-10-10.webp">
    <img src="/screenshots/version-restored-2026-10-10.webp" alt="Historial tras restaurar v1: v3 como Última versión sobre v2 y v1 conservadas; marca 1 en la nueva última versión." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Restaurar v1 crea una nueva última versión, v3; las filas anteriores permanecen. <a href="/screenshots/version-restored-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Limitaciones

- En Free, las versiones anteriores se conservan 7 días; los planes de pago no tienen límite de antigüedad. Ambos tienen además el máximo del espacio de trabajo: por defecto las 10 versiones más recientes, modificable por un administrador. Se conserva la última versión. Consulta la [política de uso razonable y conservación](https://dosya.dev/fair-use/).
- Las versiones ocupan cuota de almacenamiento. Un reemplazo puede fallar por falta de espacio o reglas de subida.
- La vista previa depende del formato de archivo: tener historial no garantiza previsualizar todas las versiones anteriores en el navegador.
- No se puede restaurar una versión cuyos datos guardados ya no estén disponibles.

## Solución de problemas

**Solo veo Detalles.** Abre el inspector y pulsa **Versiones**. **Historial de versiones** del menú contextual abre el visor, pero no selecciona automáticamente Versiones.

**Solo hay una versión o falta una anterior.** Confirma el archivo y que acabara el reemplazo. Un archivo subido aparte no es necesariamente parte de este historial. También pueden haberse quitado versiones por conservación o límite del espacio de trabajo.

**La restauración falló.** Comprueba la disponibilidad, el permiso de modificación del rol y la ausencia de bloqueo. Recarga el visor antes de reintentar. Si una versión listada falla repetidamente, usa [soporte privado](https://app.dosya.dev/support) e indica el número de versión, la hora aproximada y el error; no publiques archivos privados.

## Preguntas frecuentes

### ¿Elegir una versión anterior cambia el archivo para todos?

Pulsar la fila cambia tu vista previa. **Restaurar** cambia el archivo del espacio de trabajo al crear una nueva última versión.

### ¿Puedo volver a la versión actual anterior a restaurar?

Sí, mientras siga en el historial. Busca su fila y pulsa **Restaurar** de nuevo. Cada restauración crea otra versión; siguen aplicándose la conservación y el máximo del espacio de trabajo.

### ¿Y si lo que se eliminó fue el archivo?

Usa [Eliminado](/files/restore-deleted) para recuperar primero el elemento. El historial restaura una versión guardada anterior de un archivo disponible.

## Guías relacionadas

- [Restaura archivos y carpetas eliminados](/files/restore-deleted)
- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Consulta el tutorial de historial de versiones](https://dosya.dev/tutorials/use-version-history/)
