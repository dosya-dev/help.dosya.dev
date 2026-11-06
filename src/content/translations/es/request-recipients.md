---
{
  "articleId": "hc-request-recipients",
  "locale": "es",
  "revision": 1,
  "title": "Invita remitentes a una solicitud de archivos y sigue sus envíos",
  "summary": "Envía invitaciones personalizadas, interpreta Pendiente y Subido, reenvía con cuidado y comprende reenvíos, retiradas y límites de entrega.",
  "category": "sharing",
  "articleSlug": "request-recipients",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/uploads.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/repo/repo-d1/requests.ts y pruebas específicas de repositorio y rutas. Se confirmó el corte inicial de 100 direcciones, añadidos posteriores individuales sin máximo total aparte, duplicados en minúsculas, límites de hora de entrega, atribución por token sin verificar buzón, primer éxito y efectos de reenvío y retirada. Las capturas actuales siguen siendo válidas.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-uploader-confirm-invite",
    "hc-request-upload",
    "hc-request-manage"
  ],
  "keywords": [
    "destinatarios de solicitud de archivos",
    "invitar remitentes de clientes",
    "seguir envíos de archivos",
    "solicitud de archivos pendiente",
    "reenviar invitación de subida",
    "estado de subida del destinatario",
    "correo para recoger archivos"
  ],
  "sourceRevision": 3,
  "sourceHash": "4c04358f55750354845212e44f6da83ae802c92285f35cf46caef8811b2eb474"
}
---
Elige **Por correo** para que dosya envíe una URL personalizada a cada remitente y registre su primera entrega completa. Las invitaciones dan señales de entrega y atribución. No restringen la solicitud de archivos solo a invitados ni verifican que controlen el buzón.

Añade contraseña si la URL por sí sola no debe permitir abrir los controles de subida.

## Pasos: envía la lista inicial

1. Abre **Solicitudes de archivos** y pulsa **Nueva solicitud**.
2. Mantén **Por correo**.
3. **Añade cada destinatario.** Escribe el correo y pulsa Intro, coma o espacio. El diálogo recorta espacios, lo pasa a minúsculas e ignora duplicados.
4. Añade título y mensaje reconocibles.
5. Elige caducidad, **Destino de subida** y si activar **Guardar los archivos de cada persona en su propia carpeta**.
6. Añade contraseña u **Opciones avanzadas** si hace falta.
7. Pulsa **Enviar solicitud**.
8. Abre **Destinatarios** de la nueva fila y revisa las direcciones guardadas.

La creación toma direcciones válidas en orden, hasta las primeras 100. La API solo guarda destinatarios si el transporte de correo está configurado. La entrega en producción es asíncrona respecto al buzón. Registrar una invitación u hora de envío no prueba que el proveedor la entregara allí.

Cada persona recibe el mismo token base de solicitud y un valor de destinatario único en la URL. El correo nombra remitente y solicitud y puede incluir mensaje y caducidad.

## Añade a alguien después

1. Abre **Destinatarios** en la fila.
2. Escribe una dirección en **Añadir dirección de correo…**.
3. Pulsa **Añadir y enviar**.
4. Confirma que aparezca en **Pendiente**.

Después de crear, cada acción añade una dirección. El punto de conexión no aplica el límite inicial de 100 ni otro máximo total de destinatarios. Úsalo para añadidos reales, no para correo masivo.

Las direcciones se comparan sin distinguir mayúsculas. Una existente devuelve **This email is already a recipient**. Reenvía esa fila en vez de cambiar mayúsculas. Un valor inválido muestra **Introduce una dirección de correo válida** en el diálogo o **Valid email is required** desde la API.

Añadir destinatarios exige gestionar esa solicitud y tener permiso de subida del espacio de trabajo: la invitación delega acceso de subida. El rol con **view_all_shares** permite gestionar solicitudes ajenas; **view_own_shares**, solo las creadas por ti. Los miembros confinados a una carpeta solo gestionan solicitudes con destino dentro de su ámbito.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Diálogo Recipients con una dirección en uploaded, dos pending, Add and send, Resend all y controles Resend individuales." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Añade una dirección o reenvía una fila pendiente. Estado de destinatario y última hora de envío registrada son campos distintos. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Reenvía una invitación

Elige **Reenviar** junto a una dirección o **Reenviar a todos** para procesar cada fila sin hora **Subido**. La web envía esos recordatorios en secuencia.

El punto de conexión actualiza la hora al resolverse la función de correo. También se resuelve con direcciones suprimidas o fallos gestionados del proveedor o la red. La hora no prueba aceptación ni entrega en el buzón. Una excepción normal devuelve **Failed to send email** sin cambiarla; un error de migración del espacio de trabajo se propaga como respuesta 503 reintentable. **Reenviar a todos** indica cuántas filas pendientes intentó, pero continúa tras fallos individuales. Reabre el diálogo y revisa filas, sin tomar el aviso resumen como prueba de entrega.

Reenviar reutiliza el token de destinatario. No crea otra solicitud ni restablece la caducidad ni cambia la contraseña ni devuelve plazas de archivos consumidas.

