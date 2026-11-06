---
{
  "articleId": "hc-permanent-delete",
  "locale": "es",
  "revision": 1,
  "title": "Elimina archivos definitivamente y libera almacenamiento",
  "summary": "Revisa los eliminados, borra definitivamente solo los archivos o carpetas previstos y conoce cuándo sus bytes dejan de contar en el almacenamiento del espacio de trabajo.",
  "category": "files",
  "articleSlug": "permanently-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados la vista inglesa de eliminados, las fuentes web/API actuales y pruebas específicas el 2026-10-12. Las capturas usan un espacio de trabajo local aislado de propietario, datos controlados de la API actual y elementos ficticios. Revisados: aviso de almacenamiento de la papelera, acciones individuales y en lote, confirmación irreversible, permisos propios/ajenos, borrado de versión actual e historial, devolución de cuota y pasadas limitadas de carpetas. No se eliminó definitivamente nada en producción ni se ejecutó de principio a fin el borrado de una carpeta activa muy grande.",
  "related": [
    "hc-restore-deleted",
    "hc-storage-usage",
    "hc-review-duplicates",
    "hc-version-history"
  ],
  "keywords": [
    "eliminar archivo definitivamente",
    "vaciar papelera",
    "vista de eliminados",
    "liberar almacenamiento",
    "eliminar archivo sin recuperación",
    "eliminar carpeta sin recuperación",
    "no se puede deshacer",
    "cuota de almacenamiento"
  ],
  "sourceRevision": 1,
  "sourceHash": "2fa93f27d9e552da3e05490f84733fedec9544dcf6fca9abfe76dd75ced77b08"
}
---
La primera acción **Eliminar** lleva el archivo o la carpeta a **Eliminado**, donde aún puede restaurarse y sigue usando almacenamiento del espacio de trabajo. **Eliminar permanentemente** borra el elemento seleccionado de la papelera, sus versiones guardadas y datos de vista previa asociados. No se puede deshacer.

## Antes de empezar

- Aprende con elementos prescindibles.
- Confirma el espacio de trabajo activo. Cada uno tiene su vista de eliminados y su total de almacenamiento.
- Restaura lo que puedas necesitar antes de empezar. El historial de versiones no recupera un archivo tras su eliminación definitiva.
- Comprueba los permisos del rol. **Eliminar archivos propios** cubre tus subidas y las carpetas que creaste. **Eliminar cualquier archivo** cubre elementos ajenos.
- Revisa bien el nombre y número de archivos de una carpeta. Se eliminan la raíz de papelera seleccionada y todo lo que quede dentro.
- Plantéate descargar una copia independiente si hay requisitos legales, de conservación o entrega.

## Pasos: revisa los eliminados antes de borrar

1. Abre **Archivos** en el espacio de trabajo correcto.
2. Elige **Eliminado** en la barra lateral de Archivos.
3. Lee el aviso: la papelera sigue usando almacenamiento.
4. Compara nombre, tamaño, fecha de creación, fecha de borrado y origen.
5. Si dudas, usa **Restaurar** en el menú en vez de eliminar definitivamente.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados de dosya con una carpeta ficticia de campaña retirada y dos archivos bajo el aviso de que la papelera usa almacenamiento." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La vista de eliminados muestra los elementos recuperables y explica la regla de almacenamiento antes de actuar irreversiblemente. Los nombres y datos son ficticios y locales. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: elimina definitivamente un archivo o carpeta

1. Abre los tres puntos del elemento o haz clic derecho en su fila.
2. Elige **Eliminar permanentemente**.
3. Lee la confirmación. En carpetas, indica también el número de archivos si se conoce.
4. Confirma que el nombre sea el del elemento previsto.
5. Elige **Eliminar permanentemente**.
6. Espera a que se confirme el éxito y se actualice la lista. No repitas la solicitud mientras siga en curso la primera eliminación.

<figure class="help-screenshot">
  <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp"><img src="/screenshots/permanent-delete-confirmation-2026-10-12.webp" alt="Confirmación de eliminación definitiva del archivo ficticio Old campaign archive.zip. Avisa de que no se puede deshacer." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La confirmación destructiva repite el nombre exacto y avisa de que no se puede deshacer. <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: elimina definitivamente varios elementos

