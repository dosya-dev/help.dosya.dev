---
{
  "articleId": "hc-storage-usage",
  "locale": "es",
  "revision": 1,
  "title": "Comprende el uso de almacenamiento y los rechazos de cuota",
  "summary": "Revisa el almacenamiento total del espacio de trabajo activo, cuenta versiones y papelera y elige cómo liberar espacio o ampliar capacidad con seguridad.",
  "category": "uploading",
  "articleSlug": "storage-usage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026 con apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/plans.ts y sus pruebas de cuota y conservación. Las capturas usan datos ficticios aislados de 5 GB; no se accedió a facturación de producción.",
  "related": [
    "hc-free-plan",
    "hc-large-upload",
    "hc-upload-files",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "almacenamiento lleno",
    "uso de almacenamiento",
    "cuota superada",
    "almacenamiento de papelera",
    "almacenamiento de versiones",
    "límite del espacio de trabajo",
    "límite de almacenamiento por miembro",
    "espacio libre"
  ],
  "sourceRevision": 2,
  "sourceHash": "a5b149847355f531a3c404ec83c92ba1f80b5bd1c23514cba5fa01dcf7bb2523"
}
---
El indicador describe el almacenamiento del espacio de trabajo activo. La capacidad del propietario es una cuota común a todos sus espacios de trabajo. El servidor acepta bytes nuevos solo si hay margen en la cuenta y en el espacio de trabajo activo. El límite **Almacenamiento por miembro** puede reducirlo aún más.

Cada versión de archivo conservada cuenta por todo su tamaño almacenado. Los elementos de **Eliminado** también consumen cuota para poder restaurarlos. La papelera se conserva automáticamente **7 días** para un propietario cuyo plan efectivo sea Free y **30 días** para uno de pago. Usar **Eliminar permanentemente** antes acorta la recuperación.

## Antes de empezar

- Confirma el nombre del espacio de trabajo activo. Cambiar de espacio de trabajo cambia las cifras de la barra lateral y el panel.
- Guarda una copia de lo que puedas necesitar. La eliminación definitiva y el borrado al vencer el plazo de conservación no se pueden deshacer desde el proceso de restauración.
- Anota el error exacto de subida antes de quitar su fila.
- Revisa **Facturación** para ver plan, complementos y concesiones actuales. El valor de respaldo del código para Free es **5 GB**, pero el catálogo vigente y los derechos de cada cuenta determinan la cantidad mostrada.
- Pregunta al propietario o administrador por **Límites máximos** si no puedes ver los ajustes del espacio de trabajo.

## Pasos: revisa el espacio de trabajo activo

1. Lee **Almacenamiento** abajo en la barra lateral. Muestra uso y capacidad total efectiva del espacio de trabajo activo.
2. Abre **Panel** y busca **Almacenamiento usado** y **Desglose de almacenamiento**.
3. Anota cualquier cantidad explícita **en la papelera**. Los elementos eliminados se pueden restaurar porque siguen ocupando almacenamiento.
4. Compara las barras por categoría con el total. Agrupan bytes actuales y de papelera por tipo. Las versiones históricas conservadas pueden elevar el total sobre lo que estimas con los nombres actuales.
5. Si el espacio pertenece a un equipo, revisa **Uso del equipo** y la política de almacenamiento por miembro. Tus archivos visibles pueden no ser el único uso de la cuota.

<figure class="help-screenshot">
  <a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Panel del espacio de trabajo ficticio Storage review de dosya: 5 GB de almacenamiento usados, 1 GB en la papelera y barras por categoría." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Este ejemplo controlado está lleno con 5 GB e identifica 1 GB en la papelera. Su versión anterior conservada del archivo comprimido explica el uso adicional a los dos archivos actuales. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: identifica qué límite rechazó la subida

