---
{
  "articleId": "hc-import-google-drive",
  "locale": "es",
  "revision": 1,
  "title": "Importa archivos y carpetas de Google Drive",
  "summary": "Importa copias de Google Drive al espacio de trabajo elegido. Conoce las conversiones y los límites exactos de transferencia. Recupera tareas incompletas sin reenviar los archivos ya importados.",
  "category": "integrations",
  "articleSlug": "google-drive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en producción el 11/10/2026 con una cuenta de Google ya conectada: selección de cuenta, exploración de raíz, etiquetas de elementos no admitidos, envío de un archivo, transferencia de un ODT de 1,3 MB a la raíz del espacio de trabajo elegido y fila completa de Archivos con origen Importación. Se revisó el código de consentimiento, conversiones de documentos de Google, cancelación, desconexión, accesos directos y límites. No se repitieron la autorización OAuth del proveedor ni la exportación de documentos nativos de Google. Las capturas de producción sustituyen identificadores y nombres de origen por privacidad. Imágenes y texto repetido revisados con las instrucciones existentes y el contenido de las capturas de esta guía. Migración: apps/help/scripts/rewrite-task-copy.mjs. No se cambiaron funciones ni imágenes. Revisión de código adicional del 14/10/2026: src/pages/integration/google-drive.astro; apps/web/src/pages/integrations/google.tsx; apps/web/src/components/cloud-import/provider-picker-dialog.tsx; apps/web/src/components/cloud-import/use-cloud-browser.ts; apps/web/src/components/cloud-import/import-progress-card.tsx; apps/api/src/lib/cloud-import/adapters/google.ts; apps/api/src/lib/cloud-import/adapters/google.unit.test.ts; apps/api/src/lib/cloud-import/constants.ts; apps/api/src/lib/cloud-import/transfer.ts; apps/api/src/lib/cloud-import/durable-object.ts; apps/api/src/lib/cloud-import/tick.ts; apps/api/src/lib/cloud-import/discover-d1.ts; apps/api/src/pages/api/cloud/imports/index.ts; apps/api/src/pages/api/cloud/connect/[provider].ts; apps/api/src/pages/api/cloud/callback/[provider].ts; apps/api/src/pages/api/cloud/accounts/[id].ts; apps/api/src/lib/upload/extension-policy.ts; apps/api/src/lib/quota.ts; apps/api/src/lib/oauth-state.ts. Se conservan las cuatro capturas de producción y el alcance limitado de verificación original. Los nuevos detalles se revisaron en el código sin nuevas modificaciones en producción. Referencias oficiales: https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export; https://support.google.com/drive/answer/9700156?hl=en; https://developers.google.com/identity/protocols/oauth2/scopes#drive. Comprobación puntual del 23/10/2026: apps/api/src/lib/cloud-import/transfer.ts valida el nombre final para la política de extensiones, los tamaños declarados/del proveedor para límites por archivo, los bytes reales del flujo para volver a comprobar su tamaño y los bytes medidos para la cuota de almacenamiento. Solo se corrigió esa distinción. No se hizo ninguna solicitud de producción.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Google Drive",
    "importación",
    "migración",
    "documentos Google Docs",
    "hojas Google Sheets",
    "documentos PDF",
    "libros XLSX",
    "unidad compartida",
    "acceso directo",
    "espacio de trabajo"
  ],
  "sourceRevision": 4,
  "sourceHash": "281f492df1fe9834bf138027ca8f40382bffaf6dabd64176a3f41c7368392f8b"
}
---
En la web, abre **Integraciones → Google Drive**, selecciona **Conectar Google Drive** y usa **Importar desde Google Drive** para elegir archivos o carpetas. Esta página importa al primer nivel del espacio de trabajo seleccionado. Comprueba las copias completas en **Archivos** antes de dar por terminada la migración.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev) y elige el espacio de trabajo que recibirá la importación.
- Ten la cuenta de Google con lo que quieres copiar. Conectar Drive es un paso aparte de iniciar sesión en dosya con Google.
- Tu rol necesita permiso de subida. También se aplican el almacenamiento disponible y las políticas de tipo y tamaño del espacio de trabajo.
- Empieza con una carpeta pequeña o archivos prescindibles con nombres que no existan en destino.
- Este flujo añade archivos normales al espacio de trabajo. No importa a Vault ni exige crear una clave de API de dosya.

## Pasos: conecta Google Drive

