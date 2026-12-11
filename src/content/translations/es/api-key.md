---
{
  "articleId": "hc-api-key",
  "locale": "es",
  "revision": 2,
  "title": "Crea y gestiona una clave de API",
  "summary": "Genera una clave de API en Perfil, elige permisos y restricciones, guárdala mientras se muestra y sustitúyela o revócala más adelante.",
  "category": "developers",
  "articleSlug": "api-key",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado el 2026-10-14. Evidencias: apps/web/src/pages/profile/api.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/web/src/lib/api-keys.ts; apps/web/src/lib/api-keys.test.ts; apps/web/src/lib/usage-units.ts; apps/api/src/pages/api/me/api-keys/index.ts; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts; apps/api/src/pages/api/me/api-keys/[id].ts; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/api-key-limits.unit.test.ts; apps/api/src/lib/access/write-validation.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/access/conditions.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/middleware.ts; apps/api/src/lib/auth-guards.ts; apps/api/src/pages/api/workspaces/index.ts; apps/api/src/lib/files/download-grant-core.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/usage/durable-object.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/lib/access/write-validation.unit.test.ts; apps/api/src/lib/usage/plan-limits.unit.test.ts; apps/api/src/lib/usage/durable-object.daily.unit.test.ts. Contratos y pruebas del repositorio verificados en local. No se usaron solicitudes ni credenciales de producción.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "clave de API",
    "token de API",
    "desarrollador",
    "ámbito",
    "WebDAV",
    "S3",
    "revocar",
    "integración"
  ],
  "sourceRevision": 3,
  "sourceHash": "c6cc58dd2651c04a13d5e529fa81cfddaec1be507e455e5737e233c1aebf29e0"
}
---
Abre **Perfil → Claves API**, elige **Crear clave API**, ponle nombre y decide qué puede hacer. Revisa **Restricciones y caducidad** antes de pulsar **Generar clave**. Copia la clave mientras esté abierto el diálogo del resultado. Solo se muestra completa una vez.

## Antes de empezar

- Inicia sesión con la cuenta que deba usar la integración. Las claves de API se gestionan en tu perfil de cuenta y pueden restringirse a un espacio de trabajo.
- Comprueba qué protocolo y permisos necesita la herramienta. Crea una clave por herramienta para identificarla y revocarla por separado.
- Prepara un lugar privado donde guardar la credencial de API. No la pongas en un repositorio público, una captura compartida ni un mensaje a soporte.
- Para restringirla a un espacio de trabajo o carpeta, debes pertenecer al espacio y saber a qué carpeta debe acceder la integración.

## Pasos: genera y guarda una clave

