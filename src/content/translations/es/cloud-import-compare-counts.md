---
{
  "articleId": "hc-cloud-import-compare-counts",
  "locale": "es",
  "revision": 1,
  "title": "Compara los recuentos de una importación desde la nube",
  "summary": "Cuadra el total descubierto en la importación con los recuentos de completados, fallidos y omitidos. Después, verifica los archivos recibidos en la raíz del espacio de trabajo.",
  "category": "integrations",
  "articleSlug": "cloud-import-compare-counts",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts y apps/api/src/lib/cloud-import/discover.ts. No se ejecutaron importaciones en producción.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "comparar recuentos de importación desde la nube",
    "totales de migración de almacenamiento en la nube",
    "archivos fallidos en importación",
    "elementos de nube omitidos"
  ],
  "sourceRevision": 5,
  "sourceHash": "0cadde83dad13cb24ba73bd2482a08cafbabcd7ed08357ea7bbc2327bc6a3cd8"
}
---
El número junto a **seleccionados** cuenta las raíces marcadas en el selector del proveedor, no los archivos que llegarán. Una carpeta marcada puede tener muchos descendientes. dosya descubre primero esa rama y después establece el total de archivos de la transferencia.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp" alt="Verifica los recuentos de importación distinguiendo raíces seleccionadas, archivos descubiertos, completados, fallidos y entradas no admitidas omitidas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Cuadra los totales tras descubrir los archivos. Separa las entradas no admitidas omitidas del total de archivos admitidos. <a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué significa cada número

- **N seleccionados** cuenta los archivos y carpetas marcados enviados desde Google Drive, OneDrive o Dropbox. Una carpeta cuenta como una raíz aunque contenga miles de archivos. La petición admite como máximo **500** raíces.
- **Preparando importación: N archivos encontrados hasta ahora** es un recuento que crece durante la exploración. La barra es indeterminada: aún no se conoce el total final.
- **Importando C de T archivos** indica que terminó la exploración. `T` incluye selecciones directas admitidas y archivos admitidos descubiertos en las carpetas elegidas.
- Los **completados** se han entregado. **con error** cuenta archivos admitidos no entregados. Los fallos normales se dan por definitivos al tercer intento. Un rechazo de política o un destino de copia de seguridad bloqueado pueden fallar de inmediato.
- **omitidos** cuenta aparte las entradas del proveedor no admitidas encontradas al recorrer carpetas. No se incluyen en `T`.

La ecuación de archivos admitidos es **completados + fallidos = total**. No sumes los omitidos a `total` ni esperes que el recuento de raíces seleccionadas coincida con esos valores.

## Pasos

1. Antes de pulsar **Importar**, anota **N seleccionados. Importando en raíz del espacio** en el pie e indica qué entradas son carpetas.
2. Tras **Importación iniciada**, observa la tarjeta activa. Durante **Preparando importación**, espera a la exploración en vez de comparar el valor cambiante con el recuento de carpetas del proveedor.
3. Al pasar a **Importando C de T archivos**, anota `T`. La página actualiza los trabajos activos cada **5 segundos**.
4. Deja abierta la aplicación hasta recibir el aviso final. **Importación completada** informa del recuento completado y añade omitidos y fallidos si alguno no es cero.
5. Comprueba los cálculos con `T` anotado: `completed + failed` debe ser igual a `T`. Anota `skipped` en otra línea.
6. Abre **Archivos** en la raíz del espacio de trabajo activo. Cuenta muestras representativas de archivos recibidos dentro de cada carpeta raíz importada y compara nombres y rutas con la cuenta del proveedor.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Vista Archivos de dosya tras importar desde Google Drive para comparar lo recibido con los totales de importación anotados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa el árbol de destino para confirmar que el aviso final corresponde a archivos recibidos, sobre todo si hubo fallos u omisiones. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si los números no cuadran

Los trabajos finalizados desaparecen de la tarjeta activa. La interfaz del navegador no tiene un panel permanente para consultar recuentos anteriores. Guarda el total en curso y el aviso final durante la operación. Si perdiste el aviso, revisa el destino sin inventar un total a partir de **N seleccionados**.

Los documentos nativos del proveedor pueden mostrar **Se importará como .pdf**, `.xlsx`, `.docx` o `.pptx`. Cuenta el archivo exportado a dosya, no el documento de origen y el resultado como dos. Una colisión de nombres en destino no sobrescribe sin avisar: se cuenta como **con error**. No puedes marcar entradas no admitidas con **No se puede importar**. Los descendientes no admitidos de una carpeta seleccionada cuentan como **omitidos**.

Cancelar detiene el trabajo pendiente sin revertir los archivos completados. Un trabajo fallido también puede dejar archivos anteriores correctos en destino. Revisa el árbol en la nube antes de reintentar: otra importación es otro trabajo, no un reintento atómico del resultado anterior.

## Resultado esperado

El total admitido anotado equivale a completados más fallidos. Las omisiones se documentan aparte y el árbol recibido contiene los archivos contados como completos. Cada diferencia corresponde a un elemento fallido, omitido, exportado o ya recibido identificado, no al número inicial de raíces elegidas.

## Guías relacionadas

- [Consulta el progreso de importación](/integrations/import-progress)
- [Verifica la estructura de carpetas](/integrations/cloud-import-verify-folders)
