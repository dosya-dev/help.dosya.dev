---
{
  "articleId": "hc-request-change-destination",
  "locale": "es",
  "revision": 1,
  "title": "Cambia la carpeta de destino de una solicitud de archivos",
  "summary": "Dirige futuras subidas a otra carpeta del espacio de trabajo sin mover archivos previos. Comprueba ámbito, bloqueo, permisos y visibilidad.",
  "category": "sharing",
  "articleSlug": "request-change-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts y apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. No se probó comportamiento en producción.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "cambiar destino de solicitud",
    "controles del propietario de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f287920da01bc4a058d8041deaae71e1124cba57b80d4f2ff712535d10c470"
}
---
Cambiar **Destino de subida** redirige archivos aceptados tras guardar. No mueve envíos almacenados: una solicitud puede tener antiguos en la carpeta previa y nuevos en otra.

<figure class="help-screenshot"><a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/request-change-destination-help-workflow-2026-10-14.webp" alt="Cambio de destino: editar solicitud, elegir carpeta, guardar y comprobar subida futura." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Cambia el destino de los envíos futuros y verifícalo con una subida inocua; los anteriores siguen en su ubicación original. <a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Disponibilidad y permisos

El selector de destino está en la web. Escritorio y móvil editan título y mensaje, pero no ofrecen control de destino.

Debes gestionar la solicitud y tener permiso **Subir archivos**. **Ver todos los enlaces compartidos** gestiona todas; **Ver enlaces compartidos propios**, solo si la creó el miembro con sesión. Propietarios y Administradores suelen tener acceso a todas; Miembros, a propias; Lectores no gestionan. El punto de conexión de destino no añade requisito de plan de pago.

Un miembro limitado a una carpeta solo elige carpetas activas, visibles y en su rama. Elegir raíz del espacio de trabajo apunta a la carpeta de referencia de su ámbito: no elude la restricción.

## Pasos

1. En la web, abre **Solicitudes de archivos** y localiza por título, estado y fecha de creación.
2. Pulsa **Editar** y **Destino de subida**.
3. Elige una carpeta nueva. Usa **Raíz (nivel superior del espacio de trabajo)** solo si ahí deben llegar futuros envíos; la raíz efectiva de un miembro limitado es su carpeta de referencia.
4. Confirma que esté activa, sea visible a tu rol y no tenga bloqueo completo. No la borres ni bloquees con solicitud abierta.
5. Pulsa **Guardar cambios**. El éxito muestra **Solicitud actualizada** y **Se han guardado tus cambios.**
6. Sube un archivo pequeño no confidencial por enlace existente. Encuéntralo en la carpeta nueva antes de pedir continuar.
7. Revisa la carpeta antigua para envíos previos. Muévelos a mano solo si retención y reglas de acceso lo permiten.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Lista para elegir solicitud activa exacta antes de redirigir próximos archivos aceptados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Identifica bien la fila antes de editar: el enlace público sigue funcionando al cambiar carpeta receptora. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Carpetas después de guardar

No cambian URL pública ni de destinatarios, título, mensaje, contraseña, caducidad, extensión, tamaño ni cantidad máxima de archivos. No avisa por correo. El remitente suele ver espacio de trabajo e instrucciones, no ruta interna de carpetas del propietario.

Si estaba activado **Guardar los archivos de cada persona en su propia carpeta**, crea futuras carpetas de remitente bajo el nuevo destino. No las combina con las de la ubicación anterior.

Subidas completadas siguen asociadas a archivos existentes del espacio de trabajo: el detalle del propietario puede listar ubicaciones de almacenamiento distintas. Puedes volver a la carpeta de destino anterior para futuros archivos, pero nunca revierte una subida completada.

## Resultado esperado

Conserva la URL pública y acepta el siguiente archivo válido en la carpeta nueva. Los antiguos siguen donde estaban; no avisa automáticamente a destinatarios del cambio interno de enrutamiento.

## Solución de problemas

**Falta selector.** Abre dosya en navegador web. Los editores de escritorio y móvil ofrecen **Editar título y mensaje**, sin elegir carpeta.

**Guardar devuelve «You don't have upload permission in this workspace.»** Pide permiso **Subir archivos** al administrador del espacio de trabajo o pide a un gestor autorizado que haga el cambio. Gestionar enlaces no basta para editar destino.

**Dice «Folder not found in workspace.»** Puede estar eliminada, en otro espacio de trabajo, oculta a tu rol o fuera de tu rama. Elige una carpeta visible en tu ámbito.

**API devuelve `folder_locked`.** El bloqueo completo impide nuevo contenido. Desbloquea la carpeta o elige un destino desbloqueado antes de otra subida.

**Una subida nueva sigue en carpeta de ubicación antigua.** Reabre **Editar solicitud** y confirma destino guardado y que terminó tras cambiar. Lo aceptado antes de guardar permanece donde estaba a propósito.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud de archivos](/sharing/manage-file-request)
