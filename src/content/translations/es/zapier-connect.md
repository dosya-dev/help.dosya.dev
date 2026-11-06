---
{
  "articleId": "hc-zapier-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta Zapier y crea tu primera automatización de archivos",
  "summary": "Crea una clave de API compatible, añade dosya a Zapier y crea una automatización New File que genere un enlace para compartir la muestra subida.",
  "category": "integrations",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "El 10/10/2026 se revisaron la configuración Zapier de dosya, autenticación, activador New File y código de Create Share Link. Las capturas reales de configuración y claves de API usan una cuenta desechable. Se verificaron conexión SDK real, búsqueda de muestra New File y Create Share Link con la API local aislada; se excluyeron eventos de nueva versión. Las instrucciones del editor se contrastaron con la ayuda oficial actual. No se verificaron editor Zapier real, entrega de callbacks del proveedor ni ejecución de un Zap publicado. Es una guía de configuración con comprobaciones explícitas que completa el usuario. Se revisaron imágenes y texto repetido frente a las instrucciones existentes y el contenido de las capturas; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni recursos de imagen.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-create-link",
    "hc-revoke-link"
  ],
  "keywords": [
    "integración Zapier",
    "automatización Zap",
    "automatización",
    "clave de API",
    "Acceso completo",
    "activador New File",
    "acción Create Share Link",
    "activador",
    "espacio de trabajo",
    "invitación"
  ],
  "sourceRevision": 2,
  "sourceHash": "a44222f24ceb4310283d9d58bf7fe4cb13f377aa0f7c5b1950a92d80369803df"
}
---
Crea una clave de API **Acceso completo** que permita **API REST**, añade dosya desde la invitación de **Integraciones → Zapier** y conecta la clave en Zapier. Usa **New File** como activador y **Create Share Link** como acción iniciales. Prueba con un archivo desechable antes de publicar el Zap.

## Antes de empezar

- Ten una cuenta de dosya, otra de Zapier y un espacio de trabajo normal que puedas automatizar.
- Elige un archivo desechable con nombre nuevo. El ejemplo crea un enlace público para compartirlo: usa contenido que quieras compartir y revisa la caducidad.
- Revisa el plan y las políticas de tu cuenta de Zapier para este proceso. Los pasos extra, otras aplicaciones y controles de organización pueden tener requisitos propios.
- Prepara almacenamiento privado para la credencial de la clave de API dedicada a Zapier. No muestres su valor completo en capturas ni mensajes de soporte.

## Pasos: crea una clave de API compatible

1. **Abre Perfil → Claves API.** Elige **Crear clave API** y nombra su uso, como automatización de archivos Zapier.
2. **Elige Acceso completo.** Hace falta para crear la suscripción de eventos del activador. Una clave de solo lectura o solo subidas no permite esta conexión.
3. **Revisa Restricciones y caducidad.** En Protocolos, permite **API REST**. Puedes elegir **Solo los que elija** y API REST para dedicar la clave a esta integración.
4. **Limita el espacio de trabajo si corresponde.** Elige el que usará la automatización. Deja sin definir la restricción de carpeta: las claves así limitadas funcionan por WebDAV o S3, no por la API REST de este proceso.
5. **Decide caducidad y condiciones de acceso.** Una clave caducada o limitada a direcciones u horarios incorrectos interrumpe la automatización. Prepara otra antes de su caducidad.
6. **Genera y guarda la clave.** Revisa el resumen, elige **Generar clave**, copia la clave completa mostrada una vez y guárdala en privado antes de cerrar. El identificador parcial de la lista no autentica Zapier.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-permission-2026-10-10.webp">
    <img src="/screenshots/zapier-key-permission-2026-10-10.webp" alt="Formulario de clave de API para una automatización Zapier de muestra con Acceso completo en ¿Qué puede hacer?" width="512" height="626" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elige <strong>Acceso completo</strong> para la suscripción de eventos Zapier. La captura muestra el formulario antes de generar la clave: no contiene secretos API. <a href="/screenshots/zapier-key-permission-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/zapier-key-restrictions-2026-10-10.webp" alt="Restricciones de clave de API Zapier con API REST y el espacio de trabajo Help guide samples como alcance." width="512" height="678" loading="lazy" decoding="async" />
  </a>
  <figcaption>Permite <strong>API REST</strong> y elige el <strong>espacio de trabajo</strong> previsto. Deja sin definir la restricción de carpeta para esta integración. <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: añade dosya y conecta Zapier

