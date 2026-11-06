---
{
  "articleId": "hc-account-workspaces",
  "locale": "es",
  "revision": 1,
  "title": "Revisa todos los espacios de trabajo de tu cuenta",
  "summary": "Revisa Mis espacios de trabajo y reconoce cada pertenencia y rol. Usa el selector de espacios de trabajo para consultar sus archivos o ajustes.",
  "category": "account",
  "articleSlug": "manage-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/profile/workspaces.tsx, apps/web/src/lib/workspace-dashboard.ts, apps/api/src/pages/api/workspaces/index.ts y apps/api/src/lib/workspace/member-workspaces.ts. La revisión fue local y no hizo solicitudes a producción, bases de datos ni proveedores.",
  "related": [
    "hc-switch-workspaces",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "espacios de trabajo de la cuenta",
    "pertenencia al espacio de trabajo",
    "rol del espacio de trabajo",
    "almacenamiento en espacios de trabajo en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "701035c0ebbbf68e69629588d3b3eb51795c377aa8d97a296ae2ee692039fed6"
}
---
La página de perfil **Mis espacios de trabajo** lista las pertenencias de toda la cuenta. Muestra los espacios de trabajo accesibles que no se estén eliminando, incluidos los de otras personas. No cambia el espacio activo y sus filas no permiten abrir los espacios.

Cada entrada tiene el nombre, icono, tiempo transcurrido desde que te uniste e insignia de rol. Los roles integrados son **Propietario**, **Administrador**, **Miembro** y **Lector**. Los definidos en el espacio de trabajo aparecen como **Rol personalizado**: la lista no recibe el nombre del rol personalizado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" alt="Revisión de pertenencias: nombres de espacios de trabajo e insignias de rol antes de cambiar a uno para consultarlo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa primero la fila de pertenencia. Usa después el selector de espacios de trabajo si necesitas consultar sus archivos o ajustes. <a class="workflow-map-full" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil** y elige **Mis espacios de trabajo**. En la web con ancho de móvil, abre primero **Perfil** y elige la fila **Mis espacios de trabajo**.
2. Compara nombre e icono con la pertenencia prevista. La lista se ordena por fecha de creación del espacio de trabajo, no por uso reciente.
3. Lee la insignia del rol. **Propietario** controla la propiedad. **Administrador**, **Miembro** y **Lector** tienen permisos distintos. Si indica **Rol personalizado**, comprueba el nombre exacto en los ajustes de equipo de ese espacio.
4. Anota cuánto tiempo indica **Te uniste** si investigas una pertenencia que no reconoces.
5. Para consultar contenido, elige el mismo espacio en el selector principal. Confirma su nombre antes de cambiar archivos, miembros, reglas de almacenamiento o ajustes de uso compartido.
6. Para salir o eliminarlo, usa la acción de pertenencia o del espacio de trabajo correspondiente. La lista del perfil es de solo lectura.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Área de perfil de dosya para abrir Mis espacios de trabajo y revisar las pertenencias de la cuenta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La navegación del perfil lleva a <strong>Mis espacios de trabajo</strong>. Ahí se listan las pertenencias de la cuenta sin cambiar el espacio activo. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué incluye la lista

El servidor excluye los espacios de trabajo cuyo estado de contenido ya es **deleting**. Las sesiones normales de navegador y móvil reciben todas las pertenencias del usuario. Una clave de API fijada a un espacio solo recibe ese espacio. Acceder con clave de API no es el flujo habitual del perfil.

Pertenecer a espacios de trabajo ajenos no cuenta para el límite de creación del plan Free. Ese límite se aplica a los que son de tu propiedad: como máximo **3**. Por eso, esta página puede mostrar más de tres pertenencias.

## Resolución de problemas

Si aparece **Sin espacios de trabajo**, confirma el correo de la cabecera del perfil y actualiza. Si falta un espacio de trabajo, puede que ya no pertenezcas a él o que se esté eliminando. Si indica **Rol personalizado**, abre su página de equipo para ver el nombre del rol y sus permisos.

Si no reconoces una pertenencia, evita cambiar contenido hasta identificar al propietario y la invitación. Usa la fecha de unión y el nombre del espacio de trabajo al informar del problema.

## Resultado esperado

Reconoces todos los espacios de trabajo listados y sus roles. Cambias al espacio previsto solo si necesitas consultarlo con más detalle.

## Guías relacionadas

- [Cambia de espacio de trabajo](/account/switch-workspaces)
- [Sal de un espacio de trabajo o elimínalo](/workspaces/member-removal)
