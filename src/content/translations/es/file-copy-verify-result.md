---
{
  "articleId": "hc-file-copy-verify-result",
  "locale": "es",
  "revision": 1,
  "title": "Verifica una copia de archivo por separado",
  "summary": "Verifica el destino, la vista previa, el tamaño, la identidad y la pareja de Foto en directo de una copia. Confirma que el original siga intacto y aumente el almacenamiento.",
  "category": "files",
  "articleSlug": "file-copy-verify-result",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/copy.ts y apps/api/src/lib/repo/file-copy.ts el 2026-10-14. No se cambió almacenamiento de producción.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "verificar resultado de copia de archivo",
    "precauciones para mover y copiar archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2e733aa1d692192305e01514568791c4d4a06a5d8776df56da2b16fcc76a87ad"
}
---
Una copia correcta debe tener el mismo contenido que el original y ser un registro separado. Verifica ambos archivos antes de borrar, renombrar, compartir o editar cualquiera de ellos.

<figure class="help-screenshot"><a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp"><img src="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abrir el destino, comparar el nombre, el tamaño, la vista previa y el ID del archivo, y confirmar que el contenido sea igual y la identidad distinta." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra cómo comprobar el contenido y la identidad tras copiar un archivo. <a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué se crea al copiar.** Se crean un objeto de almacenamiento y un ID de archivo nuevos, se reserva el tamaño del original en bytes y se fijan fechas nuevas de creación y actualización. Se conservan las fechas originales útiles, el hash y su estado; el usuario y el cliente actuales pasan a ser el remitente y el origen. Los comentarios, los enlaces y la identidad del original no se transfieren a la copia.

## Pasos

1. Tras usar **Copiar** en la web, permanece en la carpeta y busca `Copy of {filename}`. Otros clientes o la API copian a otra carpeta con el nombre original o uno explícito.
2. Abre ambos archivos por separado. Compara la vista previa, el tipo y los bytes exactos mostrados. Si necesitas comprobar la suma de comprobación, usa el hash conservado o descarga ambos archivos y calcula sus sumas.
3. Compara los ID en la URL o en la respuesta de la API: deben ser distintos. Ver el mismo ID dos veces significa que has vuelto al original, no a la copia.
4. Confirma que el original siga en su carpeta y que la asignación de almacenamiento del espacio de trabajo haya aumentado en su tamaño completo.
5. Para Foto en directo, verifica la foto y el vídeo. **Copiado — Se ha copiado la foto, pero no se ha podido copiar su vídeo.** indica una pareja incompleta.

**Si falta el nuevo elemento.** Actualiza antes de repetir. La web muestra **No se copió — No se pudo copiar el archivo.** por un conflicto de nombre, origen bloqueado, falta de `upload_files`, destino invisible, restricción de ámbito, cuota insuficiente, ausencia del objeto original o fallo al copiar en el almacenamiento. Busca un resultado ya creado para evitar duplicados por una respuesta tardía.

**Independencia tras verificar.** Renombrar, mover o enviar la copia a Papelera no afecta al archivo de origen. Compartir el original no da acceso automático a la copia. El origen y el remitente nuevos reflejan la creación de la copia, no la procedencia inmutable de los bytes originales.

## Resultado esperado

Ambas vistas previas muestran el mismo contenido y tamaño, con ID distintos. El original sigue intacto, la copia se puede gestionar por separado y la cuota refleja el objeto adicional.

## Guías relacionadas

- [Revisa la diferencia entre mover y copiar](/files/move-and-rename)
- [Sigue el procedimiento completo para copiar un archivo](/files/copy-file)
