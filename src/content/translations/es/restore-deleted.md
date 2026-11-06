---
{
  "articleId": "hc-restore-deleted",
  "locale": "es",
  "revision": 1,
  "title": "Restaura archivos y carpetas eliminados",
  "summary": "Encuentra un elemento eliminado, restáuralo al espacio de trabajo y conoce la recuperación de carpetas y sus límites de conservación.",
  "category": "files",
  "articleSlug": "restore-deleted",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Recuperación de archivos verificada en la aplicación web real con una API local aislada el 2026-10-10. Las capturas muestran el menú de eliminados y el archivo restaurado. Carpetas y conservación contrastadas con el comportamiento actual. No se probó el proceso en producción.",
  "related": [
    "hc-version-history",
    "hc-upload-files"
  ],
  "keywords": [
    "restaurar",
    "eliminados",
    "papelera",
    "recuperar",
    "carpeta",
    "conservación"
  ],
  "sourceRevision": 1,
  "sourceHash": "c71323d5dd5e2ce960e38228fd2829066e9a296027e0037d26aa1e88030389a2"
}
---
Abre **Archivos**, elige **Eliminado** en la barra lateral de archivos y usa **Restaurar** en el menú de tres puntos del elemento. Si el archivo estaba dentro de una carpeta eliminada, restaura primero la carpeta.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev) y elige el espacio de trabajo donde se eliminó el elemento.
- Tu rol debe permitir restaurarlo. Se usan los mismos permisos para borrar archivos propios o ajenos. **Eliminado** puede no aparecer si tu rol no tiene ninguno.
- El elemento debe seguir entre los eliminados. Este proceso no recupera archivos ya eliminados definitivamente.
- Restaura cuanto antes. La conservación en papelera depende del plan del propietario del espacio de trabajo: 7 días en Free y 30 en planes de pago.

## Pasos: restaura un archivo

1. Abre **Archivos** desde la navegación de la aplicación.
2. Elige **Eliminado** en la barra lateral de archivos. Si está contraída, usa **Expandir** para ver las etiquetas. También puedes ir a [Archivos → Eliminado](https://app.dosya.dev/files?filter=deleted).
3. Busca el nombre. Si se eliminó con una carpeta, búscala primero. Puedes abrir una carpeta eliminada para ver los elementos eliminados que quedan dentro.
4. Abre los tres puntos del archivo y elige **Restaurar**. También puedes hacer clic derecho y elegir **Restaurar** si el dispositivo admite menú contextual. Hacer clic en un archivo eliminado solo lo selecciona, no lo restaura.
5. Espera a **Restaurado**. El archivo sale de los eliminados al actualizarse la lista.
6. Vuelve a **Todos**, abre la carpeta original y comprueba que el archivo esté disponible. Ábrelo o descárgalo para confirmar que es el que querías recuperar.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-restore-2026-10-10.webp">
    <img src="/screenshots/deleted-restore-2026-10-10.webp" alt="Vista de eliminados con el menú de un archivo abierto. La marca 1 señala los eliminados en la barra lateral y la 2, Restaurar sobre Eliminar permanentemente." width="1440" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Abre los eliminados en la barra lateral de archivos. <strong>2.</strong> Elige Restaurar en el menú del elemento. <a href="/screenshots/deleted-restore-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/restored-file-2026-10-10.webp">
    <img src="/screenshots/restored-file-2026-10-10.webp" alt="Archivos tras recuperar: la marca 1 destaca restore-example.txt junto a los demás archivos disponibles." width="1140" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> El archivo restaurado vuelve a estar disponible en Archivos. <a href="/screenshots/restored-file-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Restaura una carpeta o varios elementos

Busca la carpeta que se eliminó entera y elige **Restaurar** en sus tres puntos. Vuelven la carpeta y los archivos y subcarpetas restantes eliminados con ella. Una carpeta anidada eliminada con ese padre no tiene una acción **Restaurar** propia. Restaura el padre.

Si el padre original ya no está disponible, la carpeta vuelve al nivel superior del espacio de trabajo. **Restaurado** avisa de ello. Si una carpeta activa ya usa el nombre original en el destino, dosya elige otro disponible, por ejemplo con un sufijo numerado. Consulta el nombre restaurado en el mensaje.

Para restaurar varios elementos, marca sus casillas, revisa el recuento y usa **Restaurar** en la barra de selección. Lee el resultado: un lote puede restaurar algunos y fallar con otros. Restaura la carpeta padre antes de reintentar un archivo cuyo padre sigue eliminado.

## Resultado esperado

Un archivo restaurado vuelve a su carpeta original con el mismo nombre. Una carpeta vuelve con los elementos restantes ligados a su borrado, con el destino y el nombre descritos. Los archivos eliminados por separado antes de borrar la carpeta siguen entre los eliminados hasta que los restaures aparte.

## Limitaciones

- **Eliminar permanentemente** es irreversible. Los archivos eliminados definitivamente no se recuperan desde los eliminados.
- Los archivos eliminados siguen usando almacenamiento hasta su eliminación definitiva. Restaurar no suma otra copia al total.
- Una carpeta eliminada puede seguir visible cuando algunos de sus archivos ya han agotado la conservación. Restaurarla no recupera archivos eliminados definitivamente.

## Solución de problemas

**La aplicación pide restaurar primero la carpeta.** La carpeta que contiene el archivo sigue eliminada. Restaura el padre y comprueba si el archivo volvió con él. Si el archivo se había eliminado por separado, restáuralo después.

**Falta Restaurar en el menú de una subcarpeta.** Vuelve a la carpeta eliminada entera. Las carpetas eliminadas con su padre se restauran desde él. Si tampoco aparece Restaurar allí, pide al propietario del espacio de trabajo que revise tus permisos.

**El archivo no aparece entre los eliminados.** Comprueba el espacio de trabajo, quita la búsqueda y mira dentro de la carpeta padre eliminada. La conservación o la eliminación definitiva pueden haberlo borrado ya. No uses **Eliminar permanentemente** mientras intentas recuperar algo.

Si persiste **Error al restaurar.**, contacta con [soporte privado](https://app.dosya.dev/support) e indica el espacio de trabajo, la hora aproximada de borrado y el error exacto. No incluyas archivos privados ni datos de cuenta en preguntas públicas.

## Preguntas frecuentes

### ¿Puedo restaurar un archivo tras su plazo de conservación en papelera?

Solo mientras el archivo siga disponible. La eliminación automática se aplica tras el plazo del plan. No cuentes con recuperarlo después. Consulta los plazos publicados en la [política de uso razonable y conservación](https://dosya.dev/fair-use/).

### ¿Restaurar una carpeta recupera todo lo que contuvo?

Recupera lo que queda de los elementos eliminados con esa carpeta. Los eliminados antes de borrar la carpeta y los eliminados definitivamente no vuelven por sí solos.

### ¿Cómo recupero una copia anterior de un archivo que sigue en Archivos?

Usa el [historial de versiones](/files/version-history). Desde los eliminados recuperas un elemento borrado. El historial elige una versión guardada anterior de un archivo activo.

## Guías relacionadas

- [Usa el historial y restaura una versión anterior](/files/version-history)
- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Ve el tutorial existente de recuperación de archivos](https://dosya.dev/tutorials/restore-a-deleted-file/)