1. **Abre la configuración de dosya.** En la web, elige **Integraciones → Zapier** o abre [Configuración Zapier](https://app.dosya.dev/integrations/zapier) tras iniciar sesión.
2. **Usa Abrir la invitación de Zapier.** Sigue la invitación para añadir la integración a tu cuenta de Zapier. Usa el enlace de esta página, no una invitación antigua copiada. La configuración actual usa una invitación; tu organización de Zapier puede exigir que un administrador permita aplicaciones privadas.
3. **Crea un Zap.** En Zapier, usa la acción de crear procesos y elige dosya como aplicación del activador. Si no aparece, confirma que aceptaste la invitación con la misma cuenta de Zapier.
4. **Elige New File.** Detecta archivos nuevos en un espacio de trabajo.
5. **Conecta la cuenta de dosya.** Cuando Zapier pida **dosya API key**, pega la clave completa en privado. Confirma que la conexión funciona antes de configurar el activador.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-setup-2026-10-10.webp">
    <img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuración Zapier en Integraciones de dosya con aviso de clave de API y botón Abrir la invitación de Zapier." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>El <strong>aviso de clave de API</strong> enlaza a Perfil. Usa el botón naranja <strong>Abrir la invitación de Zapier</strong> para añadir la integración y conecta después la clave en Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: prueba New File y crea un enlace para compartir

1. **Elige Workspace en el activador.** Selecciona el espacio de trabajo donde llegará el archivo. Si la clave está fijada a uno, usa ese mismo.
2. **Sube una muestra.** En dosya, sube el archivo desechable a ese espacio de trabajo. Usa un nombre nuevo como zapier-first-test.txt, sin sustituir uno existente.
3. **Prueba el activador.** En **Test** de Zapier, elige **Test trigger**, revisa un registro devuelto y continúa con él. Comprueba nombre, File ID y carpeta. Los controles actuales se explican en las [instrucciones del activador](https://help.zapier.com/hc/en-us/articles/8496288188429-Set-up-your-Zap-trigger).
4. **Añade la acción.** Elige dosya y **Create Share Link**. Conecta la misma cuenta/clave prevista y el mismo espacio de trabajo.
5. **Vincula el archivo subido.** Fija **Share a** en **File**. En **File**, usa **File ID** del activador en vez de escribir el nombre o elegir una muestra fija. Así cada ejecución actúa en su archivo nuevo.
6. **Configura el enlace.** Introduce **Expires in days**, por ejemplo 7 en esta prueba. **Access code** protege al destinatario de forma opcional; no es tu contraseña de dosya. Revisa qué compartes antes de probar.
7. **Prueba la acción.** Crea un enlace real para compartir. Revisa **Share URL**, ábrela como destinatario y confirma la muestra. Revoca un enlace de prueba no deseado en Compartido de dosya.
8. **Publica si las pruebas cumplen tu intención.** Revisa el espacio de trabajo, el File ID vinculado y la caducidad. Tras publicar, sube otro archivo con nombre nuevo y revisa su ejecución en el historial de Zapier, incluida la salida de la acción.

Probar un activador proporciona datos de muestra; probar una acción puede crear el resultado real. Zapier explica la diferencia en [Test Zap steps](https://help.zapier.com/hc/en-us/articles/18811411817741-Test-Zap-steps). Probar el editor correctamente es distinto de verificar una ejecución tras publicar.

## Resultado esperado

La prueba de conexión acepta la clave dedicada. La del activador devuelve metadatos del archivo previsto. La acción devuelve su enlace y una subida nueva tras publicar produce una ejecución correcta con el archivo vinculado y Share URL adecuados.

Si añades otra aplicación, vincula sus campos al paso anterior adecuado. Un paso que necesite una URL para compartir debe usar la salida de Create Share Link, no un nombre de archivo. Prueba destinos externos con tus propios datos y destinatarios de muestra.

## Limitaciones

New File excluye subidas que sustituyen un archivo por una versión nueva. Publicar el Zap no convierte archivos antiguos en eventos nuevos. Sube un archivo desechable nuevo para comprobar una ejecución real.

El activador tiene ámbito de espacio de trabajo, no un campo de carpeta. Para limitarlo a una, añade una condición con **Folder ID** si tu proceso Zapier lo admite. Revisa los requisitos del plan para pasos extra.

Las suscripciones de eventos exigen Acceso completo. Limita el alcance con un espacio de trabajo dedicado y una clave solo REST si es viable. Vault tiene otro proceso; este ejemplo usa archivos y enlaces normales. Las capturas son de la configuración de dosya, no del editor real de Zapier. No se probó una ejecución publicada del proveedor para esta guía.

## Resuelve problemas

**No encuentro dosya en Zapier.** Reabre la invitación actual desde Integraciones → Zapier, acéptala con la cuenta prevista y revisa las políticas de autorización de aplicaciones de la organización.

**Se rechaza la clave.** Revisa el valor completo copiado, el permiso Acceso completo, el protocolo API REST, la caducidad y el alcance del espacio de trabajo. No uses una clave limitada a una carpeta ni el ID parcial de la lista.

**Test trigger no devuelve una muestra útil.** Sube un archivo nuevo al espacio de trabajo elegido, espera a que acabe la subida y repite. Revisa los permisos y elige el registro devuelto que coincida con tu muestra.

**Volver a subir no inició el Zap.** New File excluye versiones nuevas de un archivo existente. Usa otro nombre para crear un archivo nuevo de prueba.

**Todas las ejecuciones comparten la misma muestra.** Sustituye el valor fijo de File por File ID del activador. Revisa la entrada de la acción en el historial y prueba con otro archivo nuevo.

**La prueba de la acción funcionó, pero publicar no.** Confirma que el Zap esté activo, la clave siga funcionando y se haya subido un archivo nuevo tras publicar. El historial permite distinguir un activador ausente de una acción fallida. Envía el error a [soporte](https://dosya.dev/contact/) sin claves ni enlaces privados para compartir.

## Preguntas frecuentes

### ¿Puedo usar una clave de solo lectura para New File?

No. La conexión exige Acceso completo para crear su suscripción de eventos.

### ¿Publicar procesa todo lo que ya hay en el espacio de trabajo?

No. Las pruebas del activador pueden dar muestras de archivos existentes, pero el proceso real New File empieza con archivos recién añadidos.

### ¿Cómo paro la automatización?

Desactiva el Zap. Revoca su clave de API dedicada para retirar la credencial de la integración y los enlaces para compartir que deban dejar de funcionar.

## Guías relacionadas

- [Gestiona claves de API](/developers/api-key)
- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Crea un enlace para compartir](/sharing/create-link)
- [Revoca un enlace para compartir](/sharing/revoke-link)
