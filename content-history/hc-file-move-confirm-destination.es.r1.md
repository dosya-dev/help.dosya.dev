---
{
  "articleId": "hc-file-move-confirm-destination",
  "locale": "es",
  "revision": 1,
  "title": "Confirma el destino antes de mover un archivo",
  "summary": "Confirma el destino por el espacio de trabajo, el árbol de carpetas, la búsqueda y el listado final antes de cambiar de ubicación sin opción de deshacer automáticamente.",
  "category": "files",
  "articleSlug": "file-move-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/pages/files.tsx y apps/api/src/pages/api/files/[id]/move.ts el 2026-10-14. No se cambiaron carpetas de producción.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "confirmar destino al mover archivo",
    "precauciones para mover y copiar archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7465816dfcd36aeb50f4c839f894de1adaa7314185836f19c73ab0634c094032"
}
---
El selector muestra las carpetas del espacio de trabajo activo. Confirma la jerarquía completa: puede haber carpetas con el mismo nombre bajo distintas carpetas superiores y la web no permite deshacer automáticamente.

<figure class="help-screenshot"><a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp" alt="Cuatro pasos: Mover a carpeta, desplegar la ruta, elegir la carpeta final, mover una muestra y verificar el destino." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa destaca la comprobación del espacio de trabajo y de la ruta superior antes de mover. <a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Controles del selector.** **Mover a carpeta** ofrece **Buscar carpetas…**, **Raíz**, un árbol que carga al desplegarse, **Nueva carpeta en «…»** o **Nueva carpeta en la raíz**, **Cancelar** y **Mover**. La búsqueda se inicia tras una pausa de 250 ms al escribir.

## Pasos

1. Confirma el espacio de trabajo, el nombre, la carpeta y el ID del archivo de origen antes de abrir el menú.
2. Pulsa **Mover a…**. Despliega el árbol desde una carpeta superior conocida y evita elegir el primer resultado solo por su nombre.
3. Elige el destino exacto y relee la ruta de carpetas superiores. Si creas una carpeta aquí, comprueba **Nueva carpeta en «…»** o **Nueva carpeta en la raíz** antes de darle nombre.
4. Pulsa **Mover** una vez. El aviso de éxito es **Movido — Se ha movido el archivo.**
5. En el destino, confirma que el archivo tenga el mismo ID y los metadatos previstos. Comprueba que ya no esté en la carpeta antigua.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Mover a carpeta con Raíz y la jerarquía Projects, Brand assets y Client contracts." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La imagen muestra el árbol de carpetas y la carpeta superior elegida para distinguir destinos con el mismo nombre. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Validación del servidor.** El destino debe estar activo, ser visible y pertenecer al mismo espacio de trabajo. Si está bloqueado, devuelve `Target folder is locked`; si falta o está oculto, `Target folder not found`; si es la carpeta actual, `File is already in this folder`. La restricción de carpetas exige que el origen y el destino estén dentro de la rama permitida al miembro.

**Nombre repetido.** No se sobrescribe otro archivo. Si el nombre ya existe, la API devuelve `A file with this name already exists in the target folder`. Renombra uno o elige otra carpeta y vuelve a abrir el selector. El aviso genérico de la web es **No se pudo mover — No se pudo mover el archivo.**

**Volver atrás.** Solo puedes volver si la carpeta antigua aún existe, es accesible y no contiene un nombre en conflicto. Anota la ubicación de origen si necesitas poder revertir el movimiento.

## Resultado esperado

El mismo registro de archivo aparece en el destino confirmado y deja de aparecer en la carpeta anterior. No cambian los bytes, las versiones ni la asignación de almacenamiento.

## Guías relacionadas

- [Revisa las reglas para mover y renombrar archivos](/files/move-and-rename)
- [Elige Copiar para conservar el original](/files/copy-file)
