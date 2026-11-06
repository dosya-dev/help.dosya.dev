---
{
  "articleId": "hc-duplicates-review-group",
  "locale": "es",
  "revision": 1,
  "title": "Revisa un grupo de duplicados antes de limpiar",
  "summary": "Examina nombres, carpetas, tamaño, antigüedad y quién subió cada copia de un grupo exacto antes de decidir qué conservar o enviar a la papelera.",
  "category": "files",
  "articleSlug": "duplicates-review-group",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts y apps/api/src/lib/duplicates/group.ts el 14/10/2026. No se enviaron archivos de producción a la papelera.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "revisar grupo de duplicados",
    "Limpieza de archivos duplicados",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b217efaed738a192fe20a57238e3b79677cfcf602701a50305e581062bfa82c7"
}
---
Un grupo contiene archivos con la misma huella de contenido y tamaño en bytes. Revisa ubicaciones y uso en el trabajo antes de decidir qué conservar; `Más reciente` describe el orden de creación, no calidad ni importancia.

<figure class="help-screenshot"><a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre Duplicados, compara nombre y carpeta de cada copia, decide cuál conservar y comprueba de nuevo el grupo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El diagrama muestra qué pruebas revisar antes de cualquier acción destructiva sobre duplicados. <a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué cuenta la página.** Cada grupo contiene al menos dos coincidencias exactas. Se ordenan por `created_at`, más reciente primero, y por ID si empatan. El espacio recuperable es el tamaño de un archivo por todas las copias salvo una. Los grupos se ordenan por mayor espacio recuperable y se muestran hasta 100; los totales incluyen todos.

## Pasos

1. Abre **Duplicados** en el espacio de trabajo correcto. Se requieren pertenencia y `access_files`; un miembro confinado solo ve su rama permitida y los ocultos se excluyen antes de agrupar.
2. Lee la cabecera, como **Copias idénticas: 3**, y el espacio recuperable. Es una estimación de almacenamiento, no una recomendación de eliminación.
3. Compara nombre, ruta, tamaño, antigüedad, información sobre quién lo subió e insignia `Más reciente` en cada fila. Usa **Abrir carpeta que lo contiene** para examinar cómo se usa cada copia en el trabajo actual.
4. Decide qué ID de archivo debe quedar fuera de la papelera. Uno renombrado o antiguo puede seguir siendo la copia activa del equipo.
5. Selecciona solo lo que hayas confirmado que puede salir de su carpeta. Si eliges todas las copias, dosya avisa de que no quedará ninguna del grupo fuera de la papelera.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Duplicados con dos grupos de coincidencias exactas, 53 MB recuperables, casillas por archivo, nombres, rutas de carpeta, tamaños y fechas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra totales del grupo y datos de cada fila para comparar las copias candidatas. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué no hace la revisión.** Abrir carpetas y marcar casillas no mueve archivos. **Mover N a la papelera** abre otra confirmación: **¿Mover N archivos a la papelera?** y explica que se pueden restaurar. Borrar la selección con **Borrar** es seguro.

**Muchos resultados.** Si hay más de 100 grupos, dosya indica **Se muestran los {shown} grupos más grandes de {total}. Al limpiarlos, aparecerán los siguientes.** Vuelve tras limpiar; no asumas que los omitidos han desaparecido.

## Resultado esperado

Puedes decidir qué copia conservar y entender el efecto en la carpeta de cada seleccionada antes de enviarlas a la papelera. Nada cambia hasta confirmar **Mover N a la papelera**.

## Guías relacionadas

- [Usa la guía completa de limpieza de duplicados exactos](/files/review-duplicates)
- [Recupera un duplicado enviado por error a la papelera](/files/restore-deleted)