## Interpreta Pendiente y Subido

Con una URL de destinatario válida, la página pública muestra **Sending as** con el correo guardado y oculta el campo opcional de correo. No envía ni pide código de seis dígitos. El token de destinatario es la credencial de atribución.

**Pendiente** indica que ningún archivo completado ha marcado esa fila. No implica mensaje sin leer, no entregado o ignorado.

**Subido** se registra al guardarse la primera subida pequeña o completarse una multiparte con ese token. Mantiene la hora del primer éxito. Archivos posteriores no crean otro estado de destinatario.

Compara el resumen de destinatarios con la tabla de subidas en los detalles. Una dirección puede enviar varios archivos: contar destinatarios con subida y archivos recibidos responde a preguntas distintas.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-status-2026-10-12.webp"><img src="/screenshots/request-recipient-status-2026-10-12.webp" alt="Detalles de solicitud con Recipients abierto, una dirección en uploaded, dos pending y tres archivos identificados por remitente." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>El estado identifica quién completó al menos una transferencia. Revisa después la tabla de archivos para confirmar qué llegó. <a href="/screenshots/request-recipient-status-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Identidad y reenvío

La invitación es una URL que da acceso a quien la posea, no un inicio de sesión ni comprobación del buzón. Quien la reciba reenviada puede:

- ver **Sending as** con el correo invitado;
- enviar archivos atribuidos a esa dirección;
- ver archivos anteriores asociados a ese token;
- retirar esos envíos visibles mientras siga activa la solicitud.

**Your name** es texto libre opcional. Ayuda a identificar a una persona o equipo, pero no verifica su identidad.

Usa contraseña y entrégala aparte si te preocupa que se reenvíe por accidente. Añade un control compartido, mientras el token conserva la atribución. Ninguno prueba qué persona tenía el dispositivo.

Los enlaces restringidos para compartir archivos usan otro control: envían seis dígitos por correo, permiten cinco fallos y dan acceso verificado durante 30 minutos. Las invitaciones de solicitud no usan ese proceso.

## Quita destinatarios o cierra el acceso

Quitar una fila de **Destinatarios** borra su seguimiento. No:

- revoca el token base;
- cierra la página de subida;
- quita archivos recibidos;
- recupera correos entregados;
- garantiza que una URL copiada deje de abrir la solicitud pública.

Tras quitarla, el valor antiguo ya no identifica el correo. Como la solicitud base sigue pública, esa URL aún puede abrirla anónimamente y subir sin la atribución retirada, salvo que otro control lo impida.

Revoca la solicitud para acabar todo acceso futuro al instante. Es definitivo y avisa a destinatarios registrados, pero conserva archivos completados para el propietario del espacio de trabajo. Cambia o añade contraseña para sustituir el secreto compartido sin cerrar el token.

## Retirada de envíos y conservación

Quitar un destinatario conserva sus archivos completos en destino y registro. El propietario los gestiona desde **Archivos**. Borrarlos normalmente los mueve a **Eliminado** y no reduce el contador de subidas de la solicitud.

El control de retirada público es distinto. Si el mismo token de destinatario o cookie de visitante retira un archivo recibido de la página aún activa, dosya lo purga definitivamente, reduce el contador y libera almacenamiento. No se recupera de la papelera.

## Solución de problemas

**No llegó la invitación.** Confirma el correo y revisa el correo no deseado. Si el destinatario canceló las invitaciones de dosya, puede abrir la página de baja de un correo anterior y pulsar **Undo, and start receiving them again**. Después reenvía. Si la hora avanza y los correos siguen sin llegar, deja de reenviar y contacta con [soporte de dosya](https://dosya.dev/contact/) indicando título, dirección, hora y zona horaria. No incluyas URL ni contraseña. Comparte el enlace base manualmente solo si aceptas perder atribución de destinatario.

**La dirección ya es destinataria.** Busca la fila existente en minúsculas y reenvíala. dosya no añade variantes de mayúsculas.

**Sigue Pendiente tras una supuesta subida.** Confirma que usó esa URL exacta y obtuvo un comprobante de recepción. La URL base, una transferencia interrumpida o la URL de otro destinatario no marcan el correo previsto.

**Un destinatario quitado aún abre la página.** Es normal en una solicitud para quien posea el enlace. Añade o cambia contraseña, o revoca toda la solicitud para cerrarla al instante.

**La invitación nombra otro remitente o solicitud.** Pide al remitente de archivos que se detenga y verifique por un canal conocido antes de elegir archivos.

## Resultado esperado

El propietario ve cada dirección guardada, última hora de envío y estado de primera subida completada. Los detalles listan archivos reales y etiquetas de remitentes. La persona invitada puede enviar sin crear cuenta de dosya.

## Guías relacionadas

- [Crea una solicitud de archivos de cliente](/sharing/file-request)
- [Protege una solicitud con contraseña](/sharing/request-password)
- [Verifica una invitación antes de subir](/sharing/request-uploader-confirm-invite)
- [Sube mediante una solicitud](/sharing/request-upload)
- [Edita o revoca una solicitud](/sharing/manage-file-request)
