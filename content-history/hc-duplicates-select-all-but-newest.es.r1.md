---
{
  "articleId": "hc-duplicates-select-all-but-newest",
  "locale": "es",
  "revision": 1,
  "title": "Selecciona todos los duplicados salvo el más reciente",
  "summary": "Usa Seleccionar todos salvo el más reciente como punto de partida, revisa el orden de creación en cada grupo y evita enviar a la papelera la única copia útil.",
  "category": "files",
  "articleSlug": "duplicates-select-all-but-newest",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/duplicates.tsx, apps/api/src/lib/duplicates/group.ts y apps/api/src/pages/api/files/batch-delete.ts el 14/10/2026. No se eliminaron archivos en producción.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "seleccionar duplicados salvo el más reciente",
    "Limpieza de archivos duplicados",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d90c573aa30db5502301d602ab4593c8e3edd6bcc76c78f6836f798389789c24"
}
---
**Seleccionar todos salvo el más reciente** marca las entradas antiguas y deja sin marcar la primera según el orden de creación. Facilita la selección; no demuestra que el archivo sin marcar sea el que debas conservar.

<figure class="help-screenshot"><a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp" alt="Cuatro pasos: Seleccionar todos salvo el más reciente, revisar casillas y confirmar que la copia más reciente deseada queda sin seleccionar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El diagrama muestra el resultado de selección masiva que debes revisar antes de confirmar el envío a la papelera. <a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Cómo se decide el más reciente.** Los archivos de un grupo se ordenan por `created_at` descendente y por ID si empatan. dosya no compara importancia de carpeta, comentarios, enlaces para compartir, claridad del nombre ni preferencias personales para asignar la insignia.

## Pasos

1. Abre **Duplicados** y revisa el total del espacio de trabajo y los grupos visibles. Se muestran hasta los 100 grupos con más bytes recuperables.
2. Elige **Seleccionar todos salvo el más reciente** arriba o en un solo grupo para limitar la selección.
3. Examina cada fila marcada. `Más reciente` debe quedar sin marcar y las copias antiguas, seleccionadas. Desmarca un archivo antiguo si sigue siendo la copia de trabajo principal.
4. Abre las carpetas si nombre o fecha no aclaran su uso. Seleccionar no cambia el archivo.
5. Lee **Mover N a la papelera** y el espacio recuperable. Si avisa **En N grupos has seleccionado todas las copias. No quedará ninguna de ellas fuera de la papelera.**, detente y deja sin marcar al menos una copia que quieras conservar.
6. Sigue solo si quieres usar la confirmación de papelera aparte. **Borrar** descarta la selección actual.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Duplicados con Seleccionar todos salvo el más reciente sobre dos grupos y casillas junto a las copias exactas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La imagen muestra dónde empieza la selección masiva y qué detalles por archivo siguen disponibles para revisar. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si confirmas la limpieza.** El diálogo dice **¿Mover N archivos a la papelera?** y **Esto libera X. Los archivos se mueven a la papelera y se pueden restaurar desde allí.** Las solicitudes van en lotes de 500. Los anteriores pueden seguir en la papelera si falla uno posterior; verifica el resultado, no asumas una operación atómica.

**Recuperación.** Los archivos se eliminan de forma recuperable y se pueden restaurar durante el plazo de conservación de la papelera. Su carpeta anterior importa al decidir si la copia restaurada debe volver al trabajo activo.

## Resultado esperado

El atajo deja sin marcar la copia más reciente por creación en cada grupo incluido y selecciona las coincidencias antiguas. Tú decides cada casilla antes de que un archivo vaya a la papelera.

## Guías relacionadas

- [Revisa cada grupo de coincidencias exactas](/files/review-duplicates)
- [Restaura copias tras una limpieza incorrecta](/files/restore-deleted)
