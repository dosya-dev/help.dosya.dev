---
{
  "articleId": "hc-hide-folder",
  "locale": "es",
  "revision": 1,
  "title": "Oculta una carpeta a roles concretos",
  "summary": "Oculta una carpeta a todos, personas o roles concretos. Comprende visibilidad heredada, permisos, máximo de destinatarios de regla y recuperación.",
  "category": "files",
  "articleSlug": "hide-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts y apps/api/src/lib/hidden/rest-gate.ts. No se probó comportamiento de producción; esta revisión espera publicación.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "ocultar carpeta",
    "protección de archivos y carpetas",
    "ayuda de dosya",
    "almacenamiento en nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "8dc162bded539959b803e96ba2c7e150bb61a7b114360192e8fde761801b281d"
}
---
Ocultar cambia quién descubre la carpeta y sus descendientes. Es independiente de bloquear: no crea contraseña y sigue utilizable para quienes no estén afectados por la ocultación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/hide-folder-workflow-map-2026-10-14.webp" alt="Mapa claro de cuatro pasos: Ocultar carpeta, elegir rol, verificar miembro y actualizar vistas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa muestra Ocultar carpeta, elegir rol, probar miembro permitido y reabrir vista tras cambiar. <a class="workflow-map-full" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Modos disponibles**

**Ocultar carpeta** ofrece **Visible**, **Oculto para todo el mundo**, **Oculto para personas concretas** y **Oculto para roles concretos**. Los modos dirigidos admiten hasta 200 personas o roles. Tu persona o rol no se pueden seleccionar: no ocultas a propósito a tu identidad actual. Necesitas **Ocultar archivos y carpetas**; si no, la API da **You don't have permission to hide folders**.

## Pasos

1. En **Archivos**, confirma la ruta exacta y personas o roles que perderán visibilidad. Los descendientes heredan la regla.
2. Abre menú y elige ocultar. Usa el modo más limitado acorde al objetivo.
3. En un modo dirigido, selecciona al menos una persona o un rol. La web muestra **Selecciona al menos una persona.** o **Selecciona al menos un rol.** si está vacío; la API puede dar **You must select at least one user** o **You must select at least one role**.
4. Pulsa **Aplicar**. El aviso actual usa **Archivo oculto** y **Este archivo ahora está oculto.** incluso para carpeta.
5. Inicia sesión como miembro afectado y no afectado. Actualiza **Archivos**, búsqueda, mapa y navegación directa para verificar ambos.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Diálogo de bloqueo con Desbloqueado, Solo lectura y Contraseña, independiente de ocultar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El diálogo de bloqueo de la imagen es otro control: ocultar cambia descubrimiento; estas opciones regulan uso del contenido accesible. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Visibilidad y recuperación**

El afectado puede ver **Folder not found** sin explicación para no revelar nombre de carpeta oculto. Quien tenga capacidad privilegiada de ver ocultos aún accede. Modos de bloqueo, raíces asignadas y roles del espacio de trabajo siguen aplicándose aparte a quien sí lo vea.

Es reversible: un gestor autorizado reabre, elige **Visible**, aplica y pide actualizar al miembro. No envía a Papelera ni borra bytes; una regla demasiado amplia puede quitar una rama entera de listas y navegación de los miembros afectados al instante.

## Resultado esperado

La carpeta y sus descendientes desaparecen solo para los elegidos y siguen visibles para los autorizados. Vuelven al cambiar a Visible y actualizar clientes.

## Guías relacionadas

- [Bloquea y oculta archivos](/files/lock-and-hide)
- [Políticas del espacio de trabajo](/workspaces/policies)
