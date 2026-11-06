---
{
  "articleId": "hc-folder-link",
  "locale": "es",
  "revision": 1,
  "title": "Comparte una carpeta de la nube con un enlace",
  "summary": "Crea y prueba una URL de carpeta, con subcarpetas dinámicas, exclusión de ocultos y bloqueados, acceso de solo lectura y límites ZIP.",
  "category": "sharing",
  "articleSlug": "folder-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/folders/[id]/share.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/visibility.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/archive-entries.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/download-session.ts y pruebas específicas de carpetas compartidas. Se verificaron política de rol/rama, pertenencia dinámica, recuentos de exclusión, bloqueos y ocultación de raíz y descendientes, ausencia de efecto del desbloqueo personal, solo lectura, límites de 10.000 entradas y 5 GiB, 10 intentos ZIP por hora, cómputo de un uso por archivo comprimido y por sesión de vista previa, límites Free y procesos distintos de enlace y correo. La captura actual sigue siendo válida.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-share-disable-downloads",
    "hc-revoke-link",
    "hc-file-request"
  ],
  "keywords": [
    "compartir carpeta de la nube con enlace",
    "URL para compartir carpeta",
    "descargar ZIP de carpeta compartida",
    "enlace de carpeta de solo lectura",
    "compartir subcarpetas con seguridad",
    "entrega de carpeta en la nube"
  ],
  "sourceRevision": 4,
  "sourceHash": "0a8e505791c81482dfc709322f2a988969c19c29da6fd4a47150f4529e9db98e"
}
---
Un enlace de carpeta da una dirección para sus archivos y subcarpetas aptos. Es una vista actual, no una instantánea: puede mostrar añadidos posteriores y excluye descendientes ocultos o totalmente bloqueados al abrir o descargar.

## Antes de empezar

- Selecciona el espacio de trabajo previsto y acaba de subir el contenido de entrega.
- Usa una carpeta dedicada si puedes. Reutilizar una carpeta de trabajo puede exponer archivos aptos añadidos después de enviar la URL.
- Tu rol necesita el permiso **Crear enlaces para compartir** y acceso a la carpeta. Un miembro confinado solo puede compartir destinos de su rama asignada.
- Un enlace apunta a un árbol de carpeta. El diálogo no combina varias carpetas ni una carpeta con archivos elegidos aparte.
- Decide si la URL será pública, con contraseña, restringida a correos concretos o de solo lectura.

## Pasos

1. Abre **Archivos** y busca la carpeta desde su directorio superior. Usa el menú de su fila o tarjeta, o clic derecho, y elige **Compartir**.
2. Confirma el nombre mostrado. El diálogo abre en **Por correo**. Elige **Mediante enlace** si cualquiera con la dirección puede abrirla.
3. Revisa **Caduca en**. Elige **1 hora**, **24 horas**, **7 días**, **30 días**, **90 días**, **Fecha personalizada…** o **Nunca**. Los máximos del espacio de trabajo y de Free pueden acortar el resultado guardado.
4. Amplía **Opciones avanzadas** según necesites:
   - **Contraseña (opcional)** exige al menos ocho caracteres.
   - **Solo lectura.** permite explorar y previsualizar contenido apto, sin ZIP de carpeta ni descarga normal de archivos.
   - **Eliminar los metadatos de las fotos.** quita ubicación, cámara y fecha de captura de las fotos entregadas, sin alterar originales.
   - **Límite de descargas (opcional)** acepta un entero de 1 a 10.000. Un ZIP correcto de **Descargar todo** consume un uso, no uno por archivo. Abrir una vista previa apta también consume un uso en su primera sesión de bytes, incluso en Solo lectura. Las lecturas Range posteriores de ese archivo reutilizan ese uso dentro de la sesión firmada de una hora.
