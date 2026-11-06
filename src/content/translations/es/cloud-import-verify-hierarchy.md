---
{
  "articleId": "hc-cloud-import-verify-hierarchy",
  "locale": "es",
  "revision": 1,
  "title": "Verifica la jerarquía de carpetas importadas",
  "summary": "Confirma que raíces y carpetas anidadas importadas conservan la jerarquía del proveedor. Ten en cuenta elementos renombrados, fusionados, exportados, omitidos o fallidos.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-hierarchy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts y apps/web/src/components/file-detail-panel.tsx. No se usó ninguna cuenta de proveedor de producción.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "verificar jerarquía de importación de la nube",
    "conservar estructura de carpetas de la nube",
    "importación de carpetas de Google Drive",
    "migración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f42b96f17f2ba06b20f71f8c9e33110a8bd25285189fc0cfd13b7912c1aa8269"
}
---
Elegir una carpeta del proveedor importa esa carpeta como raíz real bajo el destino de dosya y recorre sus descendientes. No necesitas abrir cada nivel del proveedor antes de marcarla. Un archivo elegido por separado se guarda directamente en el destino.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp" alt="Verificación de jerarquía: compara dos raíces seleccionadas del proveedor y sus carpetas anidadas con el árbol de Archivos de dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sigue cada raíz elegida por al menos una rama profunda. Distingue la estructura conservada de cambios deliberados de nombre o formato. <a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Anota una breve lista de origen con nombre de cada raíz elegida, una ruta anidada representativa y un archivo final. Si puedes, incluye dos raíces con una subcarpeta del mismo nombre. Así pruebas que sus ramas siguen separadas bajo sus respectivas carpetas superiores.

Espera **Importación completada** o anota los totales **con error** y **omitidos**. Cancelar o cerrar tras un avance parcial no elimina archivos ya entregados. Una tarea incompleta no permite demostrar toda la jerarquía.

## Pasos

1. Abre **Archivos** en el espacio de trabajo activo al iniciar la importación. Los diálogos actuales de integración del proveedor envían a su raíz.
2. Busca cada carpeta marcada en el nivel superior de dosya. Puede reutilizarse una carpeta activa del mismo nombre: confirma la rama importada por sus descendientes. Un archivo marcado directamente debe estar junto a esas raíces.
3. Abre cada raíz importada y sigue la ruta representativa de tu lista nivel a nivel. Compara la carpeta superior en cada paso, sin limitarte a buscar el archivo final.
4. Si dos raíces contienen una subcarpeta como `2026`, confirma que cada una sigue bajo su propia carpeta importada. Se asignan carpetas por identidad del proveedor y carpeta superior local. Los árboles no deben fusionarse en una carpeta común entre raíces.
5. Si dudas de la procedencia, abre los detalles de un archivo entregado. **Origen** y **Cuenta** identifican proveedor y cuenta usados.
6. Compara los elementos ausentes con los recuentos **con error** y **omitidos** del aviso final antes de iniciar otra tarea.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Carpetas de Google Drive importadas en Archivos de dosya para comprobar la jerarquía de rutas y archivos finales representativos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El destino de dosya debe contener cada carpeta raíz elegida seguida de su ruta de descendientes descubiertos. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Diferencias esperadas

dosya normaliza los nombres de carpetas importadas: convierte barras normales e inversas en guiones, elimina puntos, guiones y espacios iniciales, usa `Untitled` si no queda nada y limita el nombre a **255 caracteres**. Aplica esas reglas al comparar, sin considerar cada nombre normalizado una pérdida de datos.

Si existe una carpeta activa del mismo nombre bajo la misma carpeta superior, se reutiliza. El contenido nuevo puede fusionarse en esa carpeta de destino. No es un directorio nuevo con una instantánea: revisa el contenido existente antes de importar a un espacio de trabajo con datos.

Los documentos nativos se exportan al formato indicado junto a su fila, como PDF o Microsoft Office. Los descendientes no compatibles se omiten. Si ya hay un archivo del mismo nombre en la carpeta de destino, no se sobrescribe. Al fallar sus intentos, cuenta como fallido.

## Solución de problemas

- Falta una raíz, pero hay hijos en la raíz del espacio de trabajo: confirma si marcaste archivos sueltos en vez de la carpeta.
- Una rama termina antes: revisa fallidos y omitidos finales. Comprueba si el proveedor no admitía un elemento o si ya existía el nombre del archivo en destino.
- El contenido aparece en una carpeta antigua del mismo nombre: buscar o crear reutiliza deliberadamente una carpeta activa con ese nombre bajo esa carpeta superior.
- La carpeta de origen cambió tras elegirla: la tarea recorre el estado del proveedor durante la ejecución. Usa la lista registrada y haz otra importación controlada para los cambios posteriores.

## Resultado esperado

Cada carpeta elegida corresponde a una raíz de dosya con su nombre, que puede ser una carpeta activa reutilizada. Los descendientes compatibles conservan la jerarquía. Cada excepción se explica por normalización, reutilización, conversión, omisión o fallo.

## Guías relacionadas

- [Sigue el progreso de la importación](/integrations/import-progress)
- [Verifica la estructura de carpetas](/integrations/cloud-import-verify-folders)
