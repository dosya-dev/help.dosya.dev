---
{
  "articleId": "hc-wordpress-plugin-install",
  "locale": "es",
  "revision": 1,
  "title": "Instala el complemento de copias de seguridad de WordPress de dosya",
  "summary": "Instala dosya Backup desde el ZIP oficial, revisa la programación por defecto, conecta tu espacio de trabajo y verifica la primera copia de seguridad en la nube antes de confiar en ella.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026; sin cuenta en producción ni instalación de cliente nativo. Funciones comprobadas en src/lib/wordpress-integration.ts; src/pages/integration/wordpress.astro; apps/wordpress/dosya-backup.php; apps/wordpress/bin/build; apps/wordpress/src/Wp/Plugin.php; apps/wordpress/src/Wp/SettingsSchema.php; apps/wordpress/src/Wp/Scheduler.php; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/SiteKeyStore.php; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php; apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php; apps/wordpress/src/Wp/Admin/templates/partials/status-card.php; apps/wordpress/src/Wp/Admin/AdminPage.php; apps/wordpress/assets/js/backups.js; apps/api/src/lib/wp/connect.ts; apps/api/src/lib/wp/site-auth.ts; apps/api/src/lib/plans.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/wordpress/tests/unit/Wp/ConnectorPkceTest.php; apps/wordpress/tests/unit/Wp/SettingsSchemaTest.php; apps/wordpress/src/Wp/Admin/Ajax.php; apps/wordpress/src/Wp/Admin/Connect.php; apps/api/src/pages/api/wp/connect/exchange.ts; apps/wordpress/src/Wp/Admin/ViewModel/RunningCard.php. Procedimiento del cliente externo contrastado con https://wordpress.org/documentation/article/manage-plugins/ y https://developer.wordpress.org/plugins/cron/. Los esquemas claro/oscuro muestran controles y resultados documentados, no capturas de la interfaz. Comprobación puntual del 23/10/2026: apps/wordpress/src/Wp/SiteKeyStore.php::seal devuelve un valor plain: si sodium_crypto_secretbox no está disponible; apps/wordpress/src/Wp/Admin/templates/dosya.php expone el aviso de clave sin cifrar. El texto de almacenamiento de claves conserva esa condición; se mantiene la fecha de revisión integral.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "instalar complemento WordPress de copias de seguridad en la nube",
    "paquete dosya-backup.zip",
    "requisitos WordPress 6.0 PHP 7.4",
    "botón Connect to dosya",
    "copia de seguridad WordPress verificada",
    "programación de copias de seguridad WordPress"
  ],
  "sourceRevision": 6,
  "sourceHash": "973039d6af2e1191bb13731a39f0e33ea7b83b7e726e9428af8c17f5c97582d8"
}
---
Instala **dosya Backup 0.3.0** con su ZIP oficial en WordPress y conecta el sitio a dosya para guardar copias de seguridad fuera del servidor. Instalación, autorización y primera copia son comprobaciones separadas. Puedes crear copias locales sin cuenta de dosya; subirlas a la nube exige la conexión del sitio.

## Revisa el sitio y la descarga

El complemento requiere **WordPress 6.0+**, **PHP 7.4+**, **PHP de 64 bits** y **conexión MySQL o MariaDB mediante mysqli**. Usa un administrador de WordPress con permiso para instalar y activar complementos. En multisitio, instálalo y gestiónalo desde la administración de la red. La página de dosya usa `manage_network_options`, frente a `manage_options` en un sitio único. Si el servicio de alojamiento desactiva la subida de complementos, debe permitirla antes de seguir el procedimiento del ZIP.

