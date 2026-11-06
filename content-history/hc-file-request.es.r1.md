---
{
  "articleId": "hc-file-request",
  "locale": "es",
  "revision": 1,
  "title": "Crea una solicitud de subida de archivos para un cliente",
  "summary": "Crea la solicitud de subida, elige destino y límites, prueba la página pública y verifica cada archivo recibido en tu espacio de trabajo.",
  "category": "sharing",
  "articleSlug": "file-request",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 2026-10-14 con apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/lib/upload-request/title-folder.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/files.purge.unit.test.ts, rutas multiparte, src/pages/upload-request/[token].astro y pruebas de solicitudes. Confirmados etiquetas de propietario/invitado, roles, enlace/correo, invitaciones a 100 direcciones, carpetas por remitente activadas por defecto, carpetas por título, destino, contraseña, caducidad, límites de solicitud/espacio de trabajo, errores públicos, comprobantes, retirada pública definitiva y revocación irreversible. Capturas de flujo completo inspeccionadas y vigentes. Corrección concreta del flujo de invitado el 2026-10-26 con src/pages/upload-request/[token].astro (identidad, addFiles, preflight, showClosed y comprobantes), apps/api/src/pages/api/upload-request/[token]/files.ts y guía actual de subida. Aceptados empiezan al añadirlos; identidad opcional va antes, se confirma por comprobante fechado y se reconocen envíos anteriores por navegador o token. Quitadas capturas obsoletas de selección/Received; inspeccionada y reutilizada ilustración del 2026-10-12 solo para estado de comprobante coincidente. Corregidos rechazos web/servidor y consejo de plaza de prueba. Fecha lastReviewed completa sin cambios. Sin solicitudes ni subidas reales.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-recipients",
    "hc-request-manage",
    "hc-create-link"
  ],
  "keywords": [
    "crear solicitud de subida de archivos para cliente",
    "recibir archivos sin cuenta",
    "enlace de subida de cliente",
    "solicitud de archivos en la nube",
    "recoger documentos de clientes",
    "carpeta de destino de solicitud de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d457e1879b513448645663fb48f1a2b81d60191c044fd89389e0340968fbefc3"
}
---
Una solicitud de archivos permite al cliente subir a un destino que controlas sin unirse al espacio de trabajo. En **Solicitudes de archivos**, pulsa **Nueva solicitud**, elige **Mediante enlace** o **Por correo**, fija reglas y prueba la página del destinatario antes de una entrega importante.

Un enlace para compartir envía archivos hacia fuera. Usa [Crea un enlace para compartir](/sharing/create-link) si ya están en el espacio de trabajo y deben abrirlos.

## Antes de empezar

- Elige el espacio de trabajo que recibirá los archivos. Crear exige **Subir archivos**: la URL delega ese permiso a alguien externo.
- Elige una carpeta de destino activa y visible en tu rama permitida. **Contraseña** con bloqueo completo configurado en ella o una carpeta superior impide subidas públicas aunque lo desbloquearas por una hora.
- Comprueba almacenamiento restante del plan de la cuenta propietaria y máximo total del espacio de trabajo. No hay cuota aparte: los bytes aceptados consumen la asignación ordinaria.
- Decide URL pública de acceso por posesión o invitaciones por correo. **Mediante enlace** no exige cuenta; **Por correo** registra y envía hasta 100 direcciones válidas por solicitud.
- Prepara una muestra inocua. El éxito consume almacenamiento y una plaza de **Máx. archivos**. Deja margen para prueba y entrega: borrar como propietario no devuelve plaza.

## Pasos

### Crea la solicitud

1. Abre **Solicitudes de archivos** y pulsa **Nueva solicitud**. En vacío, **Crear una solicitud** abre el mismo diálogo **Solicitar archivos**.
2. Elige la pestaña de **Solicitar archivos** según la entrega:
   - **Mediante enlace**: una URL para copiar y distribuir.
   - **Por correo**: exige al menos una dirección en **Direcciones de correo** y envía una invitación. Divide listas mayores de 100 entre solicitudes.
3. Completa **Título (opcional)** y **Mensaje (opcional)** con documentos, nombres y plazo exactos. No pongas credenciales de cuenta.
4. Añade **Contraseña (opcional)** si necesita un secreto compartido: al menos ocho caracteres tras recortar espacios.
5. Fija **Caduca**: **Nunca**, **1 día**, **7 días**, **30 días** o **90 días**. Empieza en **7 días**. Caducar cierra nuevas subidas, no borra los archivos recibidos.
6. Elige **Destino de subida**. **Raíz (nivel superior del espacio de trabajo)** es la raíz del espacio de trabajo para un miembro sin restricción y la carpeta de referencia asignada para un rol limitado a una carpeta.
7. Revisa **Guardar los archivos de cada persona en su propia carpeta**, activado por defecto:
   - Con título crea carpeta nueva de ese nombre en destino, con sufijo como «(2)» si hace falta.
   - Cada navegador recibe carpeta hija nombrada, por orden, con nombre introducido, correo invitado asociado a su URL, correo escrito, nombre de carpeta soltada o referencia de invitado de seis caracteres.
   - Desactivado sitúa rutas bajo destino. El editor web actual no cambia esta opción: crea otra solicitud para cambiar organización.
