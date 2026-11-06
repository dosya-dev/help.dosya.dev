---
{
  "articleId": "hc-mobile-open-same-name-result",
  "locale": "es",
  "revision": 1,
  "title": "Abre con seguridad el resultado correcto entre nombres iguales en el móvil",
  "summary": "Distingue resultados con el mismo nombre por espacio de trabajo, tamaño, fecha, vista previa y detalles, teniendo en cuenta que el móvil no muestra la ruta de carpeta.",
  "category": "files",
  "articleSlug": "mobile-open-same-name-result",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/FileRow.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx y apps/mobile/src/viewer/viewerModel.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "abrir resultado móvil con el mismo nombre",
    "Navegación y búsqueda en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f5e9699c6c3619e1373b0df48a7db897b15114ae4dd5c22ce60343ff2f2399ed"
}
---
La búsqueda móvil se limita al espacio de trabajo activo. Las filas de archivos muestran nombre, tamaño, fecha de incorporación e indicadores de bloqueo/enlaces, pero no la ruta de la carpeta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" alt="Busca nombres iguales: confirma el espacio de trabajo, filtra Archivos y ordena, compara tamaño y fecha, examina vista previa y detalles ampliados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Para nombres iguales, confirma espacio de trabajo, filtra por **Files**, ordena, compara tamaño y fecha, examina vista previa y detalles y verifica antes de actuar. <a class="workflow-map-full" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La aplicación ordena la página de búsqueda devuelta por **Nombre A-Z**, **Nombre Z-A**, **Más recientes primero** o **Más antiguos primero**. En **Todos**, las carpetas siguen antes que los archivos.

## Pasos

1. Confirma el espacio de trabajo en la cabecera antes de abrir **Buscar**.
2. Escribe suficiente nombre para acotar y elige **Archivos**.
3. Usa **Más recientes primero** o **Más antiguos primero** si la fecha de incorporación distingue mejor.
4. Compara tamaño, fecha, candado e icono de enlace activo de cada fila con el mismo nombre.
5. Abre un candidato, examina la vista previa y amplía **Detalles del archivo** para ver tipo, fechas, quién lo subió, región, versión, enlaces y extensión disponibles.
6. Vuelve a Buscar y repite hasta que coincida el contenido; solo entonces guarda, comparte, renombra, mueve o envía a la papelera.

### Lo que el resultado móvil no muestra

Ni las filas ni los detalles ampliados del archivo muestran la ruta de la carpeta superior. **Guardado en** es la ciudad de la región de almacenamiento, no un directorio. Si la carpeta es decisiva, explora su jerarquía conocida o usa otro cliente de dosya que muestre ese contexto.

Abrir un resultado directamente tampoco aporta la lista de archivos vecinos del visor de carpeta; deslizar entre archivos cercanos no es una comparación fiable aquí.

### Errores e indicios obsoletos

El icono de enlace para compartir activo no identifica contenido; solo indica que hay enlaces. La versión solo aparece si supera 1 y Modificado solo si difiere de Añadido. Un fallo de vista previa ofrece **Reintentar**; no demuestra que el archivo con el mismo nombre sea incorrecto.

## Resultado esperado

El archivo coincide con el contenido y metadatos disponibles deseados en el espacio de trabajo confirmado. Si siguen siendo indistinguibles por faltar rutas en el móvil, detente y verifica desde la jerarquía de carpetas.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Cambia de cuenta móvil](/account/mobile-switch-account)
