---
{
  "articleId": "hc-workspace-member-add-folder-access",
  "locale": "es",
  "revision": 1,
  "title": "Configura el acceso a carpetas de un miembro del espacio de trabajo",
  "summary": "Limita el acceso de otro miembro del espacio de trabajo a una carpeta activa, revisa el alcance en cada cliente y compruébalo cuando se actualicen las cachés distribuidas.",
  "category": "workspaces",
  "articleSlug": "workspace-member-add-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, packages/test-harness/tests/member-anchor.int.test.ts y packages/test-harness/tests/roles-enforcement.int.test.ts. No se modificó ninguna pertenencia en producción.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "configurar acceso a carpetas de un miembro del espacio de trabajo",
    "ciclo de vida de los miembros del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "38c32e354d7487aa3e77735a0b5b8e891043ba8e48b188a8fc50f172130754bf"
}
---
**Limitar a una carpeta** restringe el acceso de un miembro a esa carpeta y su contenido en la aplicación web, la sincronización de escritorio, WebDAV y S3. Los permisos de su rol siguen determinando qué acciones puede realizar dentro de esa rama.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" alt="Esquema en cuatro pasos: miembro apto, carpeta de referencia activa, aviso Folder access updated y pruebas dentro y fuera de la rama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Asigna una carpeta de referencia activa a un miembro que no sea propietario. Deja que las cachés se actualicen y prueba el acceso dentro y fuera de la rama en todos los clientes que use. <a class="workflow-map-full" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Necesitas **Acceder a Equipo**, **Ver miembros del equipo** y **Gestionar roles**.
- No puedes aplicar el cambio al propietario ni a tu propia cuenta.
- Elige una carpeta del mismo espacio de trabajo que exista y no esté en la papelera. Si luego la mueves o eliminas, puede cambiar el contenido al que accede el miembro.

## Pasos

1. Abre **Equipo**, busca al miembro por su correo y confirma su rol y el estado **Todo el espacio de trabajo**.
2. En su fila, selecciona el botón de carpeta con el texto de ayuda **Configurar acceso a carpetas**.
3. En **Acceso a carpetas**, selecciona **Elegir carpeta…**, navega por el espacio de trabajo actual y elige la carpeta activa prevista.
4. Lee **Qué cambia para esa persona**, selecciona **Guardar** y espera a **Acceso a carpetas actualizado**.
5. Pide al miembro que recargue. Las cachés distribuidas de pertenencia pueden tardar unos 60 segundos en dejar de usar la carpeta de referencia anterior.
6. Desde su sesión y en cada cliente que use, abre un elemento dentro de la rama e intenta acceder a otro elemento conocido que esté fuera.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referencia de «Configura el acceso a carpetas de un miembro»: equipo del espacio de trabajo de dosya con miembros, roles y estados de invitación." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Configura el acceso a carpetas de un miembro del espacio de trabajo»: vista del equipo de dosya con miembros, roles y estados de invitación. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Alcance y recuperación

El servidor rechaza una carpeta que no exista o pertenezca a otro espacio con **Folder not found in this workspace**. También muestra **The workspace owner cannot be confined to a folder** o **You cannot limit your own folder access**.

El miembro restringido ve resultados limitados en el panel, la búsqueda, los enlaces para compartir, los archivos, WebDAV, S3 y la sincronización de escritorio. No accede a los ajustes del espacio de trabajo, **Equipo** ni al registro de actividad completo. Selecciona **Borrar** y guarda para restablecer todo el alcance. El miembro no puede quitarse la restricción.

## Resultado esperado

La fila de **Equipo** indica la carpeta elegida. El contenido de esa rama se rige por los permisos del rol del miembro. Los recursos conocidos que están fuera no aparecen o su acceso se rechaza en cada cliente que use.

## Solución de problemas

**No se pudo actualizar.** Recarga **Equipo** y confirma que la carpeta aún existe y no está en la papelera.

**El miembro sigue viendo un elemento externo.** Espera cerca de un minuto, recarga o reconecta el cliente y repite la misma prueba.

**El miembro ha perdido más acceso del previsto.** Comprueba la carpeta de referencia y el rol. La restricción nunca concede permisos de archivo, página o protocolo que falten.

## Guías relacionadas

- [Invita a un miembro del equipo](/workspaces/invite-team)
- [Quita a un miembro](/workspaces/member-removal)
