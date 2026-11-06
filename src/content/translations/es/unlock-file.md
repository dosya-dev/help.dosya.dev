---
{
  "articleId": "hc-unlock-file",
  "locale": "es",
  "revision": 1,
  "title": "Desbloquea un archivo protegido",
  "summary": "Abre un archivo en la nube con su contraseña actual, conoce el bloqueo tras cinco intentos fallidos y la concesión de acceso personal de una hora.",
  "category": "files",
  "articleSlug": "unlock-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14: apps/web/src/pages/files.tsx, apps/web/src/components/file-detail-panel.tsx, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/download-guard.ts y apps/api/src/pages/api/files/[id]/lock.ts. Verificados aviso y errores exactos, límite por instancia aislada de cinco solicitudes en 900 segundos, bloqueo persistente de 900 segundos tras el quinto fallo, token por usuario de 3.600 segundos, sustitución de tokens anteriores, controles de ocultación y ámbito de carpeta, y diferencia entre acceso temporal y quitar el bloqueo. Solo código local; no se introdujeron credenciales de producción.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "desbloquear archivo",
    "protección de archivos y carpetas",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "b51f124f9ded1a9261e0b30cde5ddf78a0913bfe639e9dcd7cdcb49796fee5cf"
}
---
Abrir un archivo con contraseña concede acceso temporal a tu cuenta; no quita ni debilita el bloqueo guardado. Además, el archivo debe ser visible, estar dentro de tu ámbito de carpeta y ser accesible según tu pertenencia al espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unlock-file-workflow-map-2026-10-14.webp" alt="Desbloqueo de archivo: abrir la fila bloqueada, introducir la contraseña, estados de error y token personal de una hora." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre el archivo previsto, envía una vez su contraseña actual y confirma que aparezca el visor o panel de detalles con tu concesión de acceso temporal. <a class="workflow-map-full" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Busca el archivo en **Archivos** y pulsa la fila, el nombre o la acción del visor. Con protección **Contraseña**, se abre **Archivo bloqueado** en vez de mostrar detalles o vista previa.
2. Confirma el nombre en **Introduce la contraseña para acceder a _nombre de archivo_** para no enviar un secreto válido a un archivo homónimo de otra carpeta.
3. Escribe la credencial actual en **Contraseña** y pulsa **Desbloquear**. Una solicitud de API vacía o solo con espacios devuelve `Password is required`.
4. Tras el éxito, continúa a la vista solicitada. dosya emite un token por usuario y archivo de 3.600 segundos y sustituye cualquier token anterior de esa cuenta y archivo.
5. Revisa las operaciones sensibles antes de ejecutarlas. El acceso temporal supera el control de contraseña; descargar, editar, compartir, mover y eliminar mantienen sus reglas de rol, bloqueo y carpetas superiores.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo de protección de archivo de dosya: Contraseña frente a los modos Desbloqueado y Solo lectura." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El acceso temporal con contraseña conserva el archivo en modo **Password**; solo los ajustes de bloqueo independientes permiten elegir **Unlocked** y quitar la protección. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La web recuerda el token emitido en la sesión actual de Archivos. Recargar o abrir otra sesión puede pedir contraseña antes de acabar la hora del servidor, porque el cliente ya no tiene el token. La caducidad hace que la siguiente solicitud protegida también exija contraseña. Otro miembro nunca recibe tu concesión de acceso.

Un error devuelve `Incorrect password` y vacía el campo. Antes de comprobar el estado guardado, cada entorno aislado de ejecución de Worker admite hasta cinco solicitudes por archivo e IP en 900 segundos. El límite local responde `Too many requests`, HTTP 429 y la cabecera `Retry-After`; no comparte su contador con otras instancias.

Las contraseñas erróneas aumentan aparte un contador persistente por archivo, sin importar la IP ni el tiempo transcurrido. La quinta activa 900 segundos de bloqueo y aún devuelve `Incorrect password`; solicitudes posteriores que alcanzan este control reciben `Too many attempts, try again later.` Una contraseña correcta, sustituirla o quitar el bloqueo reinicia el contador guardado.

`This file is not locked with a password` indica que el modo cambió antes del envío. `File not found` también puede proteger un archivo oculto o fuera del ámbito de carpeta de un miembro con acceso limitado a una carpeta. `Access denied` indica que falta la pertenencia al espacio de trabajo. Un fallo de conexión muestra **No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.** y conserva lo escrito para reintentar al recuperarla.

No confundas **Desbloquear** del menú con este aviso. Con **Bloquear archivos y carpetas**, el menú abre los ajustes y permite elegir **Quitar bloqueo** sin pedir la contraseña anterior. Quitar el modo afecta a todos y reevalúa enlaces y sincronización; introducir la contraseña solo afecta a la sesión temporal del miembro solicitante.

## Resultado esperado

Tu cuenta abre la vista del archivo solicitada; el modo sigue en **Contraseña** y los demás miembros siguen viendo el bloqueo. El acceso termina tras una hora o al perder el token del cliente, según cuál de las dos cosas deje primero sin autenticar la solicitud protegida.

## Guías relacionadas

- [Bloquea y oculta archivos](/files/lock-and-hide)
- [Políticas del espacio de trabajo](/workspaces/policies)