1. Lee el error completo de la fila en **Subidas → Cola de subida**.
2. Si dice que agotaste la capacidad del plan **en todos tus espacios de trabajo**, revisa todos los que posees. Uno activo casi vacío puede quedar bloqueado por uso de la cuenta en otros.
3. Si nombra **este espacio de trabajo** y un límite de almacenamiento, pide al propietario o administrador que revise **Ajustes → Límites máximos → Límite total de almacenamiento del espacio de trabajo**.
4. Si cita un límite por miembro, revisa **Almacenamiento por miembro** y qué miembro subió los datos conservados.
5. Si cita tamaño máximo o tipo bloqueado, liberar almacenamiento no resuelve esa otra política. Sigue la regla indicada.
6. Tras corregir el límite aplicable, reintenta la fila una vez mientras aún tengas el archivo original.

<figure class="help-screenshot">
  <a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Cola de subida de dosya con rechazo exacto de almacenamiento de toda la cuenta para el ZIP ficticio new-export en una cuenta llena de 5 GB." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>El error cita el límite de toda la cuenta: <strong>5 GB of 5 GB across all your workspaces</strong>. Lee el mensaje actual: el plan sugerido y los valores pueden cambiar. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: libera almacenamiento con seguridad

1. **Revisa primero los archivos actuales.** Descarga o conserva por otro medio lo que exija tu política de conservación.
2. **Revisa el historial de versiones.** Abre el menú del archivo y elige **Historial de versiones**. Por defecto se guardan hasta **10 versiones por archivo**, salvo que el ajuste indique otro máximo positivo o modo ilimitado. Las versiones Free con más de **7 días** también pueden depurarse. La más reciente siempre se conserva.
3. **Revisa Eliminado.** Abre **Archivos → Eliminado**. Eliminar de forma normal los movió a la papelera sin liberar sus bytes.
4. **Restaura lo eliminado por error antes de purgar.** Restaurar no necesita cuota adicional: los bytes de papelera nunca dejaron de contar.
5. **Elimina definitivamente solo elementos verificados.** Usa **Eliminar permanentemente** en los seleccionados de la papelera si quieres quitarlos ahora. La purga elimina versiones almacenadas y libera sus bytes medidos. No se puede deshacer desde dosya.
6. Actualiza las cifras de almacenamiento cuando acabe la limpieza. Si la política exige conservar datos, añade capacidad o pide al propietario que amplíe una asignación más restrictiva del espacio de trabajo en vez de borrarlos.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Historial de versiones de dosya con versiones conservadas de un archivo de muestra, sus números, tamaños y acciones." width="400" height="560" loading="lazy" decoding="async" /></a>
  <figcaption>Revisa las versiones conservadas antes de limpiar. El archivo más reciente y cada versión anterior aún dentro de la política consumen almacenamiento. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Puedes conciliar archivos actuales, versiones conservadas y papelera del espacio de trabajo activo con el almacenamiento total e identificar si la subida se bloqueó por capacidad de cuenta, límite del espacio de trabajo, límite por miembro u otra política de archivos.

Tras una purga definitiva o un cambio de capacidad correcto, aumenta el margen disponible y puede empezar una subida permitida. Una descarga normal puede seguir disponible con subidas bloqueadas: leer un archivo existente no añade bytes almacenados.

## Límites y cálculo del uso

- La capacidad del plan del propietario se comparte entre sus espacios de trabajo. Un límite explícito restringe más ese espacio de trabajo: no crea almacenamiento ni reserva bytes de los demás.
- Cada versión conservada cuenta. Subir una nueva suma todo su tamaño, no solo la diferencia con la anterior.
- Archivos y carpetas en la papelera cuentan hasta su purga definitiva. Así restaurarlos no requiere capacidad que podría haberse reutilizado.
- La conservación programada elimina versiones Free con más de 7 días y siempre guarda la más reciente. La papelera puede purgarse tras 7 días en Free o 30 días en planes de pago. La tarea diaria no promete un minuto exacto.
- Las estimaciones y filas de cuota pueden guardarse en caché hasta **60 segundos**. Actualiza tras la purga, sin duplicar acciones de limpieza durante ese intervalo.
- Las vistas previas en caché y fragmentos de transferencia son detalles internos. Usa la cifra del producto y el rechazo exacto, sin estimar solo por nombres locales.
- La capacidad de almacenamiento es distinta de las cuotas diarias de transferencia o solicitudes. Los límites de protocolos y enlaces para compartir de Free pueden pausar transferencias sin indicar almacenamiento lleno.

