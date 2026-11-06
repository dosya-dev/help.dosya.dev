---
{
  "articleId": "hc-zapier-refresh-trigger-sample",
  "locale": "es",
  "revision": 1,
  "title": "Actualiza la muestra del activador de dosya en Zapier",
  "summary": "Crea una muestra de archivo actual para Zapier, conoce los límites del análisis del espacio de trabajo y reasigna campos sin cambiar el alcance del activador activo.",
  "category": "integrations",
  "articleSlug": "zapier-refresh-trigger-sample",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de código el 14/10/2026 en apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/file-row.js, apps/zapier/src/lib/samples.js y apps/zapier/test/triggers.new-file.test.js. No se probó en producción «Actualiza la muestra del activador de dosya en Zapier». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "actualizar muestra del activador de Zapier",
    "Fiabilidad de procesos de Zapier",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6480726b7314009d8e3d228d5c9781777decc6ec4f24a2a93f7757440776d50a"
}
---
Probar **New File** carga filas recientes de archivos. No espera un webhook ni analiza un espacio de trabajo sin límite. El cargador revisa la raíz y luego un número limitado de carpetas y devuelve la misma estructura de campos que los eventos reales.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" alt="Cuatro paneles: conservar el espacio de trabajo del activador, crear un archivo único en la raíz, seleccionar la muestra actualizada y comprobar File ID en una acción con campos asignados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: conservar el espacio de trabajo del activador, crear un archivo único en la raíz, seleccionar la muestra actualizada y comprobar File ID en una acción con campos asignados. <a class="workflow-map-full" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma que el Zap usa **New File** de dosya y el **Workspace** previsto. Actualizar la muestra no cambia ese espacio guardado ni recrea por sí solo el webhook activo.
2. Si puedes, crea un archivo pequeño con nombre único en la raíz del espacio de trabajo. Se revisa primero y es el lugar más fiable para una muestra si hay muchas carpetas.
3. Si debe estar en una carpeta, usa una que pueda aparecer pronto en el árbol del espacio de trabajo. El muestreo revisa hasta 12 carpetas y se detiene al reunir unas 25 filas.
4. Vuelve a probar el activador en Zapier. El cargador pide hasta 100 archivos, del más nuevo al más antiguo, por ubicación revisada y asigna el valor real de `current_version`, sin dar por hecho que toda muestra es la versión 1.
5. Elige la muestra nueva por su nombre y reasigna los campos de pasos posteriores si el esquema estaba anticuado. Revisa `file_id`, `folder_id` y `version`. Un archivo de raíz tiene correctamente `folder_id: null`.
6. Publica solo cuando una prueba posterior use el File ID actualizado. Borra el archivo de prueba después solo si ningún paso publicado sigue usándolo como entrada fija.

Si falta el archivo nuevo, puede que el cargador no haya llegado a su carpeta. Mueve una muestra desechable a la raíz del espacio de trabajo en vez de crear archivos repetidamente por todo el espacio.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referencia de «Actualiza la muestra del activador en Zapier»: integración de dosya con Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Actualiza la muestra del activador en Zapier»: integración de dosya con Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El editor muestra una muestra actual e identificable de dosya con las mismas claves que un evento real. La carpeta y la versión son correctas. El activador activo conserva el alcance del espacio de trabajo elegido antes.

## Guías relacionadas

- [Conecta dosya con Zapier](/integrations/zapier)
- [Resuelve problemas de Zapier](/troubleshooting/zapier)
