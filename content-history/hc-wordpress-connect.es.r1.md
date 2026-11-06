---
{
  "articleId": "hc-wordpress-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta un sitio WordPress",
  "summary": "Conecta dosya Backup desde wp-admin, elige un espacio de trabajo permitido, aprueba el sitio y verifica su clave restringida de copias de seguridad, carpeta y estado.",
  "category": "integrations",
  "articleSlug": "wordpress-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. No se conectó ningún sitio de producción. Se comprobaron las afirmaciones con apps/wordpress/README.md; apps/wordpress/src/Wp/Plugin.php; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/Connect.php; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/web/src/pages/connect/wordpress.tsx; apps/api/src/lib/wp/connect.ts; apps/api/src/lib/plans.ts; apps/api/src/pages/api/wp/connect/authorize.ts; y apps/web/src/pages/connect/wordpress.test.tsx. Los esquemas describen los controles y resultados verificados. No son capturas de producción.",
  "related": [
    "hc-cloud-import-connect",
    "hc-contact-support"
  ],
  "keywords": [
    "copias de seguridad WordPress",
    "conectar WordPress",
    "integración WordPress",
    "subida de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "c0ec17ca9752810ab1a19dba869e4ed76a3b5d2fa929e85f9d12b00974169ce8"
}
---
Conecta el complemento dosya Backup desde WordPress, elige dónde guardar las copias fuera del servidor y aprueba una credencial específica para ese sitio. La conexión nunca pide tu contraseña de administrador de WordPress.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" alt="Esquema de conexión WordPress desde la pestaña dosya hasta la aprobación del espacio de trabajo y el estado Connected to dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Empieza en la pantalla dosya Backup del sitio. Aprueba el servidor y el espacio de trabajo que muestra el navegador. Después vuelve a la tarjeta de conexión. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de conectar

- El complemento requiere WordPress 6.0 o posterior, PHP 7.4 o posterior, PHP de 64 bits y MySQL o MariaDB mediante `mysqli`. No requiere la extensión ZIP de PHP.
- En una instalación de sitio único, inicia sesión con un rol con la capacidad `manage_options` de WordPress. En multisitio, usa un administrador de red con `manage_network_options`.
- La cuenta de dosya que aprueba debe pertenecer al espacio de trabajo elegido sin restricción de carpeta y tener `create_folders` y `upload_files`. Un miembro restringido a una carpeta no puede situar la carpeta del sitio en la raíz.
- El plan fija el máximo de sitios conectados y los topes de conservación y protección: Free 1 sitio / 7 días / 24 horas; Starter 3 / 30 / 72; Plus 10 / 90 / 168; Pro 25 / 180 / 336; Business sin límite / 365 / 720. Son límites, no ajustes asignados automáticamente. Las conexiones nuevas empiezan con 7 días de conservación y 24 horas de protección, con el tope del plan efectivo. Consulta **Retention** y **Protection** del sitio conectado para ver los valores reales.

## Pasos

1. En wp-admin, abre **dosya Backup**, selecciona la pestaña **dosya** y pulsa **Connect to dosya**.
2. Si dosya pide iniciar sesión, hazlo en ese navegador. No uses una URL de conexión guardada como marcador: WordPress guarda la solicitud pendiente 15 minutos. El código de aprobación de un solo uso dura 5 minutos.
3. En **Conectar _host_ a dosya**, compara el nombre y el servidor del sitio con la instalación WordPress desde la que empezaste.
4. En **Guardar copias en el espacio de trabajo**, elige el espacio de trabajo deseado. La página muestra sitios del plan, días de conservación y horas de inmutabilidad.
5. Pulsa **Permitir**. dosya crea `WordPress Backups/<site name> (<host>)`. Si el nombre ya existe, usa `(2)`, `(3)` u otro sufijo disponible.
6. Al volver el navegador a wp-admin, busca **Connected to dosya**. Confirma cuenta, espacio de trabajo, **Folder**, **Retention** y **Protection** antes de hacer una copia de seguridad.

La clave emitida del sitio puede escribir en su carpeta de copias de seguridad y registrarlas. No puede explorar el resto del espacio de trabajo, sobrescribir una copia ni borrar una copia protegida.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de integración de dosya con Zapier como contraste con WordPress: su clave se crea con Permitir, sin pegar una clave de API." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Otras integraciones permiten configurar claves de API. WordPress usa la aprobación específica **Connect to dosya**. No le asignes una clave con ámbito de acceso completo creada manualmente. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La tarjeta de wp-admin indica **Connected to dosya**, identifica el espacio de trabajo y la carpeta del sitio elegidos y ofrece **Open in dosya ↗** y **Disconnect**. La primera copia de seguridad puede guardarse en el servidor y una segunda copia puede subirse a la carpeta indicada.

## Si falla la conexión

- **Has alcanzado el límite de sitios conectados de tu plan.** Desconecta un sitio sin uso o elige un plan con mayor máximo.
- **You don't have permission to back up a site into this workspace.** Pide a un administrador del espacio de trabajo permisos para crear carpetas y subir archivos, o elige uno donde ya los tengas.
- **This connect link expired or was already used. Start again.** Vuelve a la pestaña **dosya** del complemento e inicia una solicitud nueva.
- **This connect link does not match the request this site started. Start again.** Usa la misma sesión wp-admin y su pestaña más reciente: el estado pertenece a una solicitud.
- **The site's folder in dosya no longer exists. Connect the site again.** Aprobar de nuevo crea otra carpeta y otra clave restringida. No restaura la carpeta borrada.
- **Connecting was cancelled. Nothing was changed.** Vuelve a empezar cuando quieras aprobar el sitio y el espacio de trabajo indicados.

## Guías relacionadas

- [Conecta una cuenta de la nube](/integrations/connect-cloud-account)
- [Contacta con soporte](/troubleshooting/contact-support)
