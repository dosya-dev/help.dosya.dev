---
{
  "articleId": "hc-import-onedrive",
  "locale": "es",
  "revision": 1,
  "title": "Importa archivos y carpetas desde OneDrive",
  "summary": "Conecta una cuenta de Microsoft, elige archivos o carpetas de OneDrive y comprueba las copias importadas en el espacio de trabajo de dosya elegido.",
  "category": "integrations",
  "articleSlug": "onedrive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en producción el 11/10/2026 con una cuenta personal de Microsoft ya conectada: exploración de la raíz, reintento correcto tras un fallo temporal del listado, tratamiento de Personal Vault no compatible, envío de un archivo, transferencia de un PPTX de 29 KB a la raíz del espacio de trabajo elegido y fila completa en Archivos con origen Importación. Código revisado para autorización, cancelación y desconexión. No se repitieron la pantalla de autorización OAuth del proveedor ni una cuenta profesional o educativa. Las capturas sustituyen identificadores de cuenta y nombres de origen por privacidad. Texto visual y repetido contrastado con las instrucciones y el tema de las capturas de esta guía. Migración: apps/help/scripts/rewrite-task-copy.mjs. No cambió el comportamiento del producto ni los recursos gráficos.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "OneDrive",
    "cuenta de Microsoft",
    "importación",
    "migración",
    "archivos de Office",
    "blocs de OneNote",
    "cuenta personal",
    "cuenta profesional",
    "cuenta educativa",
    "espacio de trabajo"
  ],
  "sourceRevision": 2,
  "sourceHash": "98385ace667d61eed11c7c0d3d64683ab22fe2d4fb61a4b82c8b6c603a353593"
}
---
Abre **Integraciones → OneDrive** en la web, pulsa **Conectar OneDrive** y usa **Importar desde OneDrive** para elegir archivos o carpetas. Desde esta página se importa al nivel superior del espacio de trabajo elegido. Comprueba las copias en **Archivos** antes de dar por terminada la migración.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev) y elige el espacio de trabajo que recibirá la importación.
- Ten la cuenta de Microsoft con los elementos de OneDrive. La conexión admite cuentas personales, profesionales o educativas. Las políticas de inicio de sesión o aplicaciones de tu organización pueden afectar al proceso.
- Tu rol en el espacio de trabajo necesita permiso para subir. También se aplican almacenamiento disponible y políticas de tipo y tamaño de archivo.
- Empieza con una carpeta pequeña o archivos prescindibles cuyos nombres no existan en el destino.
- El proceso añade archivos normales al espacio de trabajo. No los coloca en Vault ni requiere una clave de API de dosya.

## Pasos: conecta OneDrive

