---
{
  "articleId": "hc-remove-from-group",
  "locale": "es",
  "revision": 1,
  "title": "Quita un archivo de un grupo",
  "summary": "Quita el acceso a un archivo de un grupo personal en dosya Desktop y confirma que el archivo de origen sigue en su carpeta: desaparece solo el acceso.",
  "category": "files",
  "articleSlug": "remove-from-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con código local el 2026-10-14 en apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id]/files/[fileId].ts y prueba unitaria. No se cambiaron grupos en producción.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "quitar del grupo",
    "favoritos y grupos",
    "ayuda de dosya",
    "almacenamiento en nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "91e2d2e8e87780892f506a709917f4fe3c600ef1bc5b90b2e0c9bda4f980fb8a"
}
---
Un grupo guarda accesos personales a objetos existentes. Quitar uno deja intactos el archivo, la carpeta, las versiones, los comentarios, los enlaces y el almacenamiento.

**Quitar del grupo** está en **Grupos** de dosya Desktop. Las vistas de grupo web y móvil actuales no tienen botón para quitar un elemento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" alt="Tarjeta de grupo de dosya Desktop con archivo, X Quitar del grupo y original conservado en ubicación normal." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quita el acceso en la tarjeta de grupo y abre Archivos para verificar que se conserva el original. <a class="workflow-map-full" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- En dosya Desktop, elige el espacio de trabajo del grupo personal.
- Abre **Grupos**, localiza la tarjeta y anota cantidad.
- Anota carpeta normal y tamaño del archivo: puede agrupar homónimos de distintas carpetas.
- Solo el creador cambia los accesos. Grupo ajeno da «Group not found» a propósito, incluso al administrador.

## Pasos

1. Despliega la tarjeta y encuentra la fila por nombre y tamaño.
2. Pulsa X de esa fila: **Quitar del grupo**.
3. La solicitud se envía al instante, sin confirmación.
4. Espera a que se actualice la consulta Grupos. Confirma que desaparece la fila y baja uno el recuento.
5. Abre **Archivos**, ve a la carpeta anotada y abre el archivo original.

Devuelve éxito aunque el acceso al archivo ya faltara: repetir es seguro. Solo emite actividad de eliminación si encontró el acceso guardado. Grupo desconocido o ajeno da «Group not found»; rechazos API o red se muestran en aviso de escritorio.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Grupo personal para distinguir quitar acceso de archivo de borrar grupo o archivo de origen." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La X solo quita esa pertenencia. Eliminar grupo, aparte, quita todos los accesos sin tocar originales. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El archivo desaparece de ese grupo personal y se abre en la carpeta original. Otros grupos aún pueden apuntar a él y la organización de otros usuarios no cambia.

No tiene deshacer automático, pero es reversible: abre el menú del archivo, elige **Añadir al grupo** y el grupo original otra vez.

## Solución de problemas

**No hay X.** Usa Grupos de dosya Desktop. La barra web despliega el grupo, pero sus filas solo abren destinos.

**Quitaste otro archivo.** No se borró nada. Busca el archivo de origen en Archivos y vuelve a añadir al grupo.

**Sigue fila tras error.** No se recibió éxito y no se actualizó la lista. Confirma que la cuenta con sesión sea propietaria del grupo, recupera la conexión y reintenta.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Busca archivos](/files/search-files)
