---
{
  "articleId": "hc-workspace-policy-file-requests",
  "locale": "es",
  "revision": 1,
  "title": "Revisa las solicitudes de archivos según la política del espacio de trabajo",
  "summary": "Controla la exposición de solicitudes de archivos con permisos y límites por solicitud. Comprueba la carpeta, cantidad, tamaño, tipo y caducidad de las subidas de invitados.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-file-requests",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/index.ts y packages/test-harness/tests/file-requests.int.test.ts. No se creó ninguna solicitud en producción.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política del espacio de trabajo de solicitudes de archivos",
    "aplicación de políticas del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "0b5541eeb69b6b77186a7008c5e27607b0148581e9bba5805475db24c7b1b82a"
}
---
dosya no tiene un interruptor general para desactivar solicitudes de archivos en el espacio de trabajo. Controla este canal público de subida con permisos del rol, alcance del destino y límites por solicitud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" alt="Política de solicitudes de archivos en cuatro pasos: permisos del rol, destino seguro con alcance definido, límites por solicitud, prueba de subida permitida y revocación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aplica el mínimo de permisos y límites explícitos. Se rechazan cantidades de archivos negativas o no enteras antes de probar la URL pública de prueba. <a class="workflow-map-full" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Crear una solicitud requiere **Subir archivos**, ya que su URL delega permisos de subida en invitados sin autenticar.
- Ver la lista requiere **Ver enlaces compartidos propios** o **Ver todos los enlaces compartidos**. La restricción a una carpeta también filtra los destinos visibles.
- Usa un destino de prueba fuera de Vault y de carpetas con bloqueo completo.

## Pasos

1. Abre el editor de roles personalizados, decide qué roles pueden tener **Subir archivos** y consultar sus registros compartidos o los de todos.
2. Guarda el rol con el mínimo de permisos y recarga la sesión de un miembro de prueba que lo tenga asignado.
3. Abre **Solicitudes de archivos** y crea una solicitud de prueba destinada a una carpeta activa dentro del alcance del miembro.
4. Fija un título claro y, según necesites, caducidad, máximo de archivos y tamaño, extensiones permitidas, contraseña y correos destinatarios.
5. Abre la URL de invitado en una sesión privada y sube una muestra permitida y otra que supere un límite elegido.
6. Comprueba que solo llegue al destino la subida permitida y revoca la solicitud para que su URL pública deje de aceptar archivos.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de controles de solicitudes de archivos: políticas del espacio de trabajo de dosya para compartir, seguridad y acciones de miembros." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de controles de solicitudes de archivos: políticas del espacio de trabajo de dosya para compartir, seguridad y acciones de miembros. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites que se aplican

La contraseña debe tener al menos ocho caracteres. Se rechazan plazos de caducidad o tamaños negativos y cantidades de archivos negativas o no enteras. Se procesan hasta 100 correos válidos. Las direcciones reservadas del servicio se rechazan, no se omiten sin aviso.

La solicitud no puede usar un destino inexistente, ajeno, oculto, de Vault o con bloqueo completo. Un creador limitado a una carpeta queda dentro de su rama. Las subidas de invitados pasan los controles de extensiones, tamaño, almacenamiento, simultaneidad y bloqueo del espacio de trabajo.

## Resultado esperado

El miembro autorizado solo puede crear y ver las solicitudes previstas. El archivo válido del invitado llega a la rama elegida, se rechaza la muestra no válida y la revocación invalida la URL.

## Resolución de problemas

**You don’t have upload permission in this workspace.** Añade **Subir archivos** solo si el rol debe delegar subidas de invitados.

**Destination folder not found** o **folder_locked.** Elige un destino visible y activo fuera de Vault y de bloqueos completos.

**El miembro ve una lista vacía de solicitudes.** No tiene **Ver enlaces compartidos propios** ni **Ver todos los enlaces compartidos** o su alcance de carpetas excluye esos destinos.

## Guías relacionadas

- [Fija políticas del espacio de trabajo](/workspaces/policies)
- [Elige roles](/workspaces/roles)