8. Despliega **Opciones avanzadas** para afinar reglas:
   - **Extensiones permitidas**: lista con comas como `.pdf, .docx, .jpg`. El navegador rechaza extensiones ausentes o no permitidas. Comprueba nombre, no contenido.
   - **Tamaño máximo de archivo (MB)**: máximo por archivo, no por envío.
   - **Máx. archivos**: aceptados de todos los remitentes. Intentos simultáneos reservan plazas atómicamente para no superar el máximo al competir por la última.
9. En **Mediante enlace**, pulsa **Generar enlace**, guarda la URL de **Enlace de la solicitud** y pulsa **Listo**. En **Por correo**, pulsa **Enviar solicitud** y espera **Solicitud enviada**.

<figure class="help-screenshot">
  <a href="/screenshots/request-settings-2026-10-10.webp">
    <img src="/screenshots/request-settings-2026-10-10.webp" alt="Diálogo Solicitar archivos con Mediante enlace, destino de subida Raíz del espacio de trabajo y Generar enlace." width="454" height="604" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elige <strong>Mediante enlace</strong>, confirma dónde llegarán los archivos y revisa reglas antes de <strong>Generar enlace</strong>. <a href="/screenshots/request-settings-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-created-2026-10-10.webp">
    <img src="/screenshots/request-created-2026-10-10.webp" alt="Solicitud de archivos creada con Enlace de la solicitud, Copiar y Listo." width="454" height="298" loading="lazy" decoding="async" />
  </a>
  <figcaption>Guarda URL completa con <strong>Copiar</strong>; <strong>Listo</strong> cierra tras conservarla. <a href="/screenshots/request-created-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

### Prueba la página pública de subida

1. Pega la URL en una ventana privada y contrasta espacio de trabajo, título, mensaje, plazo y plazas con formulario del propietario.
2. Si pide contraseña, pon la de solicitud y pulsa **Unlock**. Concede 30 minutos para esa solicitud; no es contraseña de cuenta.
3. Antes de añadir, rellena opcionalmente **Your name (optional)** y, si aparece, **Your email (optional)**. Organizan entregas, no verifican identidad.
4. Revisa nombre, contenido y tamaño de muestra en tu dispositivo. Para archivo o carpeta, usa **Browse files**, **Choose a folder** o **Drop files here**. En táctiles puede haber **Photo library**, **Take a photo** y **Browse files**. Añadir, soltar o pegar archivos aceptados inicia su subida automática, sin botón Upload aparte.
5. Vigila **This transfer**. Las filas activas muestran bytes y porcentaje; las rechazadas, el motivo. Pendiente o rechazada tiene **Remove**; activa, **Cancel**. Puede haber empezado: cancelar no prueba que no llegara archivo al servidor.
6. Mantén la página abierta hasta ver el comprobante verde: el solicitante **has this file** o **has these _N_ files**. Guarda tamaño recibido, fecha y hora locales y referencia. Nombre en cola o porcentaje no confirman entrega.
7. Si caduca acceso durante transferencia, vuelve a poner contraseña en **Your access timed out** y pulsa **Unlock and continue**. Para otros fallos, lee mensaje y sigue [guía de remitente](/sharing/request-upload) antes de reintentar. Si es incierto, revisa envíos anteriores y destino del propietario antes de añadir el mismo archivo.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp">
    <img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Comprobante con solicitante, tamaño recibido, hora y referencia; encima, un archivo rechazado aparte." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>El comprobante verde confirma entrega aceptada. Puede quedar fila rechazada encima: comprueba qué archivos llegaron antes de dar todo el lote por completado. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

### Confirma lo recibido

1. Vuelve a **Solicitudes de archivos** y abre los detalles. Recarga la pestaña abierta.
2. Contrasta nombres y tamaños previstos con filas recibidas. Identifica entrega por total de bytes, hora y referencia del comprobante: no lista cada nombre.
3. Abre **Archivos** e inspecciona el destino. Con carpetas por remitente, sigue carpeta de título y remitente; no esperes archivo justo en nivel elegido.
4. Confirma la recepción al cliente solo cuando ambos estéis de acuerdo sobre el elemento recibido. Volver a envíos se reconoce por cookie o invitación personal: ninguno hace de un nombre escrito prueba de identidad.

