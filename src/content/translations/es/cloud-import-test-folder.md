---
{
  "articleId": "hc-cloud-import-test-folder",
  "locale": "es",
  "revision": 1,
  "title": "Importa una carpeta del proveedor como prueba",
  "summary": "Prueba con una carpeta pequeña del proveedor: comprueba el descubrimiento recursivo, la conversión, los permisos y las reglas de destino antes de una importación mayor.",
  "category": "integrations",
  "articleSlug": "cloud-import-test-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts y apps/api/src/lib/cloud-import/transfer.ts. No se probó en producción «Importa una carpeta del proveedor como prueba». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "probar importación de carpeta de la nube",
    "Controles de proveedores de importación en la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b8de872ee1b772b52d24a329979fcae1d6549c8442a2b8b26e6dc202bf949a9b"
}
---
Una carpeta de prueba útil contiene unos pocos archivos normales pequeños, una subcarpeta y, si procede, un documento nativo del proveedor. Las importaciones publicadas van a la raíz del espacio de trabajo activo; da a la carpeta de prueba un nombre único.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" alt="Cuatro pasos para probar la importación de una carpeta: Elige una carpeta pequeña sin datos confidenciales y con un recuento conocido. Cambia al espacio de trabajo de destino y confirma el permiso de subida. Selecciona la carpeta raíz y confirma 1 seleccionado y la raíz del espacio de trabajo. Recorre la copia de dosya y abre archivos representativos antes de ampliar la importación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza con «Elige una carpeta pequeña sin datos confidenciales y con un recuento conocido.» y acaba con «Recorre la copia de dosya y abre archivos representativos antes de ampliar la importación.». <a class="workflow-map-full" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Crea o elige en el proveedor una carpeta sin datos confidenciales, con nombre único y un recuento conocido de elementos. Mantenla pequeña para revisarla a mano.
2. Cambia dosya al espacio de trabajo deseado y comprueba que tu rol tiene el permiso `upload_files` necesario para las importaciones de la nube.
3. Abre la cuenta del proveedor correspondiente, revisa la carpeta y anota las etiquetas de conversión y las filas **No se puede importar**.
4. Vuelve a la carpeta superior, selecciona la propia carpeta de prueba, confirma `1 seleccionados. Importando en raíz del espacio` y pulsa **Importar**.
5. Observa el descubrimiento hasta que pase de **Preparando importación** a la transferencia. Guarda los totales de completados, omitidos y fallidos del aviso final.
6. Abre en dosya la nueva carpeta raíz, recorre la rama anidada y descarga o previsualiza cada archivo representativo antes de ampliar la importación.

El descubrimiento recursivo conserva la jerarquía remota al crear o reutilizar carpetas con el mismo nombre. Omite los objetos no compatibles; los documentos nativos exportados añaden la extensión de Office o PDF indicada. Cada archivo descubierto sigue sujeto a las políticas de extensión, tamaño por archivo y almacenamiento disponible del espacio de trabajo.

## Resultado esperado

La carpeta de prueba de nombre único aparece en la raíz del espacio de trabajo activo. Conserva su jerarquía y se abren todas las muestras compatibles. Explica cada omisión o fallo antes de iniciar una importación mayor.

## Guías relacionadas

- [Conecta una cuenta de la nube](/integrations/connect-cloud-account)
- [Explora los archivos del proveedor](/integrations/cloud-import-browse-provider)