1. **Abre la configuración.** Selecciona **Integraciones** en la barra lateral y **Google Drive**, o abre la [configuración de Google Drive](https://app.dosya.dev/integrations/google).
2. **Comprueba el espacio de trabajo.** Confirma el elegido antes de importar. Esta página no tiene selector de carpeta de destino.
3. **Selecciona Conectar Google Drive.** Se pide permiso de solo lectura de Drive, identidad de correo/perfil y acceso sin conexión para que las importaciones en segundo plano puedan renovar el token. Continúa por las pantallas de Google con la cuenta deseada. Revisa la solicitud y completa la conexión si corresponde a lo que quieres.
4. **Revisa Cuentas conectadas al volver.** Deben aparecer el correo y la etiqueta de tiempo Conectado. La conexión correcta te devuelve aquí. No inicia una importación por sí sola.
5. **Conecta otra cuenta si lo necesitas.** Repite **Conectar Google Drive**. Cada cuenta aparece por separado. Las conexiones pertenecen a tu usuario de dosya: cambiar de espacio de trabajo no crea otra conexión de Google. Elige el espacio de trabajo de destino para cada importación.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-setup-2026-10-11.webp">
    <img src="/screenshots/import-google-setup-2026-10-11.webp" alt="Página de Google Drive de la web de dosya con Conectar Google Drive, Cuentas conectadas e Importar desde Google Drive." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa <strong>Conectar Google Drive</strong> para vincular una cuenta e <strong>Importar desde Google Drive</strong> para elegir qué copiar. La captura muestra la configuración de dosya. <a href="/screenshots/import-google-setup-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: selecciona e importa

1. **Abre el selector.** Elige **Importar desde Google Drive** o **Importar** junto a una cuenta conectada para empezar con ella seleccionada.
2. **Elige la cuenta de origen si se ofrece.** Si hay varias cuentas de Google, el selector muestra sus correos. Cambiar de cuenta limpia la selección.
3. **Explora desde Carpeta raíz.** Pulsa el nombre de una carpeta para abrirla. Usa la ruta de navegación para volver a una superior y **Cargar más** si hay otra página. Cada listado pide hasta 100 entradas por página. Una página vacía o corta no significa que hayas visto todo el directorio si se ofrece otra.
4. **Marca los elementos.** Marcar una carpeta selecciona toda su rama, incluida ella misma. Puedes mantener selecciones al explorar otras carpetas. Los elementos **No se puede importar** tienen las casillas desactivadas.
5. **Revisa las conversiones de documentos Google.** Los documentos admitidos indican **Se importará como** y una extensión. Consulta la tabla de formatos antes de elegirlos.
6. **Revisa el pie.** Muestra el número seleccionado e **Importando en raíz del espacio**. Es el primer nivel del espacio de trabajo elegido, no la última carpeta de dosya que viste.
7. **Selecciona Importar.** El selector se cierra al iniciar la tarea y **Importación iniciada** identifica la cuenta de origen. Cerrarlo con **Cancelar** antes abandona la selección sin iniciar una tarea.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Selector de importación de Google Drive con un elemento seleccionado y destino raíz del espacio de trabajo en el pie." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Marca archivos o carpetas y confirma el destino en el pie antes de elegir <strong>Importar</strong>. Esta captura de producción sustituye el identificador de cuenta y los nombres de origen por privacidad. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: confirma el resultado

1. **Comprueba el progreso.** La página muestra las importaciones activas del proveedor. **Archivos** muestra las activas de todos. Los recuentos pueden crecer mientras se prepara el árbol. El progreso puede indicar archivos, bytes y, al haber muestras suficientes, velocidad y tiempo restante estimado.
2. **Vuelve cuando haga falta.** La importación iniciada se ejecuta en segundo plano y puede continuar tras cerrar la pestaña. Abre de nuevo la página del proveedor o Archivos para ver su estado.
3. **Revisa el mensaje final.** **Importación completada** puede incluir recuentos fallidos u omitidos. Si los hay, no prueba que se importara todo.
4. **Abre Archivos en el espacio de trabajo de destino.** Revisa el primer nivel, la estructura de carpetas, los nombres y los formatos convertidos. Abre algunas copias y comprueba que corresponden al resultado deseado.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-import-result-2026-10-11.webp">
    <img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Archivos de dosya con una importación de prueba de Google Drive completa, su tamaño y origen Importación." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>La copia de prueba completada aparece en <strong>Archivos</strong>, en la raíz del espacio de trabajo. En esta captura de producción se sustituyó el nombre de origen. Se conservan el tamaño y el origen <strong>Importación</strong>. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Los archivos elegidos aparecen en el primer nivel del espacio de trabajo. Las carpetas llegan con su estructura anidada. Los originales siguen en Google Drive. Las copias importadas no siguen automáticamente sus cambios posteriores.

La importación crea archivos nuevos. No recrea ajustes para compartir, historial de revisiones ni colaboración de Google. Conserva los originales hasta comprobar el resultado.

## Documentos Google, accesos directos y límites

El importador elige automáticamente estos formatos de exportación:

<div class="help-table" role="region" aria-label="Google document import formats; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Elemento Google</th><th scope="col">Formato importado</th></tr></thead>
<tbody>
<tr><th scope="row">Google Docs</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Sheets</th><td>Libro Excel (.xlsx)</td></tr>
<tr><th scope="row">Google Slides</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Drawings</th><td>PDF (.pdf)</td></tr>
</tbody>
</table>
</div>

El diálogo de importación no tiene selector de formato de exportación. No admite otros tipos nativos de Google, incluidos Google Forms. Los archivos subidos normales conservan su formato.

La conexión de Drive pide solo lectura. Esta importación no puede borrar ni editar los originales de Google. Google limita el resultado de su punto de conexión de exportación a **10 MB**. Es un límite de exportación de documentos, no un máximo general de 10 MB para archivos de Drive normales. Si falla, descarga un formato adecuado desde Google y [súbelo a dosya](/uploading/files-and-folders). Consulta la [documentación de exportación de Google](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export).

El selector parte de la raíz de Drive. No tiene selectores aparte **Shared with me** ni **Shared drives**. Admite el destino de un acceso directo accesible, incluso carpetas, si el original sigue disponible para la cuenta de Google conectada. Un acceso directo en My Drive permite alcanzar un elemento compartido, pero no cambia sus permisos de Google. Sigue la [guía de accesos directos de Google](https://support.google.com/drive/answer/9700156?hl=en) y confirma que aparece en el selector antes de confiar en él. Un acceso directo roto puede no estar disponible o fallar al importar.

Si ya existe una carpeta de destino activa con el mismo nombre, se reutiliza. Dos carpetas de origen homónimas en un mismo destino pueden fusionarse en ella. Un archivo cuyo nombre ya existe en destino puede fallar. No se ofrece sobrescribir ni renombrar automáticamente. Usa un destino despejado y comprueba el resultado antes de reenviar la misma selección.

Puedes seleccionar hasta **500 archivos o carpetas** por envío. Una carpeta puede contener más: se cuentan los elementos iniciales, no cada archivo anidado. Almacenamiento, políticas de archivo, restricciones de Google y limitación temporal del servicio pueden impedir transferencias. El importador valida el nombre exportado final con la política de extensiones del espacio de trabajo. Comprueba los límites por archivo con tamaños declarados/del proveedor y vuelve a medir los bytes reales del contenido en flujo. Valida los bytes transferidos reales frente al almacenamiento disponible. Los archivos normales de tamaño conocido usan rangos desde 10 MiB. Las exportaciones en flujo o sin tamaño indicado tienen un máximo de seguridad de 32 MiB en el importador, además del límite de exportación de Google. Son límites de cada vía de transferencia, no un máximo de 32 MiB para todo archivo de Drive.

## Cancela, reintenta o desconecta

Usa **Cancelar** en la tarjeta de progreso activa para detener esa importación. Los archivos completos y carpetas creadas siguen en dosya. Cancelar no deshace esas copias. Revisa Archivos antes de iniciar otra tarea.

Si se limita temporalmente el número de solicitudes, se espera y se reintenta automáticamente. Un 429 de Google usa Retry-After o 30 segundos si falta. Los 403 reconocidos de cuota también esperan 30 segundos. Estas esperas no gastan los tres intentos por fallos normales de cada archivo. El selector muestra un aviso si el listado está limitado y **Reintentar** ante errores normales. Los archivos se reintentan automáticamente ante fallos temporales comunes, hasta tres intentos en total. Los rechazos de tipo/tamaño y bloqueos de copias de seguridad hacen fallar el archivo de inmediato. Perder la pertenencia al espacio de trabajo detiene la tarea. No hay plazo fijo de progreso ni finalización: depende de descubrir carpetas, esperas del proveedor, bytes y comprobaciones de destino. No hay botón manual **Resume** ni **Retry** para tareas fallidas o canceladas. Corrige la causa, revisa archivos completos y selecciona otra vez los que falten.

Para quitar la conexión, usa **Desconectar** junto a la cuenta aquí o en **Perfil → Integraciones**. Cancela primero la importación activa. Desconectar borra la conexión guardada y el historial de importación. Los archivos completos siguen ahí. Para borrarlos después, usa los controles normales de archivos/papelera de dosya. No borra los originales de Drive. La depuración definitiva de una copia de dosya es irreversible. Los permisos del proveedor se gestionan aparte en Google. Este botón no confirma que se revocara la autorización de Google.

## Resolución de problemas

**El selector indica Aún no hay ninguna cuenta conectada.** Selecciona **Conectar una cuenta**, completa la conexión de Google y revisa Cuentas conectadas. Iniciar sesión en dosya con Google no basta para completar esta conexión.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-connect-2026-10-11.webp">
    <img src="/screenshots/import-google-connect-2026-10-11.webp" alt="Diálogo Importar desde Google Drive sin cuentas conectadas y botón Conectar una cuenta." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption>El mensaje <strong>Aún no hay ninguna cuenta conectada.</strong> indica que el selector necesita una conexión de Drive antes de ofrecer una selección. Usa <strong>Conectar una cuenta</strong>. Esta captura no muestra el inicio de sesión de Google ni una transferencia completa. <a href="/screenshots/import-google-connect-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

**La conexión devuelve un error.** Si caducó el inicio de sesión, inicia otro intento con **Conectar Google Drive**. Si denegaste la conexión, reintenta solo si quieres completarla. Si se repite un error del proveedor o al guardar, anota el mensaje y la hora para [soporte privado](https://app.dosya.dev/support).

**Hay que reconectar la cuenta.** Un mensaje como **Google Drive access was revoked or is insufficient for download. Please reconnect.** indica un problema con la autenticación del proveedor. Usa **Volver a conectar** si lo ofrece el selector. Una importación fallida por caducidad de la conexión no se reanuda automáticamente al reconectar. Revisa los archivos completos antes de crear otra selección.

**No se puede importar o iniciar la importación.** **Select at least one file or folder**, **Select at most 500 items at once**, **No upload permission** y **Not a member of this workspace** indican rechazos de selección o acceso. Elige al menos un elemento admitido y un espacio de trabajo. Comprueba permiso de subida, conexión de la cuenta y cualquier mensaje de error. Si no se inicia, el selector sigue abierto para corregir el problema sin perder la selección.

**Falta o se omite un elemento.** Confirma cuenta de origen, carpeta y destino de cualquier acceso directo Google. Revisa la tabla de tipos admitidos y las restricciones de descarga/exportación de Google. Pueden omitirse elementos dentro de una carpeta seleccionada aunque esta se pudiera marcar.

**El resultado está incompleto.** Revisa recuentos fallidos y omitidos, almacenamiento y políticas del espacio de trabajo. Puede deberse a nombres existentes o exportaciones de Google fallidas. No reenvíes una carpeta grande entera sin revisar las copias ya presentes.

## Preguntas frecuentes

### ¿Puedo importar a una carpeta concreta de dosya?

La página actual de Google importa a la raíz del espacio de trabajo elegido. No tiene selector de carpeta de destino. Organiza después las copias completas en Archivos, según los permisos de tu rol.

### ¿Puedo cerrar la pestaña durante una importación?

Sí, tras **Importación iniciada**. La tarea en segundo plano continúa con independencia de esa pestaña. Vuelve a la configuración o a Archivos para revisar la finalización y los fallos.

### ¿Google Docs seguirá siendo editable como Google Docs?

El importador crea PDF para Docs, Slides y Drawings, y libros XLSX para Sheets. No crea una sesión de edición nativa de Google en dosya ni ofrece otros formatos en este selector.

### ¿Cancelar o desconectar elimina las copias completas?

No. Los archivos completos se conservan. Cancelar detiene una tarea activa. Desconectar quita la conexión guardada y el historial de importación. Comprueba aparte el destino si quieres organizar o borrar sus copias.

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders) si los descargaste o exportaste aparte.
- [Gestiona claves de API](/developers/api-key) para integrar protocolos o herramientas por separado. El importador Drive integrado no necesita una.
