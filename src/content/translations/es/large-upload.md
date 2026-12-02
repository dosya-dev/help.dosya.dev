---
{
  "articleId": "hc-large-upload",
  "locale": "es",
  "revision": 3,
  "title": "Sube archivos grandes dentro del espacio disponible",
  "summary": "Comprueba el almacenamiento y los límites del espacio de trabajo, mantén activa la transferencia y verifica el archivo completado antes de borrar el original.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Código revisado el 2026-10-14 con apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts y sus pruebas específicas. Las capturas controladas usan datos locales ficticios; no se transfirió ningún archivo en producción. Comprobación puntual del código el 2026-10-23: apps/api/src/lib/upload/body-pipeline.ts define MULTIPART_THRESHOLD como 50 × 1024 × 1024 y PART_SIZE como 10 × 1024 × 1024 bytes. Se corrigieron las unidades a 50 MiB y 10 MiB; el navegador mantiene cuatro partes simultáneas por archivo. No se hizo ninguna transferencia en producción. Comprobación del código el 2026-11-22: apps/api/src/lib/upload/part-size.ts usa partes de 10 MiB hasta 10.000 partes y después las amplía en MiB enteros hasta un máximo de 32 MiB, así que un archivo puede ocupar como máximo 10.000 × 32 MiB = 312,5 GiB; apps/api/src/pages/api/upload/init.ts rechaza un archivo mayor con HTTP 413. El máximo de 10.000 partes es el límite multiparte documentado del sistema de almacenamiento.",
  "related": [
    "hc-upload-files",
    "hc-upload-states",
    "hc-failed-upload",
    "hc-free-plan"
  ],
  "keywords": [
    "subida de archivos grandes",
    "tamaño máximo de archivo",
    "almacenamiento restante",
    "límite de subida del espacio de trabajo",
    "subida multiparte",
    "subida reanudable",
    "cuota de almacenamiento"
  ],
  "sourceRevision": 5,
  "sourceHash": "06716753243d837e30f5982f697f95ee087eb34ffdfa873a9dedbe54800d34d9"
}
---
Ningún plan de dosya tiene un máximo propio por archivo: las cuentas Free y las de pago pueden subir archivos del mismo tamaño. En la aplicación web, un solo archivo puede ocupar hasta **312,5 GiB** (unos 335 GB). WebDAV es distinto: una subida por WebDAV se detiene en unos 100 MB, como explica la [guía de transferencias WebDAV](/integrations/webdav-transfer-files). Por debajo de eso, el límite efectivo es la menor de las reglas aplicables: el almacenamiento restante de la cuenta del propietario, la asignación restante del espacio de trabajo, **Tamaño máximo de archivo al subir**, **Almacenamiento por miembro** o un límite de la credencial. Las reglas del tipo de archivo o del rol pueden rechazar un archivo aunque su tamaño encaje.

En la aplicación web, un archivo de más de **50 MiB** usa una sesión multiparte reanudable. Se divide en partes de **10 MiB** y el navegador puede enviar hasta **cuatro partes de ese archivo a la vez**. Los archivos menores usan una sola solicitud y, si recargas, vuelven a empezar desde cero. Conserva el original disponible y sin cambios hasta completar la verificación.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev), selecciona el espacio de trabajo de destino y confirma que tu rol permite subir allí.
- Consulta el indicador de almacenamiento al pie de la barra lateral. Corresponde al espacio activo; al cambiar de espacio cambia la capacidad que ves.
- Pregunta a un propietario o administrador si **Ajustes → Límites máximos** establece un tamaño máximo de archivo, un límite por miembro, un límite total del espacio de trabajo o restricciones de tipos de archivo.
- Deja margen sobre el tamaño mostrado del archivo de origen. La indicación de límites se guarda en caché hasta **60 segundos** y otra pestaña o miembro puede consumir espacio antes de que el servidor mida esta subida.
- Mantén la pestaña activa, el dispositivo despierto y el archivo de origen en su sitio hasta que el resultado indique **Hecho**.

## Pasos: comprobar la capacidad y los límites del espacio de trabajo

