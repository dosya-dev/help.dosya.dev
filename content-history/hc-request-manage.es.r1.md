---
{
  "articleId": "hc-request-manage",
  "locale": "es",
  "revision": 1,
  "title": "Edita o cierra una solicitud de archivos",
  "summary": "Cambia instrucciones, contraseña, plazo, destino o límites de una solicitud y revócala con seguridad sin perder los archivos recibidos.",
  "category": "sharing",
  "articleSlug": "manage-file-request",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/file-request-detail.tsx, apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/notifications/requests.ts y pruebas de rutas de solicitud. Se verificaron etiquetas del propietario, permisos de rol, campos editables, avisos de plazo, rechazos de destino fuera de ámbito/oculto/full_lock, cómputo de archivos con reservas activas y efectos distintos de borrar a papelera como propietario o retirar definitivamente desde la página pública, revocación final, título público de cierre frente al error API, desbloqueos personales de una hora por cuenta y conservación de subidas y destinos de sesiones multiparte. Se inspeccionaron las capturas de edición y revocación; siguen siendo válidas.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-change-destination",
    "hc-request-recipients",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "editar ajustes de solicitud de archivos",
    "cerrar solicitud de subida de cliente",
    "revocar enlace de solicitud de archivos",
    "cambiar destino de solicitud de archivos",
    "ampliar caducidad de solicitud de archivos",
    "detener subidas de clientes"
  ],
  "sourceRevision": 2,
  "sourceHash": "8a061cbcd2e6923d86ab3f61f08779ae68c97ef5f64592dc992b1fff8166298c"
}
---
Abre **Solicitudes de archivos**, elige la solicitud y usa **Editar** para envíos futuros o **Revocar** para cerrar definitivamente la URL pública de subida. Los archivos recibidos son archivos normales del espacio de trabajo: ninguna acción los mueve ni borra.

## Antes de empezar

- Comprueba el estado junto a la solicitud: **Activa**, **Caducado** o **Revocado**.
- Espera las transferencias que quieras conservar. Cada paso multiparte revisa la solicitud: revocarla o dejar que caduque puede detener una subida grande incompleta.
- Anota destino actual y contador de subidas del servidor. **Máx. archivos** incluye envíos completados y plazas reservadas por subidas activas. Las filas de archivos recibidos pueden ser menos que el recuento aplicado.
- Los roles que gestionan todo lo compartido pueden editar solicitudes ajenas. Los limitados a lo propio solo gestionan las que crearon. Un lector normalmente no ve ninguna acción.
- Cambiar plazo, contraseña, destino o reglas requiere también **Subir archivos**: esos ajustes delegan permiso de subida a visitantes externos. Quien creó la solicitud y luego pierde ese permiso aún puede cambiar título o mensaje, o revocarla.

## Pasos

### Edita la solicitud

1. Abre **Solicitudes de archivos**, elige el título y verifica el espacio de trabajo de destino.
2. Elige **Editar**. Una solicitud revocada no ofrece Editar.
3. Cambia los campos para intentos posteriores:
   - **Título (opcional)** y **Mensaje (opcional)** sustituyen las instrucciones públicas.
   - **Contraseña** acepta un valor nuevo de al menos ocho caracteres. Deja **Deja en blanco para conservar** vacío para conservarla o marca **Quitar contraseña** para quitar la protección.
   - **Caduca** ofrece **Mantener la fecha actual**, **Nunca**, **1 día**, **7 días**, **30 días** y **90 días** según proceda. Cambiar el plazo avisa a los destinatarios registrados; otras ediciones no envían ese aviso.
   - **Destino de subida** dirige las subidas nuevas a la carpeta elegida. Una multiparte ya iniciada conserva su destino de sesión y puede acabar allí. Los envíos completados siguen donde llegaron.
   - **Opciones avanzadas** contiene **Extensiones permitidas**, **Tamaño máximo de archivo (MB)** y **Máx. archivos**. Vaciar un valor quita esa restricción de solicitud; siguen aplicándose el plan del propietario y el límite total de almacenamiento del espacio de trabajo.
4. Pulsa **Guardar cambios** y espera **Solicitud actualizada — Se han guardado tus cambios.**
5. Recarga la URL pública en privado. Confirma instrucciones visibles y, si procede, prepara un archivo inocuo que cumpla las reglas nuevas.

<figure class="help-screenshot">
  <a href="/screenshots/request-edit-controls-2026-10-12.webp">
    <img src="/screenshots/request-edit-controls-2026-10-12.webp" alt="Diálogo Edit request para cambiar instrucciones, contraseña, plazo, destino de subida, extensiones y máximos de tamaño y número de archivos." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>El diálogo <strong>Editar solicitud</strong> del propietario cambia instrucciones y reglas para intentos posteriores. Dejar vacío el campo de contraseña existente la conserva. <a href="/screenshots/request-edit-controls-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

### Cierra la URL de subida

