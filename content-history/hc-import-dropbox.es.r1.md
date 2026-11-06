---
{
  "articleId": "hc-import-dropbox",
  "locale": "es",
  "revision": 1,
  "title": "Importa archivos y carpetas de Dropbox",
  "summary": "Conecta una cuenta de Dropbox, elige archivos o carpetas y comprueba las copias importadas en el espacio de trabajo de dosya seleccionado.",
  "category": "integrations",
  "articleSlug": "dropbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en producción el 11/10/2026 con una cuenta de Dropbox ya conectada: exploración de raíz, envío de un archivo, transferencia de un SVG de 9 KB a la raíz del espacio de trabajo seleccionado y fila completa de Archivos con origen Importación. Se revisaron consentimiento, tipos no admitidos, fechas de origen, cancelación y desconexión en el código. No se repitieron la autorización OAuth del proveedor ni el comportamiento de espacios de equipo. Las capturas de producción sustituyen identificadores y nombres de origen por privacidad. Imágenes y texto repetido revisados con las instrucciones existentes y el contenido de las capturas de esta guía. Migración: apps/help/scripts/rewrite-task-copy.mjs. No se cambiaron funciones ni imágenes del producto.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Dropbox",
    "importación",
    "migración",
    "Dropbox Paper",
    "estructura de carpetas",
    "cuenta conectada",
    "espacio de trabajo",
    "desconectar"
  ],
  "sourceRevision": 2,
  "sourceHash": "5e902fe581aa1bdd3b4bfa48beb55a6da9fdea288ba551d917aa1aed8fdb5d76"
}
---
Abre **Integraciones → Dropbox** en la web, selecciona **Conectar Dropbox** y usa **Importar desde Dropbox** para elegir archivos o carpetas. Esta página importa al primer nivel del espacio de trabajo seleccionado. Comprueba las copias completas en **Archivos** antes de dar por terminada la migración.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev) y selecciona el espacio de trabajo que recibirá la importación.
- Ten la cuenta de Dropbox con los archivos que quieres copiar.
- Tu rol necesita permiso para subir. También se aplican el almacenamiento disponible y las políticas de tipo y tamaño del espacio de trabajo.
- Empieza con una carpeta pequeña o archivos prescindibles cuyos nombres no existan en el destino.
- Este flujo añade archivos normales al espacio de trabajo. No importa a Vault ni necesita una clave de API de dosya.

## Pasos: conecta Dropbox