1. **Busca las claves de API.** Abre **Menú de la cuenta** desde el avatar, elige **Perfil** y después **Claves API** en la navegación del perfil. También puedes abrir [Claves API](https://app.dosya.dev/profile/api) directamente.
2. **Abre el formulario.** Elige **Crear clave API** en la franja sobre la lista.
3. **Nombra su finalidad.** En **¿Para qué sirve?**, escribe una etiqueta reconocible, como la herramienta y su finalidad. La etiqueta identifica la clave, pero no es la credencial. Admite hasta **64 caracteres**.
4. **Elige el permiso.** En **¿Qué puede hacer?**, elige **Solo lectura**, **Solo subidas**, **Copia de seguridad** o **Acceso completo**. **Solo lectura** permite listar y descargar. **Solo subidas** permite transacciones de subida y crear carpetas. No puede listar, descargar ni eliminar archivos existentes, y rechaza cualquier subida que sustituiría un archivo activo. **Copia de seguridad** lee, sube y añade versiones nuevas de archivos existentes, pero no puede eliminar, cambiar el nombre, mover ni compartir. **Acceso completo** es la opción más amplia. El formulario parte de **Acceso completo**: elige expresamente.
5. **Revisa restricciones.** Abre **Restricciones y caducidad**. Usa las opciones siguientes para limitar protocolos, espacio de trabajo, direcciones, horario y uso. Un formulario nuevo sin restricciones también parte de **Toda la cuenta**, **Todos los protocolos** y **No caduca nunca**.
6. **Lee el resumen.** Contrasta la descripción al pie del formulario con la finalidad de la herramienta. Confirma que el alcance, el permiso y la caducidad sean los previstos.
7. **Genera la credencial.** Pulsa **Generar clave**. Si funciona, un diálogo con el nombre de la clave y **está lista** muestra la clave completa.
8. **Guárdala antes de cerrar.** Usa **Copiar** junto a la clave, guárdala en privado e introdúcela en los ajustes de credenciales de la herramienta. Pulsa **Listo** después de guardarla. Al cerrar, pierdes la oportunidad de ver la clave completa.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-permission-2026-12-11.webp">
    <img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Formulario de nueva clave de API con nombre de ejemplo. El indicador 1 señala el permiso Solo lectura elegido." width="580" height="737" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Elige Solo lectura si la herramienta solo debe listar y descargar archivos. Revisa el resumen antes de añadir restricciones. <a href="/screenshots/api-key-permission-2026-12-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Elige restricciones adecuadas para la herramienta

El formulario expandido agrupa las opciones por pregunta:

- **¿Cuál es su alcance?** En **Protocolos**, elige **Todos los protocolos** o **Solo los que elija**. Con la segunda opción, marca al menos **API REST**, **WebDAV**, **SFTP** o **Pasarela S3**. Si no marcas ninguno, se omite la restricción y se permiten todos. Elige el protocolo necesario antes de generar. En **Espacio de trabajo**, cambia **Toda la cuenta** por un espacio de trabajo. Tras elegirlo, **Elegir carpeta…** limita el alcance a una carpeta y sus descendientes. Confirma con **Seleccionar carpeta**.
- **¿Desde dónde se puede usar?** Añade direcciones o rangos CIDR separados por comas en **Rangos de IP permitidos**, o activa **Solo en un horario semanal** y elige zona horaria, días y horas **Desde** y **Hasta**.
- **¿Cuánto puede usar?** Si quieres, indica **Solicitudes por minuto**, **Descarga diaria (GB)**, **Tamaño máximo de archivo (MB)** o **Transferencias simultáneas**. Dejarlos vacíos no añade límites propios de la clave, pero no anula los del plan ni otros del servicio.
- **¿Cuándo debe dejar de funcionar?** Elige **No caduca nunca**, **Caduca en 30 días** o **Caduca en 90 días**.

Antes de guardar, ten en cuenta dos incompatibilidades: una clave restringida a carpetas solo funciona por WebDAV o la pasarela S3. Añadir una lista de IP permitidas impide usar SFTP con esa clave. Lee las explicaciones del formulario al combinarlas.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restricciones de clave de API con Solo los que elija: el indicador 1 señala API REST marcado y el 2, Caduca en 30 días." width="582" height="867" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Este ejemplo solo permite API REST. <strong>2.</strong> Caduca en 30 días. Revisa las opciones antes de pulsar Generar clave. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La clave nueva aparece en la lista **Claves API**. Su fila muestra **Permiso**, **Protocolos**, **Alcance** y **Último uso**, y la caducidad cuando corresponde. Se ve un identificador parcial, no la credencial completa.

Configura el protocolo elegido en la herramienta y prueba la operación prevista. Una clave puede crearse correctamente y aun así ser rechazada si su permiso, alcance o condiciones de acceso no permiten esa operación.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-listed-2026-10-10.webp">
    <img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista tras generar una clave de API. El indicador 1 señala la fila de ejemplo con identificador parcial, permiso Solo lectura, API REST y fecha de caducidad." width="1160" height="750" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> La clave guardada aparece con permiso, protocolo y caducidad. Aquí no se muestra el secreto completo. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Revisa, sustituye o revoca una clave

Usa **Buscar nombre o prefijo** y el filtro de permisos. Expande la fila desde el control de su extremo para ver **Configuración**, **Protecciones** y **Acciones**.

No puedes editar claves creadas. **Duplicar ajustes** abre un formulario nuevo con varios ajustes existentes rellenados. Revísalos: la caducidad parte de **No caduca nunca** y los límites de uso están vacíos. Configura de nuevo la caducidad y los límites antes de generar. Genera y guarda la sustitución, actualiza la herramienta y revoca la credencial anterior cuando corresponda.

Para revocar, expande la fila, elige **Revocar**, revisa la confirmación y pulsa otra vez **Revocar**. No se puede deshacer. Las herramientas que sigan usando la clave serán rechazadas. Marcar varias filas también permite usar **Revocar** para las claves elegidas.

## Credenciales S3

El token de API y el par de credenciales S3 son ajustes distintos. Si la clave permite **Pasarela S3**, expande su fila y elige **Activar** junto a **Credenciales S3**. El diálogo muestra **ID de clave de acceso**, **Clave secreta de acceso**, **Punto de conexión** y **Región** para un cliente compatible con S3.

Guarda el secreto antes de pulsar **Listo**. **Activa · mostrar** vuelve a mostrar los demás datos S3, pero no recupera el secreto. Una clave caducada no permite activar S3. Si la clave excluye S3, aparece **No permitido**.


## Máximos por cuenta y mensajes exactos de error

El plan gratuito permite **3 claves de API por usuario** en toda la cuenta. Los demás planes tienen un máximo de **20 en total**. Las caducadas cuentan hasta que las revoques. Restringir la clave a un espacio de trabajo cambia el alcance, no el recuento. Puedes generar claves con el plan gratuito y debes pertenecer al espacio de trabajo que indiques.

| Respuesta al crear | Solución |
| --- | --- |
| `Name is required` | Rellena **¿Para qué sirve?** con una etiqueta que no esté en blanco. |
| `Name must be 64 characters or less` | Acorta la etiqueta. Cambiarla no modifica la seguridad del token. |
| `Maximum of 20 API keys reached` | Revoca una credencial sin uso antes de generar otra. |
| `The free plan allows 3 API keys. Delete one or upgrade for more.` | Revisa toda la lista, incluidas las claves caducadas. |
| `Not a member of that workspace` | Elige un espacio de trabajo al que pertenezcas. Crear la clave no te hace miembro. |
| `Folder not found in that workspace` | Abre el selector del espacio de trabajo elegido y selecciona una carpeta existente. |
| `Invalid IP/CIDR entry: "…"` | Corrige la dirección o subred indicada. Conserva el límite de acceso previsto. |

Se comprueba el máximo de 20 antes que el del plan gratuito. Al usar una clave creada, se comprueban el protocolo, la dirección y el horario, la carpeta de referencia, el ámbito de operación y el espacio de trabajo fijado antes de contabilizar solicitudes. El rol añade otro límite, incluso con **Acceso completo**.

## Unidades y caducidad que afectan a la integración

**Descarga diaria (GB)** y **Tamaño máximo de archivo (MB)** usan unidades de base 1024: 1 GB son **1.073.741.824 bytes** y 1 MB, **1.048.576 bytes**. Solicitudes y transferencias simultáneas son recuentos. Los límites de uso guardados deben ser enteros positivos. Cero no significa uso ilimitado. Deja un campo opcional vacío para no limitar esa clave. Siguen aplicándose los límites del plan y del espacio de trabajo.

**Caduca en 30 días** y **Caduca en 90 días** se cuentan desde la creación, no desde el primer uso. **No caduca nunca** no programa caducidad. La credencial funciona al crearse: guárdala y configúrala antes de activar una tarea. Trata la fecha mostrada como el momento de corte. No confíes en que la autenticación en caché amplíe el acceso.

En REST se aplica el límite más estricto entre la clave y el plan para solicitudes, transferencias simultáneas y bytes descargados. WebDAV, S3 y SFTP no aplican máximos del plan a solicitudes ni a la simultaneidad. Sí aplican límites explícitos de credenciales y, en todos los protocolos, máximos de bytes descargados. Pedir una URL firmada de descarga contabiliza el tamaño del archivo al concederla, aunque nunca la uses. Los contadores diarios se reinician a **medianoche UTC**. El horario semanal usa la zona horaria elegida.

## Usa y verifica el token

Para REST, envía `Authorization: Bearer` seguido del token `dos_` completo. Una credencial **Solo lectura** permite esta solicitud inocua. Una **Solo subidas** no puede listar espacios de trabajo:

```bash
# DOSYA_API_KEY must already be supplied privately by your secret store.
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

Comprueba la respuesta HTTP 200 y el array `workspaces` frente a la cuenta prevista. Fijar un espacio de trabajo limita ese array al elegido. Con una credencial de subida, verifica una subida pequeña y su ID de archivo devuelto: permite consultar el estado de la sesión, pero no el listado normal de archivos.

Un **401** con `Invalid or expired API key` indica un token inválido, caducado o revocado. Un **403** que nombre `api surface` indica que se excluyó API REST. Si el mensaje nombra el ámbito de la credencial, el método y la ruta, la operación exige otro permiso. Ampliar el acceso a espacios de trabajo no lo corrige. Un **429** incluye `Retry-After` en segundos. Un **503** temporal al autenticar pide reintentar en cinco segundos. No significa que se haya perdido la clave.

Administrar claves de API exige tu sesión de cuenta iniciada. Un token Bearer no puede crear, listar ni revocar otras claves por los puntos de conexión del perfil. Esto protege las demás credenciales incluso si tiene **Acceso completo**.

## Limitaciones y problemas

No puedes recuperar después la clave de API completa ni el secreto S3. Si pierdes alguno, crea credenciales de sustitución y revoca la clave anterior según corresponda. Copiar el identificador parcial de la lista no autentica la herramienta.

Si falla **Generar clave**, revisa el nombre y el mensaje. Si alcanzaste el máximo de claves de la cuenta, elimina una innecesaria o revisa el plan antes de crear otra. Las caducadas siguen en la lista: inclúyelas al revisar el total.

Si se rechaza una herramienta, revisa **Permiso**, **Protocolos**, **Alcance**, caducidad, lista de IP permitidas y horario. Las claves restringidas a carpetas no funcionan con API REST ni SFTP. SFTP no funciona con claves restringidas por IP. Comprueba la necesidad real antes de conceder más acceso.

Acude a [soporte privado](https://app.dosya.dev/support) si persiste el problema. Comparte la etiqueta, el protocolo elegido y el mensaje de error. Omite la clave completa, las cabeceras de autorización, el secreto S3 y los comandos de credenciales generados.

## Preguntas frecuentes

### ¿Puedo volver a ver la clave completa tras pulsar Listo?

No. El token completo solo se muestra al crearlo. Si no lo guardaste, crea una sustitución, actualiza la integración y revoca la clave anterior sin uso.

### ¿Duplicar ajustes conserva todas las restricciones?

No. Revisa el formulario de sustitución: los límites de uso están vacíos y la caducidad parte de **No caduca nunca**. Configúralos antes de generar la nueva clave.

### ¿Revocar sesiones también revoca las claves de API?

Las claves de API se gestionan por separado. Revoca la clave en esta página para que una integración deje de autenticarse. Revisa los navegadores y aplicaciones con sesión iniciada en **Perfil → Sesiones**.

## Guías relacionadas

- [Revisa sesiones activas](/account/sessions)
- [Ve el tutorial existente de claves de API](https://dosya.dev/tutorials/create-an-api-key/)
- [Ve el tutorial existente de WebDAV](https://dosya.dev/tutorials/mount-your-storage-with-webdav/)