1. **Selecciona el espacio de trabajo correcto.** Lee su nombre en la parte superior de la barra lateral.
2. **Comprueba el almacenamiento disponible.** Consulta el indicador al pie de la barra lateral. Compara la cantidad disponible con el tamaño del archivo de origen que muestra tu sistema operativo.
3. **Comprueba las reglas del espacio de trabajo.** Si tu rol permite el cambio correspondiente, abre **Ajustes → Límites máximos**. Revisa **Tamaño máximo de archivo al subir**, **Almacenamiento por miembro**, **Límite total de almacenamiento del espacio de trabajo**, **Máximo de subidas simultáneas**, **Tipos de archivo permitidos** y **Tipos de archivo bloqueados**. Si no, pide a un administrador que consulte esos valores.
4. **Aplica el límite más bajo.** El almacenamiento restante del plan no anula un límite inferior de tamaño de archivo o por miembro. Un archivo puede caber en el plan y aun así ser rechazado por la política del espacio de trabajo.
5. **Usa una muestra segura para las pruebas.** Elige un archivo sin datos confidenciales, lo bastante grande para probar el proceso y lo bastante pequeño para dejar margen de almacenamiento.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Límites del espacio de trabajo de dosya: tamaño máximo de archivo, almacenamiento por miembro y total, subidas simultáneas y reglas de tipos." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Un espacio de trabajo puede imponer límites menores que la capacidad disponible del plan. Revisa todos los campos aplicables antes de dar por hecho que el indicador de almacenamiento es la única restricción. Los valores son datos locales ficticios. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: subir y seguir el archivo grande

1. Abre **Subidas** y elige **Opciones de subida → Carpeta**. Confirma el destino antes de añadir el archivo.
2. Selecciona **Elegir archivos**, elige el original y confirma la selección. La página exige los permisos **Acceder a Subidas** y **Subir archivos** del rol. Si un aviso de permisos sustituye la zona de subida, quien gestione los roles debe conceder el permiso que falta.
3. Busca el archivo en **Cola de subidas** o en la lista de subidas de la esquina inferior derecha. Una transferencia activa muestra el porcentaje y los bytes transferidos. Un elemento **En cola** espera un turno; no ha fallado solo porque otro archivo se transfiera primero.
4. Mantén la pestaña abierta y el dispositivo despierto. Puedes ir a otra página de la aplicación web de dosya mientras continúa la lista global de subidas, pero cerrar o recargar la pestaña puede interrumpir el acceso del navegador al archivo de origen.
5. Si la conexión es inestable, reduce **Opciones de subida → Subidas simultáneas**. El navegador ofrece **1–5** y usa el menor valor entre tu elección y **Máximo de subidas simultáneas** del espacio de trabajo. Si otra pestaña ocupa todos los turnos del servidor, dosya espera tres segundos y reintenta la fila afectada hasta cinco veces antes de mostrar un error.
6. Espera a **Hecho**. Un progreso cercano al 100 % no significa que haya terminado: el servicio todavía debe completar y registrar el archivo.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Página de subida de dosya con un archivo comprimido grande en curso y otros ejemplos en cola, completados, fallidos, interrumpidos y cancelados." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>El archivo comprimido activo muestra el progreso en porcentaje y bytes. Una fila En cola espera su turno; una Interrumpido se recupera volviendo a elegir el original. Los nombres y estados son ejemplos locales controlados. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: verificar el archivo completado

1. Confirma que la fila exacta indica **Hecho**.
2. Elige **Ver archivo** o **Ir a la ubicación** en la fila completada.
3. En **Archivos**, comprueba el espacio de trabajo, la carpeta, el nombre y el tamaño mostrado. Para datos importantes, descarga o abre el archivo completado y usa tu propia suma de comprobación o una verificación de la aplicación si existe.
4. Conserva el original hasta verificarlo correctamente. Borrar una fila completada solo quita su historial de la vista; no valida ni elimina el archivo guardado.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Cola de subida de dosya con una muestra completada y acciones para ver el archivo o ir a su ubicación." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Hecho</strong> confirma que dosya completó esta transferencia. Usa <strong>Ver archivo</strong> o <strong>Ir a la ubicación</strong> para revisar el resultado guardado antes de quitar el original. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La subida llega a **Hecho** y el destino contiene el archivo previsto con el nombre y tamaño correctos. Puedes abrirlo o descargarlo y cualquier comprobación de integridad independiente que uses coincide con el original.

Si el archivo no llega a Hecho, conserva el original y analiza el estado mostrado. No deduzcas que ha terminado por el tiempo transcurrido, una barra que parece llena o una fila que ha desaparecido.

## Límites y expectativas de recuperación

