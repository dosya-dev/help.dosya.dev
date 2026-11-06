---
{
  "articleId": "hc-wordpress-open-backup-folder",
  "locale": "es",
  "revision": 1,
  "title": "Abre la carpeta de copias de seguridad de un sitio de WordPress",
  "summary": "Abre la carpeta de dosya del sitio conectado que buscas. Verifica su ruta y copias de seguridad guardadas, y resuelve con seguridad la falta del control de carpeta.",
  "category": "integrations",
  "articleSlug": "wordpress-open-backup-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. No se cambió ninguna carpeta ni copia de seguridad de producción. Afirmaciones contrastadas con apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/api/src/lib/wp/names.ts; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; y apps/wordpress/src/Wp/Admin/templates/partials/connect-card.php. Las imágenes son esquemas de tareas e ilustraciones generales, no datos reales del almacenamiento.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "abrir carpeta de copias de seguridad de WordPress",
    "operaciones de copias de seguridad de WordPress",
    "carpeta de copias de seguridad de WordPress",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f9625c1221b8312e624346babc19f130289b72d54c00df90562a00d8b5a8b4a"
}
---
Cada conexión de WordPress aprobada recibe su propia carpeta bajo `WordPress Backups`. Ábrela desde la fila del sitio conectado para que los sitios de nombre parecido no te lleven a otras copias de seguridad.

<figure class="help-screenshot"><a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp" alt="Secuencia para abrir, desde la fila verificada de un sitio de WordPress, su carpeta de copias de seguridad en Archivos de dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba primero el nombre del sitio y el host. **Abrir carpeta** abre la carpeta raíz registrada para esa conexión. <a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Usa la cuenta de dosya que aprobó el sitio originalmente y abre **Integraciones → WordPress**.
2. En **Tus sitios de WordPress**, comprueba el nombre en negrita y el host que aparece en letra más pequeña. Así evitas confundir producción, pruebas y clones.
3. Selecciona **Abrir carpeta** en esa fila. Solo aparece si el registro de conexión tiene `root_folder_id`. Abre Archivos de dosya con esa carpeta seleccionada.
4. Revisa la ruta de navegación y el nombre. Conectar crea `WordPress Backups/<site name> (<host>)`. Si ya existe, añade `(2)`, `(3)` u otro sufijo libre en vez de reutilizar la carpeta de otro sitio.
5. Examina los archivos normales de esa ubicación. Compara fechas y tamaños de las copias de seguridad con la pestaña **Backups** de WordPress antes de descargar o restaurar un conjunto.
6. Para abrir el mismo destino desde wp-admin, entra en **dosya Backup → dosya** y elige **Open in dosya ↗**. El dato **Folder** debe coincidir con el destino de la web.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vista de la integración de WordPress desde la que se abre la carpeta del sitio conectado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Empieza en la vista general de WordPress. Usa el destino de la fila en vez de buscar por un título de sitio que podría repetirse. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Archivos de dosya abre la raíz asignada al sitio de WordPress elegido. La ruta visible coincide con la conexión examinada. Abrir la carpeta es una operación de lectura: no inicia copias de seguridad, no restaura WordPress ni cambia la conservación.

## Si falta Abrir carpeta o abre otro destino

- Si falta **Abrir carpeta**, la lista de sitios no recibió el ID de carpeta raíz. Actualiza la página y revisa **dosya Backup → dosya** en wp-admin por si indica **The site's folder in dosya no longer exists. Connect the site again.**
- Si iniciaste sesión con otro miembro del espacio de trabajo, quizá no aparezca el sitio. Esta página lista los sitios de la cuenta de dosya que los conectó.
- Si se eliminó la carpeta, reconectar crea otra clave restringida y una carpeta nueva de nombre único. No reconstruye los archivos eliminados.
- Si no reconoces el host o el nombre, detente antes de descargar o restaurar nada y resuelve un posible aviso de clonación en la tabla de sitios conectados.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad de WordPress](/integrations/wordpress-backups)
