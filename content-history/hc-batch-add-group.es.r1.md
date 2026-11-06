---
{
  "articleId": "hc-batch-add-group",
  "locale": "es",
  "revision": 1,
  "title": "Añade varios archivos a un grupo",
  "summary": "Añade varios archivos a un grupo de dosya uno a uno. Conoce duplicados, acceso, restricciones de carpetas y ausencia de acción por lotes.",
  "category": "files",
  "articleSlug": "batch-add-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/files.tsx, apps/mobile/src/groups/AddToGroupSheet.tsx, apps/api/src/pages/api/groups/[id].ts y apps/api/src/pages/api/groups/index.ts. No se repitieron actualizaciones de grupos en producción.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "añadir grupo por lotes",
    "acciones de archivo por lotes",
    "ayuda de dosya",
    "almacenamiento en nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "edf204b1deedbe58097288b121c03bc1b8f04eb95742cf76b2358f0d76b50d52"
}
---
No hay acción masiva **Añadir al grupo**. Web y móvil envían un `file_id` o `folder_id` por solicitud: hay que asignar cada archivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" alt="Asignación a grupo: abre Añadir al grupo de un elemento, elige grupo, espera éxito, repite y verifica cada entrada lateral." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre Añadir al grupo de un elemento, elige grupo, espera éxito y repite. Verifica cada entrada en barra lateral. <a class="workflow-map-full" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Crea el grupo de destino en el mismo espacio de trabajo. Nombres de hasta 100 caracteres.
- Debes ser miembro, ver el destino y ser propietario del grupo personal. La restricción de carpetas de tu pertenencia limita los destinos a la rama asignada.
- Añadir es metadato organizativo: no mueve, copia, renombra, comparte ni borra objeto en nube.

## Pasos

1. En **Archivos** de la web, abre el menú del primer elemento y **Añadir al grupo**. Seleccionar varios no crea acción masiva.
2. En **Añadir al grupo**, revisa **Selecciona un grupo para nombre** y elige el grupo.
3. Espera **Añadido al grupo** y **Se ha añadido este elemento a «nombre-del-grupo» (archivo).**
4. Repite por archivo revisado. Usa una lista: cada solicitud funciona o falla aparte.
5. Abre el grupo lateral y contrasta los elementos con la lista. Actualiza antes de repetir resultado incierto.
6. En móvil, abre un elemento, usa **Añadir nombre al grupo** y elige existente o **Crear grupo**. Sigue siendo uno.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Archivos de Acme Studio con barra Grupos y Q4 Launch con dos elementos." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>El grupo **Q4 Launch** y sus dos entradas laterales permiten verificar asignaciones individuales repetidas. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Errores y resultados parciales

Sin grupo, web dice **No hay grupos** y **Aún no hay grupos. Crea uno en la barra lateral.** Fallo de lista: **Algo ha salido mal.** y **No se pudieron cargar tus grupos.** Fallo al añadir: **No se pudo añadir al grupo este elemento (archivo).** API da `File already in this group`, estado 409, al duplicar; web puede mostrar aviso genérico.

Cada archivo va aparte: un corte puede dejar un conjunto parcial. Los éxitos se conservan: verifica y retoma solo ausentes. Quitar después el acceso cambia la lista del grupo, no el archivo almacenado.

## Resultado esperado

El grupo contiene cada archivo añadido por solicitud correcta, sin duplicar accesos. Los originales mantienen carpeta, bytes y permisos.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Selecciona varios archivos](/files/select-multiple-files)
