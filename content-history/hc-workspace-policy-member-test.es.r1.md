---
{
  "articleId": "hc-workspace-policy-member-test",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba un cambio de política como miembro normal",
  "summary": "Valida una política del espacio de trabajo desde una sesión de miembro normal. Anota el resultado exacto y distingue los efectos de rol, página, alcance y ajustes en caché.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-member-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/settings.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/kv-cache.ts y packages/test-harness/tests/roles-enforcement.int.test.ts. No se cambiaron ajustes en producción.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "prueba de políticas del espacio de trabajo como miembro",
    "aplicación de políticas del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "f210504dceff0c67ef343f038d1f0b0e64f9961abf4dd468e2b663065f85f124"
}
---
Valida la política con una cuenta sin derechos de administración, ya que el acceso del propietario puede ocultar fallos de permisos. Prueba una operación controlada tras propagarse el cambio de ajuste o rol.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" alt="Prueba de políticas de miembro en cuatro pasos: confirmación exacta al guardar, rol y alcance efectivos, propagación en 60 segundos y resultado de una acción." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cambia una regla, espera **Ajustes actualizados**, **Rol actualizado** o **Límite actualizado.** y anota un resultado representativo desde la sesión del miembro. <a class="workflow-map-full" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Anota el rol del miembro, su carpeta de referencia, espacio de trabajo activo, cliente y política que se cambia.
- Usa contenido de prueba cuya subida, uso compartido, cambio de nombre o eliminación no afecte a nadie más.
- Las cachés de ajustes y pertenencia pueden quedar desactualizadas brevemente entre entornos de ejecución distribuidos.

## Pasos

1. Como administrador autorizado, cambia una política o permiso y espera la confirmación: **Ajustes actualizados**, **Rol actualizado** o **Límite actualizado. — Se ha guardado tu límite máximo.**
2. En **Equipo**, comprueba el rol del miembro de prueba y **Todo el espacio de trabajo** o su carpeta.
3. Espera unos 60 segundos y recarga su pestaña web o reconecta el cliente de protocolo.
4. Confirma que use el espacio de trabajo previsto y pueda abrir la página necesaria para la prueba.
5. Realiza una sola acción representativa y anota el resultado visible o el error exacto del servidor sin repetir intentos.
6. Compara el resultado con la política, los permisos del rol, el límite de carpeta y las condiciones de horario activo, IP o uso.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de la prueba de política como miembro normal: controles del espacio de trabajo de dosya para compartir, seguridad y acciones de miembros." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de la prueba de política como miembro normal: controles del espacio de trabajo de dosya para compartir, seguridad y acciones de miembros. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Interpreta una denegación

**You don’t have access to …** indica un permiso de página. **You don’t have permission …** indica la capacidad necesaria para la operación. Un recurso ausente puede reflejar una restricción a una carpeta o contenido oculto. Cuotas, extensiones, contraseñas, caducidad de enlaces, horario activo, IP y límites de solicitudes tienen controles separados.

Cambiar varios controles a la vez deja el resultado ambiguo. Restaura la configuración de prueba al finalizar. Endurecer la política después no deshace las acciones ya realizadas.

## Resultado esperado

La acción del miembro normal se permite o se deniega según la única regla cambiada. El registro incluye espacio de trabajo, rol, alcance, cliente, hora y mensaje.

## Resolución de problemas

**El resultado corresponde a la configuración anterior.** Espera un minuto, recarga o reconecta y haz una solicitud nueva.

**Falta el elemento de navegación.** Revisa el permiso **Acceder a …** correspondiente antes que el permiso de la acción.

**La prueba web funciona, pero falla un protocolo.** Comprueba **Usar WebDAV**, **Usar la pasarela S3** o **Acceso SFTP** y las condiciones de IP que pueda aplicar la pasarela.

## Guías relacionadas

- [Fija políticas del espacio de trabajo](/workspaces/policies)
- [Elige roles](/workspaces/roles)