- Un solo archivo puede ocupar como máximo **312,5 GiB** en todos los planes. Un archivo mayor se rechaza antes de empezar la transferencia con `File is too large. The maximum size for a single file is 312.5 GiB.`
- Por debajo de eso, el máximo efectivo es la restricción más baja aplicable: almacenamiento disponible, tamaño máximo de archivo del espacio de trabajo, almacenamiento por miembro y total del espacio de trabajo, reglas de tipos de archivo y tu permiso de subida.
- Una sesión multiparte conserva las partes confirmadas por el servidor. Al reanudar, se consulta al servidor qué partes han llegado y se envían las que faltan; una subida de una sola solicitud no puede reutilizar bytes parciales.
- Tras recargar, el navegador pierde el objeto de archivo original. Una fila **Interrumpido** puede pedirte que vuelvas a elegir el original. dosya comprueba el nombre y el tamaño, lo que no garantiza la integridad del contenido.
- Este navegador conserva solo las **50** filas de transferencia más recientes. El registro duradero de una subida completada es el destino en **Archivos**, no el historial de la cola.
- Se puede borrar el almacenamiento del navegador, las sesiones pueden caducar y las políticas del espacio de trabajo pueden cambiar. Poder reanudar una transferencia no garantiza una recuperación indefinida.
- El almacenamiento y las transferencias incluidos en el plan Free son independientes. Consulta [Qué incluye el plan gratuito](/account/free-plan-allowances) y la política pública vigente antes de planificar una automatización sostenida.

## Solución de problemas

**El archivo es menor que el almacenamiento disponible, pero se rechaza.** Compara la fila con estos mensajes exactos de las reglas: `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` o `File type .ext is not allowed in this workspace`. La cantidad de la barra lateral no puede anularlos.

**El archivo lleva mucho tiempo En cola.** Revisa las demás filas activas y **Subidas simultáneas**. Si la fila termina con `You have N uploads in progress. Wait for them to finish before starting more.`, deja que acabe otra sesión en lugar de añadir el original una y otra vez.

**La transferencia indica Error.** Lee el mensaje exacto antes de reintentar. Recupera la conexión o resuelve el problema indicado de almacenamiento, permisos, destino o tipo de archivo. Pulsar Reintentar repetidamente no elimina una restricción del espacio de trabajo.

**La transferencia indica Interrumpido tras recargar.** Despliega la lista de subidas de la esquina inferior derecha, elige **Reanudar** y selecciona el archivo original sin cambios. Consulta [Soluciona una subida con error](/troubleshooting/failed-upload) para ver el proceso completo de recuperación.

**La transferencia llegó al 100 %, pero no indica Hecho.** Mantén la pestaña activa mientras dosya completa la solicitud. Si pasa a Error o Interrumpido, sigue ese estado. Revisa Archivos antes de iniciar otra copia.

**El espacio de trabajo está casi lleno.** Elimina datos innecesarios solo tras revisar versiones, papelera y requisitos de conservación, o amplía la capacidad. Confirma el espacio activo antes de borrar nada.

## Preguntas frecuentes

### ¿Cuál es el tamaño máximo de archivo?

Un solo archivo puede ocupar hasta **312,5 GiB** (unos 335 GB), y el límite es el mismo en el plan Free y en los de pago. Dentro de eso, el máximo práctico es el almacenamiento disponible para ese archivo, salvo que el espacio de trabajo fije un máximo menor o se aplique otra regla.

### ¿Puede un propietario fijar un máximo menor en el espacio de trabajo?

Sí. Un propietario o administrador puede configurar **Tamaño máximo de archivo al subir** en Límites máximos, junto con las reglas por miembro, almacenamiento, simultaneidad y tipos.

### ¿Puedo navegar por la aplicación durante una subida grande?

Sí. Puedes seguir navegando por la aplicación web mientras funciona la lista global de subidas. Mantén la pestaña abierta: cerrarla o recargarla puede interrumpir el acceso del navegador al archivo de origen.

Para comparar la suma de comprobación de un archivo antes y después de subirlo, usa la calculadora gratuita de dosya, incluida en [Usa las herramientas gratuitas de dosya en el navegador](/files/free-browser-tools).

## Guías relacionadas

- [Subir archivos y carpetas](/uploading/files-and-folders)
- [Comprende el progreso y los estados de las subidas](/uploading/progress-and-states)
- [Soluciona una subida con error](/troubleshooting/failed-upload)
- [Qué incluye el plan gratuito](/account/free-plan-allowances)
- [Por qué fallan las subidas grandes](https://dosya.dev/blog/why-large-uploads-fail)
