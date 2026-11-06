---
{
  "articleId": "hc-cloud-import-verify-folders",
  "locale": "es",
  "revision": 1,
  "title": "Verifica la estructura de carpetas importadas",
  "summary": "Comprueba la jerarquía importada comparándola con el origen: carpetas fusionadas, objetos omitidos, conversiones y recuentos finales de la tarea.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-folders",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts. No se probó en producción «Verifica la estructura de carpetas importadas». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "verificar carpetas tras la importación de la nube",
    "operaciones de importación de la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "a44337d0388b0d5c83d9b5bc8e2cdfac91da0be9c535ab52232af919d1b406ce"
}
---
Verifica la estructura de carpetas tras el aviso final, no durante la exploración: los totales crecen al recorrer el árbol del proveedor. Comprueba varios niveles de profundidad, sin fiarte solo del recuento en la raíz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" alt="Cuatro pasos: anota puntos de control en la raíz, una carpeta intermedia y la más profunda del origen. Guarda los totales finales de completados, omitidos y fallidos. Compara los tres puntos en dosya con nombres y conversiones del origen. Abre un archivo en cada punto y verifica su contenido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Anota puntos de control en la raíz, una carpeta intermedia y la más profunda del origen» y termina con «Abre un archivo en cada punto y verifica su contenido». <a class="workflow-map-full" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota las raíces elegidas del origen y un recuento de elementos hijos en la raíz, una carpeta intermedia y la rama más profunda que tenga sentido comprobar.
2. Espera **Importación completada** u otro aviso final y guarda los números de completados, omitidos y fallidos.
3. Abre la raíz del espacio de trabajo activo en dosya e identifica la carpeta creada o reutilizada para cada carpeta remota elegida.
4. Recorre los tres puntos de control importados. Compara nombres, omisiones de elementos no compatibles y extensiones de exportación de documentos nativos.
5. Abre al menos un archivo en cada punto y verifica su contenido. Ver el nombre no demuestra la integridad de la transferencia.
6. Investiga los archivos ausentes por conflictos de nombres y políticas del espacio de trabajo antes de desconectar el proveedor o borrar el origen.

Cada carpeta elegida se asigna antes de explorar sus descendientes. Se reutilizan carpetas activas del mismo nombre bajo el mismo padre. Se guardan fechas del proveedor de origen cuando existen, pero las carpetas de Dropbox no las aportan y las raíces elegidas directamente no transmiten fechas. La web no conserva las tarjetas finales como historial.

## Resultado esperado

Cada ruta del origen revisada lleva a la carpeta prevista de dosya. Los archivos compatibles se abren y las diferencias se explican por conversión, omisión, conflicto, cancelación o política. Mantén conectado el proveedor hasta completar esta comprobación.

## Guías relacionadas

- [Conecta una cuenta en la nube](/integrations/connect-cloud-account)
- [Supervisa una importación](/integrations/import-progress)
