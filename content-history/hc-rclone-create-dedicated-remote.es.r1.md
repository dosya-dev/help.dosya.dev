---
{
  "articleId": "hc-rclone-create-dedicated-remote",
  "locale": "es",
  "revision": 1,
  "title": "Crea una conexión remota dedicada en rclone",
  "summary": "Crea una conexión remota WebDAV de rclone para una tarea, con una clave limitada por protocolo y espacio de trabajo. Verifica la raíz sin exponer el secreto guardado.",
  "category": "integrations",
  "articleSlug": "rclone-create-dedicated-remote",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/help/src/content/articles/rclone-copy.md, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/lib/webdav/auth.ts y apps/api/src/pages/webdav/[...path].ts. No se probó en producción «Crea una conexión remota dedicada en rclone». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "crear conexión remota dedicada en rclone",
    "Detalles de automatización con rclone",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "05ff2fbf8cd8a10eca540926e750811fe9b0fef1cf4e628d2f34313354291944"
}
---
Crea una conexión remota WebDAV por tarea desatendida o límite de confianza. Un nombre descriptivo y una clave de API limitada por protocolo y espacio de trabajo permiten revisar el destino efectivo sin compartir una credencial amplia.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" alt="Cuatro pasos: crea una clave dedicada, copia la URL WebDAV, configura vendor other con usuario y contraseña oculta, y lista la raíz de la conexión remota." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: crea una clave dedicada, copia la URL WebDAV, configura vendor other con usuario y contraseña oculta, y lista la raíz de la conexión remota. <a class="workflow-map-full" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Perfil → Claves API** de dosya, crea una clave con etiqueta que identifique el equipo y la tarea. Elige **Solo lectura** para recuperar datos o **Acceso completo** si la tarea sube, mueve o borra.
2. En **Restricciones y caducidad**, permite **WebDAV**, fija el espacio de trabajo deseado y añade caducidad si prevés renovar la clave. Guarda la clave completa una vez.
3. Abre **Integraciones → WebDAV** de ese espacio de trabajo. Copia la dirección HTTPS completa de montaje, con la ruta, los caracteres codificados y la barra final.
4. Ejecuta `rclone config`, elige **New remote** y usa un nombre único, como `dosya-archive`. Selecciona `webdav`, vendor `other`, la URL copiada, el correo del propietario de la clave y la clave de API en el campo de contraseña oculto.
5. Deja **Bearer token** vacío, rechaza cambios avanzados en la primera prueba y guarda la conexión remota. Ejecuta `rclone config redacted dosya-archive` antes de compartir diagnósticos.
6. Ejecuta `rclone lsf dosya-archive:`. Una raíz normal lista **All**, **Documents**, **Videos**, **Images**, **Shared** y **Deleted**; una clave limitada a una carpeta muestra directamente la carpeta permitida.

La ofuscación de contraseñas de rclone en su configuración es reversible; no es cifrado. Restringe el archivo a la cuenta que ejecuta la tarea. Nunca pegues una clave sin ocultar en registros ni argumentos de comandos.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referencia de «Crea una conexión remota dedicada en rclone»: vista general de rclone de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Crea una conexión remota dedicada en rclone»: vista general de rclone de dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La conexión remota solo lista el contenido de dosya al que debe acceder y usa el correo del propietario de la clave dedicada. Ninguna operación supera su ámbito, protocolos, fijación de espacio de trabajo o carpeta ni permisos de pertenencia.

`401 Unauthorized` apunta al par de correo y clave, a la caducidad o a la revocación. **This API key is not permitted to use WebDAV** y **This role is not permitted to use WebDAV** son controles distintos. Que falte **All** puede ser correcto en una conexión remota limitada a una carpeta.

## Guías relacionadas

- [Usa rclone con dosya](/integrations/rclone)
- [Simula una sincronización de rclone](/integrations/rclone-sync-dry-run)