5. Lee las exclusiones. El aviso cuenta los elementos ocultos o totalmente bloqueados que no se compartirán, cada uno una vez, sin expandir una carpeta excluida a todos sus descendientes.
6. Completa la entrega elegida:
   - En **Mediante enlace**, pulsa **Generar enlace**, espera **Enlace para compartir creado**, guarda la dirección con el icono de copia y elige **Listo**.
   - En **Por correo**, añade hasta 50 direcciones, decide si mantienes **Solo estas personas pueden abrirlo.** y pulsa **Enviar**. Lee el número enviado y la lista de direcciones fallidas. El diálogo se restablece y cierra sin mostrar una URL generada.
7. Abre **Compartido → Míos** y elige la fila de carpeta guardada. Usa sus ajustes y URL para la comprobación del propietario. Los destinatarios ya recibieron sus invitaciones.
8. Abre la dirección en privado, recorre cada subcarpeta prevista, confirma la ausencia de ramas protegidas y supera la contraseña o código del correo invitado si se configuraron.
9. Si se permite descargar, descarga un archivo representativo. Usa **Descargar todo** solo si es aceptable consumir un uso configurado y transferir los bytes del archivo comprimido. Con límite de un uso, no abras vista previa ni ZIP al probar: amplía el límite para la prueba o reserva la única sesión de bytes al destinatario.
10. En **Mediante enlace**, entrega la dirección verificada manualmente y, si puedes, envía aparte la contraseña. En **Por correo**, corrige las direcciones fallidas y reintenta; no esperes el resultado de copiar y pulsar Listo.

<figure class="help-screenshot">
  <a href="/screenshots/folder-share-2026-10-10.webp">
    <img src="/screenshots/folder-share-2026-10-10.webp" alt="Diálogo Share de la carpeta Client delivery con By link elegido, aviso de un elemento oculto o bloqueado excluido y Generate link disponible." width="454" height="442" loading="lazy" decoding="async" />
  </a>
  <figcaption>Esta entrega de carpeta omite un descendiente protegido. Revisa el recuento antes de <strong>Generar enlace</strong> y verifica el árbol resultante en privado. <a href="/screenshots/folder-share-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La URL probada abre el árbol de carpetas actual previsto, omite cada descendiente protegido indicado y ofrece solo vistas previas o descargas permitidas por los ajustes del enlace y del destino. El destinatario no se une al espacio de trabajo.

## Qué reciben los destinatarios

La página pública lista descendientes aptos sin añadir al visitante como miembro del espacio de trabajo. El contenido apto nuevo bajo la raíz compartida puede aparecer en la misma URL activa. Renombrados y movimientos internos se reflejan al resolver de nuevo la carpeta actual.

No se entregan normalmente estos elementos:

- Carpetas y archivos ocultos, incluida la rama bajo una carpeta oculta excluida.
- Elementos en **Contraseña**, incluidos descendientes protegidos por una antecesora con bloqueo completo.
- Elementos eliminados del árbol actual del espacio de trabajo.
- Descargas normales de un descendiente en **Solo lectura**. Puede previsualizarse, pero se omite del archivo comprimido ZIP.

Si la raíz compartida se oculta al creador del enlace o pasa a **Contraseña**, toda la URL deja de estar disponible. Quitar ese estado puede restaurar un enlace no revocado ni caducado. El desbloqueo temporal de una hora de un miembro no restaura el acceso público: los accesos personales no viajan con la URL.

## Límites ZIP de carpeta

**Descargar todo** transmite un ZIP con los descendientes que el enlace pueda exponer en ese momento.

- Máximo de entradas del archivo comprimido: 10.000.
- Tamaño total máximo de origen: 5 GiB.
- Intentos: 10 solicitudes ZIP de carpeta por hora para el mismo enlace e IP del cliente.
- Sin contenido apto: **There is nothing in this folder to download**.
- Demasiadas entradas: **Too many files to archive at once (max 10000)**.
- Exceso de tamaño: **Archive too large (max 5 GiB)**.
- Carpeta de solo lectura: **This folder is view-only. Downloads are not allowed.**

Antes de transmitir se contrasta todo el tamaño de origen del archivo comprimido con la cuota diaria de transferencia pública del propietario Free. Las cuentas Free reciben 10 GiB por día UTC entre todos sus enlaces públicos. El límite de descargas configurado consume un uso por ZIP completo. Un rechazo que no empieza no es una entrega correcta. Listar la carpeta no consume uso de bytes; abrir una vista previa apta sí.

