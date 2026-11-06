---
{
  "articleId": "hc-webdav-remount-safely",
  "locale": "es",
  "revision": 1,
  "title": "Desmonta y reconecta WebDAV de forma segura",
  "summary": "Termina las escrituras WebDAV activas, desmonta la unidad de dosya desde el cliente o sistema operativo y reconecta sin duplicar montajes ni perder datos.",
  "category": "integrations",
  "articleSlug": "webdav-remount-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/listing-cache.ts y apps/api/src/pages/webdav/[...path].ts. No se desmontó ninguna unidad del sistema operativo en producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "volver a montar WebDAV con seguridad",
    "fiabilidad de conexión WebDAV",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9fa84c2cd7d1e3a4759cc401794e1d025839795cc2b90cba433606dc59d1802f"
}
---
Desmontar mientras el cliente envía bytes PUT puede dejar a la aplicación local sin saber si se confirmó la escritura. dosya valida Content-Length declarado, suma de comprobación opcional, cuota, política, bloqueos y condiciones previas antes de registrar el archivo o versión final. Espera a la respuesta de finalización y verifica primero el destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" alt="Cuatro pasos: pausa la sincronización y cierra los archivos montados, verifica las escrituras completas, desmonta con normalidad y reconecta una vez al espacio de trabajo verificado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: pausa la sincronización y cierra los archivos montados, verifica las escrituras completas, desmonta con normalidad y reconecta una vez al espacio de trabajo verificado. <a class="workflow-map-full" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Volver a montar cambia la conexión del cliente, no el contenido de dosya. Sirve para limpiar el estado local de listados o sustituir un punto de conexión. No repara claves revocadas, rechazos de rol, claves fijadas a otro espacio de trabajo, bloqueos ni subidas fallidas.

## Pasos

1. Pausa las tareas de sincronización y deja de añadir trabajo a la unidad. Cierra los documentos abiertos desde ella para impedir que sus aplicaciones guarden en segundo plano mientras desmontas.
2. Espera a que subidas y descargas dejen de estar activas, pendientes, reintentándose o en conflicto. Antes de seguir, verifica las escrituras recientes en **Archivos** de dosya por espacio de trabajo, carpeta, nombre y tamaño exactos.
3. Anota el punto de conexión etiquetado del montaje y el correo de la cuenta. No copies la clave de API que usas como contraseña en las notas. Confirma que el ID `ws_…` es el espacio de trabajo al que quieres reconectar.
4. Usa la acción normal **Disconnect**, **Eject** o **Unmount** del cliente WebDAV o sistema operativo. No fuerces el cierre del cliente salvo que su recuperación indique que la conexión ya está cerrada.
5. Confirma que desaparece la unidad anterior y ningún proceso indica transferencias activas. Si el sistema dice que está ocupada, localiza el archivo o proceso abierto en vez de forzar la retirada.
6. Reconecta una vez con el punto de conexión verificado y la clave actual. Abre **All** o la raíz limitada y comprueba un archivo conocido y el escrito recientemente. Elimina conexiones guardadas duplicadas cuando el montaje correcto sea estable.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Vista general de WebDAV de dosya: título de unidad de red, dirección de montaje etiquetada y etapa Browse usada tras reconectar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vista general de WebDAV de dosya: título de unidad de red, dirección de montaje etiquetada y etapa Browse usada tras reconectar. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si reconectar devuelve 401, borra o sustituye las credenciales Basic obsoletas. Un 403 identifica restricciones de clave, condición, espacio de trabajo, pertenencia, rol o vista inteligente. Un 423 indica contenido protegido. Un listado obsoleto puede necesitar una actualización y una espera de hasta 60 segundos para que caduque la caché del servidor.

Si el resultado de una subida era incierto antes de desmontar, revisa versiones y tamaño en bytes antes de repetirla. Repetir un PUT con un nombre existente puede crear otra versión actual. Conserva el origen local hasta conocer el estado del servidor.

## Resultado esperado

La unidad anterior queda desconectada sin accesos abiertos. Una única conexión de montaje verificada da acceso al espacio de trabajo deseado. Los archivos conocidos y las escrituras recientes completadas aparecen en sus rutas esperadas. No se repitió ninguna escritura para adivinar si se había guardado.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Resuelve errores de bloqueo y permisos WebDAV](/integrations/webdav-lock-permission-errors)