## Solución de problemas

**El total del panel supera mis archivos actuales.** Revisa versiones conservadas, Eliminado, otros miembros y categorías. Versiones históricas y papelera pueden explicar bytes que no aparecen en la lista principal de archivos actuales.

**Borré archivos y el almacenamiento no bajó.** **Eliminar** los mueve a Eliminado y siguen contando. Usa **Eliminar permanentemente** solo tras verificarlos y espera hasta el plazo de caché de cuota antes de dar el contador por desactualizado.

**El espacio de trabajo activo parece vacío, pero el error cita todos los espacios.** El plan del propietario se comparte entre sus espacios de trabajo. Recorre esos espacios de trabajo y revisa almacenamiento, versiones y papelera.

**Puedo descargar, pero no subir.** Una descarga lee un objeto existente. Una subida necesita capacidad nueva y pasa las políticas del espacio de trabajo. Lee el rechazo para saber qué condición la limita.

**El archivo es menor que el espacio libre mostrado, pero se rechaza.** Revisa el margen disponible de la cuenta, límite total del espacio de trabajo, almacenamiento por miembro, tamaño máximo y tipos de archivo. Prevalece el menor margen aplicable.

**La eliminación definitiva acabó, pero el valor parece incorrecto.** Actualiza una vez tras completarse y confirma el espacio de trabajo activo. Anota hora, espacio, elementos borrados y cifras actuales. Después [contacta con soporte](/troubleshooting/contact-support) sin enviar contenido privado de archivos.

**El rechazo dice que el espacio de trabajo tiene un límite.** Su forma exacta es `This workspace has a N GB storage limit and this doesn't fit.` Un propietario o rol con **Cambiar límite total de almacenamiento** puede aumentarlo solo dentro de la capacidad no asignada del propietario.

**El mensaje cita todos tus espacios de trabajo.** Se refiere a la cuota de la cuenta del propietario. Borrar datos del espacio de trabajo activo ayuda, pero los bytes de otro espacio de trabajo propio, sus versiones y Eliminado consumen la misma cuota.

## Preguntas frecuentes

### ¿Las versiones antiguas ocupan almacenamiento?

Sí. Cada versión conservada cuenta por todo su tamaño hasta que la depuración de versiones o la purga definitiva del archivo la elimine.

### ¿Los archivos eliminados ocupan almacenamiento?

Sí, mientras estén en Eliminado. Sus bytes se liberan al purgarlos definitivamente mediante una acción autorizada o el proceso de conservación aplicable.

### ¿Por qué puedo descargar archivos, pero no subir más?

Descargar lee datos almacenados. Subir añade bytes y se rechaza si supera la política de cuenta, espacio de trabajo, miembro o archivo.

### ¿Restaurar un archivo eliminado necesita espacio libre?

Restaurar no requiere reserva de almacenamiento adicional: el archivo de la papelera siguió contando mientras estaba eliminado.

### ¿Cuándo dejan de contar los datos eliminados?

En cuanto una purga definitiva autorizada actualiza el uso medido o la tarea de conservación purga un elemento apto. Mover un archivo a Eliminado no reduce por sí solo el total.

## Guías relacionadas

- [Comprende las cuotas del plan Free](/account/free-plan-allowances)
- [Sube archivos grandes con almacenamiento disponible](/uploading/large-files)
- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Usa el historial de versiones](/files/version-history)
- [Restaura un archivo o carpeta eliminado](/files/restore-deleted)