Divide una carpeta que supere un límite del archivo comprimido o permite descargar archivos aptos por separado si la política lo permite. Poder explorar un árbol grande no garantiza que quepa en un ZIP.

## Reglas de plan, política y acceso

- Un creador Free puede tener cinco enlaces activos y cada uno dura hasta siete días. Revocados y caducados liberan un puesto.
- Los ajustes del espacio de trabajo pueden desactivar compartir, exigir contraseña o fijar caducidad predeterminada o un máximo menor.
- **Mediante enlace** es público para cualquiera con la URL. **Por correo** con **Solo estas personas pueden abrirlo.** exige un código de un solo uso enviado a cada correo invitado.
- Compartir una carpeta fuera del ámbito devuelve **This folder is outside the folder you're confined to**.
- Una raíz oculta devuelve **Folder not found**. Una antecesora bloqueada devuelve **This folder is inside a locked folder and cannot be shared**; una raíz bloqueada, **This folder is fully locked and cannot be shared**.
- Desbloquearla para tu sesión no supera ninguno de los controles de bloqueo del enlace público.

## Revocación y cambios posteriores en la carpeta

Abre **Compartido → Míos** y revoca la fila exacta del enlace cuando deba cesar la entrega. La revocación es inmediata e irreversible para ese token. No borra la carpeta, no quita otras URL que apunten a ella ni recupera ZIP descargados.

Mover la carpeta compartida fuera del destino resoluble del enlace o borrarla deja la entrega inaccesible. Añadir contenido puede exponerlo automáticamente. Revoca el enlace antes de reutilizar la carpeta para otro trabajo.

## Solución de problemas

**Generar enlace informa de carpeta bloqueada.** Un bloqueo completo configurado en la raíz o una antecesora impide acceso público persistente. Desbloquear para ti no lo anula. Pide al propietario autorizado cambiar el bloqueo o compartir otra copia de entrega aprobada.

**El destinatario ve menos descendientes que el propietario.** Compara su vista privada con ajustes de ocultación y bloqueo. El aviso previo cuenta los elementos protegidos excluidos, pero no revela sus nombres al visitante público.

**No aparece Descargar todo.** Revisa primero **Solo lectura**. Una regla de solo lectura del destino también puede bloquear un archivo aunque el enlace de carpeta permita descargar.

**El ZIP falla, pero los archivos individuales abren.** Compara el error exacto con los límites anteriores: 10.000 entradas, 5 GiB, intentos por hora, descargas del enlace o transferencia Free. No repitas un rechazo de tamaño: divide la entrega.

**Apareció un archivo nuevo inesperado.** Los enlaces de carpeta resuelven el contenido dinámicamente. Mueve lo ajeno fuera de la raíz compartida o revoca la URL y crea una carpeta dedicada.

## Preguntas frecuentes

### ¿Puedo compartir solo algunos archivos de una carpeta?

Usa un enlace de varios archivos para hasta 100 archivos seleccionados o coloca el conjunto previsto en una carpeta dedicada. Una URL de carpeta representa su árbol actual apto.

### ¿Puedo restringir la carpeta a correos concretos?

Sí. Elige **Por correo**, añade hasta 50 destinatarios y mantén **Solo estas personas pueden abrirlo.** Cada persona prueba el acceso con un código enviado por correo.

### ¿Revocar el enlace borra su carpeta?

No. Solo deja de funcionar ese token público. La carpeta y su acceso desde el espacio de trabajo se mantienen hasta cambiarlos aparte.

## Guías relacionadas

- [Crea un enlace seguro para compartir](/sharing/create-link)
- [Añade contraseña a un enlace](/sharing/password-link)
- [Desactiva descargas de carpeta](/sharing/share-disable-downloads)
- [Revoca una URL de carpeta](/sharing/revoke-link)
- [Recoge archivos con una solicitud de carpeta](/sharing/file-request)