1. En **Eliminado**, marca los archivos y carpetas necesarios.
2. Revisa el recuento de la barra de selección.
3. Elige **Eliminar permanentemente**.
4. Lee los recuentos de archivos y carpetas. Se incluye todo el contenido de las carpetas elegidas.
5. Confirma y mantén abierta la página mientras trabaja.
6. Lee el resultado. Si hay errores, cancelación o elementos que siguen vaciándose, considera eliminados definitivamente solo los indicados como completados.

## Resultado esperado

Un archivo eliminado definitivamente o una carpeta cuyo borrado se ha completado desaparecen de **Eliminado**. Sus bytes actuales y versiones ya no cuentan en el almacenamiento medido del espacio de trabajo. Actualiza el resumen si otra pantalla abierta conserva el total en caché.

Las carpetas muy grandes pueden vaciarse en varias pasadas limitadas. dosya muestra el progreso y conserva en los eliminados las que no han acabado, para continuar con seguridad.

## Límites y permisos de la eliminación definitiva

- No se puede deshacer. Soporte no puede prometer recuperación tras una eliminación definitiva correcta.
- Eliminar normalmente no libera cuota: mueve el elemento a los eliminados. Se descuenta el almacenamiento al borrar definitivamente filas y versiones.
- Los bloqueos de archivo o carpeta, reglas de ocultos, roles limitados a carpetas o permisos por propiedad pueden impedirlo.
- Solo una raíz de carpeta de papelera se elimina definitivamente de forma directa. Sus descendientes se gestionan desde ella.
- Antes de actuar irreversiblemente, se revisan los archivos y carpetas incluidos. Un descendiente bloqueado o un elemento que el miembro no pueda borrar puede detener la operación.
- Las carpetas grandes se procesan en pasadas. Cancelar detiene las futuras, sin restaurar lo ya borrado por las completadas.
- Un lote puede completarse solo en parte. Lee el mensaje y la lista actualizada para saber qué queda.

## Solución de problemas

**Falta Eliminado en la barra lateral.** Quizá tu rol no tenga **Eliminar archivos propios** ni **Eliminar cualquier archivo**. Pide al propietario del espacio de trabajo que lo revise.

**Falta Eliminar permanentemente en un elemento.** Con solo **Eliminar archivos propios**, debe ser una subida tuya o una carpeta que creaste. Los bloqueos y las reglas de raíz de papelera también pueden limitarlo.

**La carpeta sigue vaciándose.** Déjala en los eliminados y continúa después. Las carpetas muy grandes se procesan con límites para que una solicitud no sea indefinida.

**Se detuvo tras borrar algunos archivos.** Lee el recuento y el error. Lo completado ya es definitivo. Resuelve el bloqueo, permiso o problema de servicio antes de reintentar el resto de la carpeta.

**El almacenamiento parece igual.** Confirma que el elemento ya no esté entre los eliminados y actualiza el selector de espacios de trabajo o la página de almacenamiento. El borrado recuperable sigue usando almacenamiento. Una carpeta incompleta aún contiene bytes sin eliminar.

**Eliminé definitivamente el elemento equivocado.** Detén lo que quede de la operación en lote o carpeta si sigue en curso. Conserva otras copias y contacta con soporte con el espacio de trabajo, nombre y hora aproximada. No esperes recuperarlo tras un borrado definitivo correcto.

## Preguntas frecuentes

### ¿Eliminar libera almacenamiento al instante?

No. Eliminar lleva el elemento a los eliminados y sigue contando sus bytes. Una operación **Eliminar permanentemente** correcta descuenta los que borra definitivamente.

### ¿Se puede deshacer la eliminación definitiva?

No. Si tienes dudas, restaura el elemento antes de confirmar.

### ¿Qué pasa con las versiones anteriores?

La eliminación definitiva borra las versiones guardadas junto al archivo actual. El historial solo está disponible mientras el archivo exista.

## Guías relacionadas

- [Restaura un archivo o carpeta eliminados](/files/restore-deleted)
- [Entiende el almacenamiento y los rechazos por cuota](/uploading/storage-usage)
- [Revisa duplicados exactos antes de borrar copias](/files/review-duplicates)
- [Restaura una versión anterior](/files/version-history)
