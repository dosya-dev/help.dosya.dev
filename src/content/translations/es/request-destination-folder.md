---
{
  "articleId": "hc-request-destination-folder",
  "locale": "es",
  "revision": 1,
  "title": "Elige el destino de los archivos solicitados",
  "summary": "Elige dónde llegan los archivos, entiende la raíz y las carpetas por remitente y verifica el destino con seguridad antes de invitar a personas externas.",
  "category": "sharing",
  "articleSlug": "request-destination-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts y apps/api/src/lib/upload-request/guard.ts. No se probó comportamiento en producción.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "carpeta de destino de solicitud",
    "gestión de solicitudes de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e48bb384b61edb7dd249eb84de53c966da53df8972fac4aca0c9eab64714ff"
}
---
**Destino de subida** determina dónde se guarda cada envío aceptado. Decídelo antes de distribuir el enlace: cambiar carpeta después solo afecta a subidas futuras.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" alt="Mapa claro y oscuro: elegir destino de subida, decidir carpetas por remitente y confirmar un archivo de prueba." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fija ubicación de almacenamiento y estructura de carpetas antes de enviar invitaciones desde el espacio de trabajo. Comprueba la ruta con un envío controlado. <a class="workflow-map-full" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de elegir

La creación web tiene un selector de carpeta. El escritorio y el móvil no: usan la raíz efectiva del espacio de trabajo. Usa la web si necesitas una carpeta receptora concreta.

Crear exige **Subir archivos** en el espacio de trabajo actual. Para un miembro con restricción de carpetas, la raíz efectiva es la carpeta de referencia asignada y todo destino debe estar en su rama. Debe estar activo, visible y admitir escritura: el bloqueo completo impide crear la solicitud. El punto de conexión de creación no exige plan de pago.

La web activa **Guardar los archivos de cada persona en su propia carpeta** por defecto. Así separa remitentes bajo el destino. Desactívalo solo para que todos los archivos compartan carpeta.

## Pasos

1. En la web, abre **Solicitudes de archivos** y elige **Nueva solicitud**.
2. Elige **Por correo** para invitar o **Mediante enlace** para copiar URL pública.
3. Introduce **Título (opcional)** y **Mensaje (opcional)**. Un título claro ayuda a reconocer la carpeta resultante.
4. Abre **Destino de subida** y elige la carpeta activa prevista. Vacío muestra **Raíz (nivel superior del espacio de trabajo)**; el miembro limitado sigue en su carpeta de referencia.
5. Decide si mantener **Guardar los archivos de cada persona en su propia carpeta**. Agrupa los archivos de cada remitente bajo la ubicación de solicitud.
6. Configura **Caduca**, **Contraseña (opcional)** y **Opciones avanzadas**, como **Extensiones permitidas**, **Tamaño máximo de archivo (MB)** o **Máx. archivos**.
7. Completa. Correo exige al menos una dirección válida y acepta como máximo las primeras 100 enviadas; enlace devuelve URL para compartir.
8. Antes de difundir, sube un archivo inocuo por la página pública y confirma la carpeta exacta en el almacenamiento del espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Panel de destinatarios de solicitud de archivos tras configurar destino para confirmar correos invitados y subida pendiente." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Tras probar destino de almacenamiento, este panel confirma qué invitaciones pertenecen a la solicitud configurada. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo crea las carpetas dosya

Con carpetas por remitente y título, crea primero una carpeta con ese título bajo el destino y la guarda como ubicación receptora. Dentro crea las individuales. Sin título, van directamente bajo el destino elegido.

Para construir la ruta, la página puede usar identidad verificada de destinatario, nombre o correo introducido, nombre de carpeta soltada o etiqueta de invitado generada. Normaliza nombres antes de escribirlos en el almacenamiento. El remitente ve el espacio de trabajo y la solicitud, pero no puede explorar el árbol interno del propietario.

No necesita cuenta de dosya. Los archivos aceptados pasan a ser datos del espacio de trabajo visibles a miembros autorizados según ámbito de carpetas y ocultos. Consumen su cuota de almacenamiento.

## Resultado esperado

Se acepta una subida de prueba una vez, aparece bajo el destino activo y respeta carpeta común o por remitente. Las invitaciones siguen la misma política confirmada al configurar.

## Solución de problemas

**Dice «You don't have upload permission in this workspace.»** Usa en el espacio de trabajo un rol con **Subir archivos** o pide al administrador que cree la solicitud.

**Dice «Destination folder not found.»** Vuelve a abrir el selector: la carpeta puede estar borrada, oculta, en otro espacio de trabajo o fuera del ámbito del miembro.

**Devuelve «folder_locked.»** El bloqueo completo impide añadir archivos o carpetas bajo ese destino. Elige otra ubicación o pide desbloquear a un miembro autorizado.

**No puede crear carpeta con título.** La API dice **Could not create the “Title” folder for this request** si falla crear la carpeta de solicitud con carpetas por remitente. Revisa nombre, escritura, estado y cuota del espacio de trabajo antes de reintentar.

**Abre, pero fallan subidas después.** El destino puede bloquearse o llenarse el espacio de trabajo tras crear. Ante bloqueo posterior puede decir **This upload request can no longer accept files.**. Elige un destino disponible o libera almacenamiento antes de reintentarlo.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud de archivos](/sharing/manage-file-request)