1. Vuelve a la cabecera de la solicitud activa y elige **Revocar** junto a **Editar**.
2. Espera el estado **Revocado**. Se avisa a destinatarios registrados de que acabó la solicitud. El correo puede llegar después del cambio de estado.
3. Abre la URL en privado. Debe mostrar **This request was closed** en lugar de controles de subida. La consulta de metadatos devuelve **This file request has been revoked**, que la página convierte en ese título para visitantes.
4. Revisa tabla de subidas y carpeta de destino. Conserva, mueve, renombra o borra archivos recibidos aparte según tu política. **Eliminar** del propietario mueve a **Eliminado** y no devuelve una plaza al contador **Máx. archivos**.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp">
    <img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Detalles de solicitud del propietario en estado permanente Revoked, con los archivos recibidos aún listados." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Una solicitud cerrada conserva el registro de archivos recibidos, pero quita controles de edición y revocación. El mismo token público no se puede reactivar. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Al volver a cargar una solicitud editada se muestran las instrucciones y reglas guardadas. Las subidas nuevas usan el destino actual; una sesión multiparte ya iniciada puede completarse en su carpeta original. Una solicitud cerrada muestra **Revocado**, rechaza todo intento nuevo y deja al propietario sus archivos recibidos del espacio de trabajo.

## Efectos de cada cambio

| Cambio | Efecto posterior | Contenido existente |
| --- | --- | --- |
| Título o mensaje | Cargas nuevas muestran las instrucciones revisadas | No renombra archivos ni carpetas recibidos |
| Contraseña | Nuevos desbloqueos exigen la nueva o ninguna al quitarla | Un acceso de contraseña emitido puede durar hasta 30 minutos |
| Caducidad | La ruta pública abre o cierra a la nueva hora | No altera archivos almacenados |
| Destino | Subidas nuevas llegan a la nueva carpeta | Archivos completados y sesiones multiparte iniciadas conservan destino |
| Extensiones o tamaño | Los controles posteriores usan valores nuevos | No se revalidan archivos completados |
| Máx. archivos | Usa el contador del servidor: completados y reservas activas | Bajarlo no borra envíos; borrar a papelera como propietario no reduce el contador |
| Revocar | Rechaza al instante cada paso futuro de subida | Conserva archivos recibidos y registros del propietario |

Una solicitud caducada sigue editable. Pon **Caduca** en un plazo futuro o **Nunca** para aceptar subidas. La web solo muestra **Revocar** cuando está activa; reabrirla primero vuelve a habilitar ese control.

## Bloqueos y visibilidad del destino

El destino debe existir, estar en la rama permitida del miembro confinado y ser visible para quien edita. Una carpeta oculta o ausente devuelve **Folder not found in workspace**. El modo de bloqueo completo **Contraseña** configurado en el destino o una antecesora devuelve `folder_locked` y bloquea el cambio.

Desbloquearla para tu navegador no autoriza un canal de subida público. Los accesos personales de carpeta se limitan a la cuenta autenticada y duran una hora. Se ignoran al crear, mover o usar una solicitud. El propietario autorizado debe quitar o cambiar el bloqueo, o elegir otro destino.

## Solución de problemas

**Faltan Editar o Revocar.** Confirma que creaste la solicitud o tu rol puede gestionar todas. Las revocadas no se editan. Las caducadas conservan **Editar**, pero la web oculta **Revocar** hasta ampliar el plazo.

**Guardar reglas dice que falta permiso de subida.** Tu rol puede aún gestionar el texto o revocar, pero no ampliar permisos públicos de subida. Pide ayuda a un propietario o administrador con los permisos de rol personalizado adecuados.

**La página pública muestra instrucciones antiguas.** Recarga la URL. Una página abierta puede mostrar texto en caché, pero cada llamada de subida aplica las reglas actuales del servidor.

**No quedan plazas tras bajar Máx. archivos.** El contador del servidor incluye envíos completados y reservas de subidas activas. Sube el máximo, vacía el campo para quitar esa restricción o crea otra solicitud. Borrar un recibido de **Archivos** solo lo mueve a **Eliminado**, sin devolver plaza. Solo **Remove** del visitante público original reduce el contador; retira y purga definitivamente el archivo, sin recuperación de papelera de dosya.

**Los archivos aparecen en dos destinos.** Es normal tras mover la solicitud. Usa el registro de subidas para identificarlos y organiza las carpetas anterior y nueva sin suponer que la edición migró nada.

**Un cliente subía cuando se cerró la solicitud.** El progreso parcial no prueba que haya un archivo utilizable. Revisa registro del propietario y destino. Si no hay comprobante completado, crea otra solicitud si debe reintentar.

## Preguntas frecuentes

### ¿Se puede reabrir una solicitud revocada?

No. La revocación es irreversible para ese token. Crea otra solicitud y envía la nueva URL.

### ¿Cerrar una solicitud libera almacenamiento del espacio de trabajo?

No. **Eliminar** normal del propietario mueve los archivos a **Eliminado**, donde ocupan la asignación del espacio de trabajo hasta su eliminación al finalizar el periodo de conservación o en una purga posterior. **Remove** del remitente público es distinto: purga definitivamente ese envío y reduce el contador al instante.

### ¿Editar la contraseña cifra las subidas anteriores?

No. La contraseña controla el acceso a la página pública. No cifra retroactivamente archivos del espacio de trabajo.

## Guías relacionadas

- [Crea una solicitud de archivos de cliente](/sharing/file-request)
- [Fija tipos, tamaños y número de archivos](/sharing/request-limits)
- [Cambia el destino de una solicitud](/sharing/request-change-destination)
- [Invita remitentes y sigue envíos](/sharing/request-recipients)
- [Resuelve una subida rechazada a solicitud](/sharing/troubleshoot-file-request)