<figure class="help-screenshot">
  <a href="/screenshots/request-owner-receipt-2026-10-10.webp">
    <img src="/screenshots/request-owner-receipt-2026-10-10.webp" alt="Detalle del propietario con subida completada client-example.txt, tamaño e información de envío." width="1160" height="720" loading="lazy" decoding="async" />
  </a>
  <figcaption>El propietario confirma entrega en tabla de archivos subidos y luego comprueba ese archivo en carpeta de destino. <a href="/screenshots/request-owner-receipt-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El cliente ve un comprobante fechado; el propietario, el mismo nombre y los bytes en los detalles, y el archivo está bajo la estructura de destino elegida. La subida consume almacenamiento ordinario sin hacer miembro del espacio de trabajo al cliente.

## Límites y rechazos exactos

Se aplican reglas de solicitud y límites de almacenamiento del plan del propietario y del espacio de trabajo. Prevalece el más estricto.

<div class="help-table" role="region" aria-label="File request limits and responses; scroll horizontally on narrow screens" tabindex="0">

| Condición | Respuesta del navegador o subida |
| --- | --- |
| Cerrada | **This request was closed** |
| Pasó plazo | **This request has expired** |
| Cantidad agotada | **This request has reached its file limit.** |
| Supera tamaño de archivo | **File is too large. Maximum size is N.N MB** |
| Extensión rechazada | Navegador: **.ext is not accepted here - send …**; al subir: **File type .ext is not allowed. Accepted: …** |
| Sin extensión con filtro | **This file has no extension, so its type cannot be checked** |
| Destino recibe bloqueo completo | **This upload request can no longer accept files.** |
| Sin almacenamiento del espacio de trabajo | Rechazo de cuota: propietario debe liberar capacidad o cambiar plan |

</div>

El navegador comprueba antes de empezar; el servidor vuelve a comprobar las reglas vigentes durante la subida. Otro cliente puede gastar una plaza o capacidad de almacenamiento tras cargar esta página.

Los campos vacíos no fijan límites propios de extensión, tamaño por archivo ni cantidad de archivos. El almacenamiento asignado a la cuenta propietaria y el máximo total del espacio de trabajo aún pueden impedir que se añadan más bytes. **Nunca** solo elimina el plazo; no crea almacenamiento.

## Gestiona o finaliza la recogida

El detalle ofrece **Copiar enlace**, **Editar**, **Destinatarios**, tabla de archivos recibidos y **Revocar** si está activa. Editar reglas no revalida subidas completas. Cambiar el destino no mueve los archivos anteriores.

Revocar es irreversible y detiene futuras llamadas simples y multiparte. Avisa a destinatarios registrados, pero conserva archivos completados del espacio de trabajo y registro del propietario. Usa [Edita o cierra una solicitud](/sharing/manage-file-request) antes de borrar material conservado.

## Solución de problemas

**No se crea en una carpeta.** Confirma que el destino exista, esté en tu rama y sea visible a tu rol. Oculta parece ausente. Bloqueo completo configurado devuelve `folder_locked`; ignora desbloqueo personal a propósito porque la URL pública dura más.

**No llega invitación.** Puede existir la solicitud aunque falle la entrega tras crearla. Copia la URL de **Solicitudes de archivos**, verifica correo y reenvía con controles de destinatarios para no duplicar recogida.

**Ve nombre sin comprobante.** Los archivos aceptados empiezan solos. Pídele que mantenga la página abierta y lea el progreso o el rechazo. Nombre en **This transfer** no confirma. Si se cortó la conexión con resultado incierto, revisa detalle y destino antes de repetir para no duplicar.

**El cliente ve falta de almacenamiento.** Solo un miembro puede liberar capacidad, aumentar el máximo del espacio de trabajo o cambiar el plan del propietario. No se resuelve iniciando sesión ni cambiando navegador.

**Se paró subida grande tras revocar, caducar o bloquear destino.** Se comprueban durante transferencia multiparte. Reabre con caducidad futura si procede o crea otra tras resolver bloqueo configurado. Un token revocado no vuelve.

## Preguntas frecuentes

### ¿Necesita cuenta de dosya el cliente?

No. La URL pública autoriza subida según contraseña, plazo, destino y reglas de archivo.

### ¿Es privada una solicitud de archivos enviada por correo?

La invitación puede identificar al destinatario registrado, pero cualquiera con la URL simple llega a la página pública salvo contraseña. Comparte direcciones confidenciales con cuidado.

### ¿Puede el remitente quitar un archivo enviado?

La página puede mostrar **Remove** al mismo visitante mientras siga utilizable. Confirmar purga definitivamente archivo, versiones, enlaces y objetos almacenados que referencian. No pasa por **Eliminado**: ni remitente ni propietario lo recuperan desde Papelera. **Eliminar** como propietario en **Archivos** es distinto: aparece en **Eliminado** y sigue retención del espacio de trabajo hasta purgarse.

## Guías relacionadas

- [Sube archivos mediante una solicitud](/sharing/request-upload)
- [Fija límites de solicitud de archivos](/sharing/request-limits)
- [Invita y sigue envíos](/sharing/request-recipients)
- [Edita o cierra la solicitud](/sharing/manage-file-request)
- [Resuelve un envío rechazado](/sharing/troubleshoot-file-request)