1. **Abre la página de configuración.** Selecciona **Integraciones** en la barra lateral y **Dropbox**, o abre la [configuración de Dropbox](https://app.dosya.dev/integrations/dropbox).
2. **Comprueba el espacio de trabajo.** Confirma el elegido antes de importar. La página no tiene selector de carpeta de destino.
3. **Selecciona Conectar Dropbox.** Continúa por el inicio de sesión y las pantallas de conexión de Dropbox con la cuenta deseada. Revisa la solicitud del proveedor y completa la conexión si corresponde a lo que quieres.
4. **Comprueba Cuentas conectadas al volver.** Deben aparecer el correo y la etiqueta de tiempo Conectado. Conectar correctamente te devuelve aquí. No inicia una importación por sí solo.
5. **Conecta otra cuenta si lo necesitas.** Repite **Conectar Dropbox**. Cada cuenta aparece por separado.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-setup-2026-10-11.webp" alt="Página de Dropbox de la web de dosya con Conectar Dropbox, Cuentas conectadas e Importar desde Dropbox." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa <strong>Conectar Dropbox</strong> para vincular una cuenta e <strong>Importar desde Dropbox</strong> para elegir qué copiar. La captura muestra la página de configuración de dosya. <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: selecciona e importa

1. **Abre el selector.** Elige **Importar desde Dropbox** o **Importar** junto a una cuenta conectada para empezar con ella seleccionada.
2. **Elige la cuenta de origen si se ofrece.** Si hay varias cuentas de Dropbox, el selector muestra sus correos. Cambiar de cuenta limpia la selección actual.
3. **Explora desde Carpeta raíz.** Pulsa el nombre de una carpeta para abrirla. Usa la ruta de navegación para volver a una carpeta superior y **Cargar más** si hay otra página de elementos.
4. **Marca archivos o carpetas.** Marcar una carpeta selecciona toda su rama, incluida ella misma. Las selecciones se mantienen al explorar otras carpetas. Los elementos **No se puede importar** tienen las casillas desactivadas.
5. **Revisa el pie de destino.** Muestra el número seleccionado e **Importando en raíz del espacio**. Es el primer nivel del espacio de trabajo elegido, no la última carpeta de dosya que viste.
6. **Selecciona Importar.** El selector se cierra al iniciar la tarea y **Importación iniciada** identifica la cuenta de origen. Usar **Cancelar** antes abandona la selección sin crear una tarea.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-picker-selected-2026-10-11.webp" alt="Selector de importación de Dropbox con un archivo SVG seleccionado y destino en la raíz del espacio de trabajo." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Selecciona archivos o carpetas, confirma el destino raíz del espacio de trabajo y elige <strong>Importar</strong>. Los nombres de origen se sustituyeron en esta captura de producción. <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: confirma el resultado

1. **Comprueba el progreso.** La página muestra las importaciones de Dropbox activas. **Archivos** muestra las activas de todos los proveedores. Los recuentos pueden crecer mientras se prepara el árbol. El progreso puede indicar archivos, bytes y, al haber muestras suficientes, velocidad y tiempo restante estimado.
2. **Vuelve cuando lo necesites.** La importación iniciada se ejecuta en segundo plano y puede continuar tras cerrar la pestaña. Abre de nuevo la página de Dropbox o Archivos para ver su estado.
3. **Revisa el mensaje final.** **Importación completada** puede incluir recuentos fallidos u omitidos. Revísalos antes de asumir que todo se importó.
4. **Abre Archivos en el espacio de trabajo de destino.** Comprueba el primer nivel, las carpetas seleccionadas, la estructura anidada y los nombres. Abre algunas copias para verificar el resultado antes de migrar más.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-import-result-2026-10-11.webp" alt="Archivos de dosya con el SVG de prueba de Dropbox importado, su tamaño y origen Importación." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>La copia SVG de prueba completada aparece en <strong>Archivos</strong> con su tamaño y origen <strong>Importación</strong>. El nombre de origen se sustituyó en esta captura de producción. <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Los archivos seleccionados aparecen en el primer nivel del espacio de trabajo. Las carpetas aparecen ahí con su estructura anidada. Los originales siguen en Dropbox. Las copias importadas no siguen automáticamente sus cambios posteriores.

La importación crea archivos nuevos. No recrea ajustes para compartir, historial de versiones ni colaboración de Dropbox. Conserva los originales hasta comprobar el resultado.

## Limitaciones

Solo admite archivos y carpetas descargables de Dropbox. Paper y otros elementos nativos de la nube no descargables se marcan **No se puede importar**. Si están dentro de una carpeta seleccionada, pueden omitirse aunque se pudiera marcar la carpeta. Exporta o descarga un archivo adecuado desde Dropbox si es posible y [súbelo a dosya](/uploading/files-and-folders).

El selector explora la raíz y carpetas de la cuenta conectada. No tiene selector aparte de espacios de equipo ni de espacios de nombres. Confirma que la carpeta de equipo necesaria aparece y se puede seleccionar. No presupongas que la conexión de una cuenta de equipo incluye todo lo visible en Dropbox.

Si ya existe una carpeta de destino activa con el mismo nombre, se reutiliza. Dos carpetas de origen homónimas en el mismo destino pueden fusionarse en ella. Un archivo con el mismo nombre que otro en destino puede fallar. No se ofrece sobrescribir ni renombrar automáticamente. Revisa las copias existentes antes de reenviar la misma selección.

Los archivos descubiertos dentro de carpetas seleccionadas conservan la fecha de modificación original indicada por Dropbox, si existe. Si no, usan la fecha de modificación del servidor. El selector no transmite esas fechas de origen para los archivos seleccionados directamente. Dropbox no aporta fecha de creación original ni fechas de carpetas para este flujo, así que pueden mostrar la hora de importación. No verifiques la migración solo por fechas idénticas.

Puedes seleccionar hasta **500 archivos o carpetas** por envío. Una carpeta seleccionada puede contener más: el límite cuenta los elementos iniciales, no cada archivo anidado. El almacenamiento, las políticas del espacio de trabajo, las restricciones de Dropbox y la limitación temporal de solicitudes pueden impedir transferencias individuales.

## Cancela, reintenta o desconecta

Usa **Cancelar** en la tarjeta de progreso activa para detener esa importación. Los archivos completos y carpetas creadas siguen en dosya. Cancelar no deshace esas copias.

Si se limita temporalmente el número de solicitudes, se espera y se reintenta automáticamente. El selector muestra un aviso de reintento si el listado está limitado y **Reintentar** ante un error normal. Los archivos se reintentan ante fallos temporales comunes hasta sumar tres intentos en total. No hay botón manual **Resume** ni **Retry** para tareas fallidas o canceladas. Corrige la causa, revisa los archivos completos y crea otra selección con los que falten.

Usa **Desconectar** junto a la cuenta en esta página o en **Perfil → Integraciones** para quitar la conexión guardada. Cancela primero la importación activa. Desconectar elimina la conexión y su historial de importación. Los archivos completos siguen ahí. Los permisos propios de Dropbox se gestionan aparte. Este botón no confirma que se revocara la autorización de Dropbox.

## Resolución de problemas

**El selector indica Aún no hay ninguna cuenta conectada.** Selecciona **Conectar una cuenta**, completa la conexión de Dropbox y revisa Cuentas conectadas antes de reintentar.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-connect-2026-10-11.webp" alt="Diálogo Importar desde Dropbox sin cuentas conectadas y con el botón Conectar una cuenta." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption>El mensaje <strong>Aún no hay ninguna cuenta conectada.</strong> indica que el selector necesita una conexión de Dropbox antes de ofrecer una selección. Usa <strong>Conectar una cuenta</strong>. Esta captura no muestra el inicio de sesión de Dropbox ni una transferencia completa. <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

**La conexión devuelve un error.** Confirma que usaste la cuenta de Dropbox deseada. Si caducó el inicio de sesión, inicia otro intento con **Conectar Dropbox**. Si denegaste la conexión, reintenta solo si quieres completarla. Si se repite un error del proveedor o al guardar, envía el mensaje y la hora a [soporte privado](https://app.dosya.dev/support).

**Hay que reconectar la cuenta.** Usa **Volver a conectar** cuando lo ofrezca el selector. Una tarea fallida por caducidad de la conexión no se reanuda automáticamente al reconectar. Revisa los archivos completos antes de crear otra selección.

**No se puede importar o iniciar la importación.** Selecciona al menos un elemento admitido y un espacio de trabajo. Revisa permiso de subida y conexión de la cuenta. Si no se inicia, el selector sigue abierto, muestra un error y conserva la selección.

**Falta Paper o una carpeta de equipo.** Revisa los límites anteriores. Marcar repetidamente la carpeta superior no convierte un elemento no descargable en importable. Confirma la cuenta de Dropbox de origen y las carpetas que muestra el selector.

**El resultado está incompleto.** Revisa recuentos fallidos y omitidos, almacenamiento y políticas del espacio de trabajo. Puede fallar un elemento de origen movido o eliminado durante la tarea, o un nombre ya existente en destino. Revisa lo importado antes de crear otra tarea.

## Preguntas frecuentes

### ¿Es una sincronización continua con Dropbox?

No. Crea copias de lo seleccionado. Los cambios posteriores en Dropbox no actualizan automáticamente esas copias.

### ¿Puedo importar Dropbox Paper?

Paper y otros elementos que Dropbox indica como no descargables no se admiten. Si ofrece exportarlos, exporta un archivo adecuado y súbelo aparte.

### ¿Puedo elegir una carpeta de destino o cerrar la pestaña?

Esta página importa a la raíz del espacio de trabajo elegido. No tiene selector de carpeta de destino. Tras **Importación iniciada**, la tarea puede continuar al cerrar la pestaña. Vuelve a la configuración o a Archivos para comprobar el resultado.

### ¿Desconectar borra mis copias?

No. Las copias completas siguen en dosya. Cancela la importación activa antes de usar Desconectar para quitar la conexión guardada y su historial de importación.

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders) si los descargaste o exportaste aparte.
- [Gestiona claves de API](/developers/api-key) para integrar protocolos o herramientas por separado. El importador de Dropbox integrado no necesita una.