Descarga [dosya-backup.zip](https://dosya.dev/downloads/wordpress/dosya-backup.zip). Usa este paquete oficial de instalación manual, no un resultado de búsqueda con nombre parecido. Conserva el ZIP comprimido para subirlo a WordPress. Su carpeta superior es `dosya-backup` y contiene `dosya-backup.php` y el programador de tareas incluido.

Una activación nueva programa una copia **diaria a las 03:00** en la zona horaria configurada en WordPress para el sitio. Revisa **Schedule** enseguida si solo quieres copias manuales. Por defecto conserva **3 copias locales**, usa volúmenes de archivo comprimido de **64 MiB**, activa la copia de seguridad previa a restaurar y los correos de fallos, y desactiva los de éxito. La conservación local admite **1–30** copias y los volúmenes, **16–256 MiB**. Estos ajustes locales son independientes de la conservación en la nube.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" alt="Configura copias de seguridad WordPress: sube y activa dosya-backup.zip, revisa Schedule, conecta dosya y verifica la primera copia en la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La activación inicia la programación por defecto. La tarjeta Connected to dosya es una comprobación distinta de una copia de seguridad dosya · verified. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: instala y activa

1. En wp-admin, abre **Plugins → Add New Plugin** (**Add New** en algunas versiones de WordPress) y después **Upload Plugin**.
2. Elige `dosya-backup.zip`, pulsa **Install Now**, espera a que se instale y elige **Activate Plugin**. En multisitio, usa el control equivalente de activación de red.
3. Abre el menú de administración **dosya Backup**. Para conectar antes de hacer copias de seguridad, revisa **Schedule** y desactiva las automáticas hasta completar la configuración. De lo contrario, puede hacerse una copia solo local antes de la conexión.
4. Confirma la versión en la lista de complementos. Si no se activa, resuelve el requisito concreto en vez de reinstalar el mismo archivo comprimido.

Dos errores de activación son **dosya Backup needs 64-bit PHP.** y **dosya Backup needs a MySQL or MariaDB database connection.** Desactivan el complemento: no queda utilizable. Pide al alojamiento que corrija la arquitectura PHP o la configuración de base de datos. Sustituye un ZIP dañado o incompleto, o una dependencia del programador fallida, por un paquete oficial nuevo.

## Conecta el sitio al almacenamiento en la nube

1. En **dosya Backup → dosya**, pulsa **Connect to dosya**. Inicia sesión en dosya en el navegador y revisa la URL/nombre del sitio y el espacio de trabajo.
2. Elige un espacio de trabajo cuya pertenencia de dosya permita **Crear carpetas** y **Subir archivos**. Los miembros limitados a carpetas no pueden crear la carpeta del sitio en la raíz. Una dirección local/privada no es válida para un sitio conectado a la nube.
3. Autoriza el sitio y vuelve a wp-admin. Se usa un código único protegido por el desafío PKCE del sitio; no tienes que pegar una clave de API de cuenta en WordPress. Con PHP sodium, el sitio cifra su credencial dedicada con sus claves de seguridad. Sin sodium, guarda la clave sin cifrar y avisa de ello.
4. Confirma **Connected to dosya**, cuenta/espacio de trabajo y **Folder** en la tarjeta de conexión. **Open in dosya ↗** permite revisar ese destino.

WordPress conserva la conexión pendiente **15 minutos**; tras autorizarla, el código de intercambio dura **5 minutos** y solo se usa una vez. Si se interrumpe, reinicia desde Connect to dosya, sin reenviar el callback antiguo. dosya recibe la dirección y el nombre del sitio y las copias que hagas. Pueden incluir datos de la base y archivos del sitio: configura exclusiones o cifrado antes de guardar datos que no quieras subir.

Cada sitio recibe una credencial sin borrado, limitada a su carpeta de copias de seguridad. No da al servidor WordPress acceso normal a toda la cuenta por REST, WebDAV o S3. Las copias se guardan en **WordPress Backups** del espacio de trabajo autorizado y consumen almacenamiento de dosya. El plan efectivo limita conexiones, conservación y protección en la nube como sigue; la tarjeta actual muestra los valores configurados.

| Plan | Sitios conectados | Conservación máxima | Bloqueo máximo tras subir |
| --- | ---: | ---: | ---: |
| Free | 1 | 7 días | 24 horas |
| Starter | 3 | 30 días | 72 horas |
| Plus | 10 | 90 días | 168 horas |
| Pro | 25 | 180 días | 336 horas |
| Business | Sin límite | 365 días | 720 horas |

Los bloqueos de nube impiden sobrescribir o borrar hasta su caducidad, incluso desde tu cuenta. No subas pruebas confidenciales si esperas borrarlas enseguida. **Your dosya plan does not allow another connected site.** exige liberar una plaza de conexión o cambiar de plan antes de reintentarlo.

## Verifica el resultado con una primera copia de seguridad

En **Backups**, elige **Back up now**, selecciona **Database and files** para comprobar todo el sitio y pulsa **Start backup**. Mantén la página abierta al revisar el progreso. Action Scheduler ejecuta el trabajo en segundo plano; la página de administración abierta también puede hacerlo avanzar si no funcionan la ejecución en segundo plano/loopback. Un trabajo en cola no demuestra que llegasen bytes a dosya.

Espera una fila completada y revisa **Stored**. **dosya · verified** indica que dosya confirmó cada volumen. **dosya · not verified** indica subida con confirmación de volúmenes pendiente. Una copia de seguridad solo local sigue en el servidor; si no se subió o el almacenamiento está lleno, no es una copia de recuperación externa. Usa Open in dosya para revisar el destino y conserva una copia descargada para probar una restauración independiente antes de confiar en ella.

En **Schedule**, elige desactivada, diaria o semanal y verifica la próxima ejecución. La programación de WordPress depende de que el alojamiento/cron llegue al programador: las 03:00 son la hora prevista, no una garantía de finalización. Revisa las exclusiones, la conservación local y la entrega de correos de fallos. Se omite una ejecución si hay otro trabajo en curso. Restaurar es aparte y destructivo: puede sobrescribir la base de datos y los archivos actuales. No uses Restore para verificar la instalación.

## Resuelve un problema de configuración

| Mensaje/estado | Recuperación |
| --- | --- |
| **This connect link expired or was already used. Start again.** | Inicia otra conexión desde wp-admin y vuelve pronto tras autorizar. |
| **This connect link does not match the request this site started. Start again.** | Usa la solicitud del mismo sitio/navegador y abandona el callback antiguo. |
| **Could not reach dosya to finish connecting. Please try again.** | Revisa el HTTPS saliente del alojamiento y reinicia. |
| **Connection to dosya lost** tras cambiar claves de seguridad del sitio | Pulsa Connect again. Las nuevas sales no pueden leer la credencial cifrada antigua. Las copias en la nube siguen seguras. |
| **The site's folder in dosya no longer exists. Connect the site again.** | Investiga quién borró esa carpeta y vuelve a conectar. |
| **Session expired** en una acción de administración | Recarga/inicia sesión en wp-admin para renovar sesión y nonce de acción. |
| Trabajo bloqueado o subida fallida | Lee **Log**, revisa el disco local, el programador/cron y la red, e inspecciona la fila real antes de iniciar otro trabajo. |

## Actualiza, desactiva y elimina

Para actualizar por ZIP manual, guarda antes una copia de seguridad válida y sube el nuevo ZIP oficial desde la misma pantalla Plugins. Confirma la sustitución del complemento en WordPress. El código actualiza las tablas de trabajo por versión y conserva ajustes y conexión. Una instalación antigua sin ajustes guardados no adquiere la programación diaria nueva solo por actualizarse.

Desactivar elimina copias programadas y pasos en cola, pero conserva ajustes, datos de trabajos y conexión. Reactivar vuelve a habilitar la programación guardada. **Disconnect** revoca la conexión remota si puede acceder a ella y olvida la credencial local; intenta cancelar subidas abiertas. La confirmación dice **Backups already stored in dosya are kept.** Si no pudo contactar con dosya para revocar, revisa también allí el sitio conectado.

Borrar el código del complemento no limpia específicamente ajustes/tablas de trabajos guardados ni copias. Trata la retirada y el borrado de datos por separado: desconecta primero, conserva copias de recuperación y gestiona expresamente las copias locales/en nube y sus bloqueos. Haber activado el complemento no hace que las copias solo locales sobrevivan a la pérdida del servidor.

## Resultado esperado

WordPress muestra dosya Backup activo, la programación coincide con tu intención y la primera copia de seguridad en la nube está verificada en el espacio de trabajo elegido. Instalarlo no basta para tener una copia verificada.

## Guías relacionadas

- [Conecta un sitio WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad WordPress](/integrations/wordpress-backups)