1. **Abre la página de configuración.** Elige **Integraciones** en la barra lateral y **OneDrive**, o abre [la configuración de OneDrive](https://app.dosya.dev/integrations/onedrive).
2. **Comprueba el espacio de trabajo.** Confirma el elegido antes de importar. La página no tiene selector de carpeta de destino.
3. **Pulsa Conectar OneDrive.** Completa las pantallas de inicio de sesión y conexión de Microsoft con la cuenta personal, profesional o educativa prevista. Revisa la solicitud del proveedor y conecta si coincide con tu intención.
4. **Comprueba Cuentas conectadas al volver.** Deben aparecer correo y etiqueta de tiempo Conectado. Conectar te devuelve aquí, pero no inicia una importación.
5. **Conecta otra cuenta si hace falta.** Repite **Conectar OneDrive**. Cada cuenta de Microsoft conectada se muestra por separado.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-setup-2026-10-11.webp" alt="Página de OneDrive en la web de dosya con Conectar OneDrive, Cuentas conectadas e Importar desde OneDrive." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Usa <strong>Conectar OneDrive</strong> para vincular Microsoft e <strong>Importar desde OneDrive</strong> para elegir qué copiar. La captura muestra la configuración de dosya. <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: selecciona e importa

1. **Abre el selector.** Pulsa **Importar desde OneDrive**, o **Importar** junto a una cuenta para empezar con ella seleccionada.
2. **Elige la cuenta de origen si se ofrece.** Si hay varias cuentas de Microsoft, el selector muestra sus correos. Cambiar de cuenta borra la selección actual.
3. **Explora desde Carpeta raíz.** Pulsa el nombre de una carpeta para abrirla. Usa la ruta de navegación para volver a una carpeta superior y **Cargar más** si hay más páginas.
4. **Marca archivos o carpetas.** Marcar una carpeta incluye toda su rama y la propia carpeta. La selección se conserva al explorar otras carpetas. Los elementos **No se puede importar** tienen las casillas desactivadas.
5. **Revisa el pie de destino.** Muestra el número seleccionado e **Importando en raíz del espacio**: el nivel superior del espacio de trabajo elegido, no la última carpeta de dosya que viste.
6. **Pulsa Importar.** Al iniciarse la tarea se cierra el selector y **Importación iniciada** identifica la cuenta de origen. Usar **Cancelar** antes de empezar descarta la selección sin crear una tarea.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-picker-selected-2026-10-11.webp" alt="Selector de OneDrive con un archivo de PowerPoint marcado y el destino en la raíz del espacio de trabajo." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elige qué copiar, comprueba el destino en la raíz del espacio de trabajo y pulsa <strong>Importar</strong>. La fila desactivada muestra un elemento de OneDrive no compatible. Se sustituyeron nombres de origen en esta captura de producción. <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: confirma el resultado

1. **Comprueba el progreso.** La página muestra importaciones activas de OneDrive. **Archivos** muestra las activas de todos los proveedores. Los recuentos de preparación pueden crecer al explorar las carpetas. El progreso puede mostrar archivos, bytes y, con suficientes muestras, velocidad y tiempo restante estimado.
2. **Vuelve cuando haga falta.** La importación iniciada se ejecuta en segundo plano y puede continuar tras cerrar la pestaña. Reabre la configuración de OneDrive o Archivos para ver su estado.
3. **Comprueba el aviso final.** **Importación completada** puede incluir recuentos de fallidos u omitidos. Revísalos antes de suponer que todo se importó bien.
4. **Abre Archivos en el espacio de trabajo de destino.** Comprueba nivel superior, carpetas elegidas y estructura anidada. Abre varias copias importadas, incluido un archivo de Office si lo elegiste.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-import-result-2026-10-11.webp" alt="Archivos de dosya: copia de prueba de PowerPoint importada de OneDrive, con tamaño y origen Importación." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>La copia de prueba de PowerPoint ya importada aparece en <strong>Archivos</strong> con tamaño y origen <strong>Importación</strong>. Se sustituyó el nombre de origen en esta captura de producción. <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Los archivos elegidos aparecen en el nivel superior del espacio de trabajo. Las carpetas aparecen allí con su estructura anidada. Los originales siguen en OneDrive. Las copias importadas no reflejan automáticamente los cambios posteriores de OneDrive.

Los archivos normales de Word, Excel y PowerPoint conservan su formato. La importación no reproduce los ajustes para compartir de Microsoft, el historial de versiones ni su entorno de colaboración. Conserva los originales hasta comprobar el resultado.

## Limitaciones

El selector explora el OneDrive propio de la cuenta conectada. No tiene selector de sitios de SharePoint, bibliotecas de Teams ni unidades compartidas. No des por hecho que muestre todo lo que ves en Microsoft 365.

Los blocs de OneNote y otros paquetes no son compatibles. Los elementos sin tipo reconocido de archivo descargable o carpeta también se marcan **No se puede importar**. Un elemento no compatible dentro de una carpeta marcada puede omitirse aunque la carpeta se pudiera seleccionar. Si el selector no admite el material, expórtalo o descárgalo desde Microsoft a un archivo adecuado, si se ofrece, y [súbelo a dosya](/uploading/files-and-folders).

Las carpetas reutilizan una carpeta activa de destino con el mismo nombre. Dos carpetas de origen del mismo nombre y destino pueden fusionarse en ella. Un archivo cuyo nombre ya existe en el destino puede fallar. No se ofrece sobrescribir ni renombrar automáticamente. Comprueba las copias existentes antes de enviar otra vez la misma selección.

Puedes elegir hasta **500 archivos o carpetas** por envío. Una carpeta marcada puede contener más: el límite cuenta los elementos iniciales elegidos, no cada archivo anidado. Almacenamiento, políticas del espacio de trabajo, restricciones de Microsoft o límites temporales de solicitudes pueden impedir transferencias.

## Cancela, reintenta o desconecta

Usa **Cancelar** en la tarjeta de progreso de una importación activa para pararla. Los archivos completados y carpetas creadas siguen en dosya. Cancelar no deshace esas copias.

Si se alcanza un límite temporal de solicitudes, el sistema espera y reintenta automáticamente. El selector avisa al limitarse un listado y ofrece **Reintentar** para un fallo normal de listado. Para cada archivo con fallos temporales normales hay como máximo tres intentos en total. Una tarea fallida o cancelada no tiene botón manual **Resume** ni **Retry** aquí. Corrige la causa, comprueba los archivos completados y selecciona de nuevo solo los que faltan.

Usa **Desconectar** junto a la cuenta en esta página o en **Perfil → Integraciones** para quitar la conexión guardada. Cancela antes las importaciones activas. Desconectar elimina conexión e historial de importaciones, pero conserva archivos completados. Los permisos de aplicaciones de Microsoft se gestionan aparte. El botón no confirma que se haya revocado la autorización de Microsoft.

## Solución de problemas

**El selector indica Aún no hay ninguna cuenta conectada.** Pulsa **Conectar una cuenta**, completa la conexión de Microsoft y comprueba Cuentas conectadas antes de reintentar.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-connect-2026-10-11.webp" alt="Diálogo Importar desde OneDrive sin cuentas conectadas y con el botón Conectar una cuenta." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption>El mensaje «<strong>Aún no hay ninguna cuenta conectada.</strong>» indica que necesitas una conexión de OneDrive antes de seleccionar. Usa <strong>Conectar una cuenta</strong>. Esta captura no muestra el inicio de sesión de Microsoft ni una transferencia completada. <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

**Microsoft rechaza el inicio de sesión o la conexión.** Comprueba la cuenta elegida. Una organización puede imponer su política de aplicaciones. Pregunta al administrador por el error que muestra Microsoft. Si caducó el intento de inicio de sesión, empieza otro con **Conectar OneDrive**. Envía errores persistentes de configuración a [soporte privado](https://app.dosya.dev/support) con hora y mensaje.

**La cuenta necesita reconectarse.** Usa **Volver a conectar** si se ofrece. Una tarea fallida por conexión caducada no se reanuda automáticamente al reconectar. Comprueba sus archivos completados antes de hacer otra selección.

**No puedes importar o no se inicia.** Elige al menos un elemento compatible y un espacio de trabajo. Comprueba permiso para subir y conexión de la cuenta. Si el inicio falla, el selector sigue abierto, muestra el error y conserva la selección.

**Falta un bloc de OneNote o una biblioteca compartida.** Revisa los límites anteriores. Marcar su carpeta superior repetidamente no permite importar un elemento no compatible. Si falta un archivo normal, confirma cuenta, carpeta de origen y restricciones de descarga de Microsoft.

**El resultado está incompleto.** Comprueba fallidos, omitidos, almacenamiento y políticas del espacio de trabajo. Nombres existentes y elementos de origen no disponibles pueden impedir transferir. Revisa los archivos presentes antes de empezar otra tarea.

## Preguntas frecuentes

### ¿Puedo usar una cuenta personal de Microsoft?

La conexión admite cuentas personales, profesionales y educativas. Conecta la que contiene los archivos de OneDrive y comprueba su correo en Cuentas conectadas.

### ¿Hay que convertir los archivos de Office?

Los archivos normales de Word, Excel y PowerPoint conservan su formato al importarse. Los blocs de OneNote son un tipo de paquete aparte no compatible.

### ¿Puedo cerrar la pestaña o reanudar una tarea cancelada?

Una importación iniciada puede continuar tras cerrar la pestaña. Cancelar la detiene y no hay control Resume. Comprueba las copias completadas y selecciona de nuevo los elementos que falten cuando proceda.

### ¿Puedo elegir carpeta de destino o conservar permisos de Microsoft?

Esta página importa a la raíz del espacio de trabajo elegido y no ofrece selector de carpeta de destino. Crea copias de archivos sin reproducir los ajustes para compartir de Microsoft. Organiza o comparte las copias completadas en dosya aparte.

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders) si los descargaste o exportaste por separado.
- [Gestiona claves de API](/developers/api-key) para otras integraciones de protocolos o herramientas. La importación integrada de OneDrive no necesita ninguna.
