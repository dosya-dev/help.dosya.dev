---
{
  "articleId": "hc-rclone-schedule-copy-job",
  "locale": "es",
  "revision": 1,
  "title": "Programa una copia con rclone",
  "summary": "Programa una copia probada de rclone con rutas absolutas, configuración protegida, registros persistentes y captura del código de salida. Verifica la primera ejecución desatendida.",
  "category": "integrations",
  "articleSlug": "rclone-schedule-copy-job",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-copy-vs-sync.md, apps/web/src/pages/integrations/webdav.tsx y apps/api/src/lib/webdav/auth.ts. No se probó en producción «Programa una copia con rclone». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "programar tarea de copia con rclone",
    "automatización con rclone",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9bd706ffd82233559a7a83025a12972acf31a1a8ab71dc6b5aabc5c5c31ae3f3"
}
---
Programa solo un `rclone copy` ya verificado. `copy` conserva las rutas que solo existen en el destino, pero puede reemplazar un archivo de dosya del mismo nombre con una versión nueva. Aísla el destino y conserva registros.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" alt="Cuatro pasos: verifica una copia manual, usa rutas absolutas protegidas, programa ejecuciones sin solapamientos y comprueba la primera." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: verifica una copia manual, usa rutas absolutas protegidas, programa ejecuciones sin solapamientos y comprueba la primera. <a class="workflow-map-full" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Ejecuta el comando exacto a mano con `--dry-run` y luego sin él con un archivo inocuo. Verifica el destino antes de programarlo.
2. Localiza las rutas absolutas del ejecutable rclone, origen, configuración y directorio de registros. El programador puede tener PATH, carpeta personal y directorio de trabajo distintos a los del terminal.
3. Pon el comando probado en un script protegido, con rutas absolutas de rclone, origen, conexión remota, configuración y archivo de registro.
4. Evita solapar la ejecución anterior con el bloqueo o la función de instancia única de la plataforma. Guarda la clave de API en la configuración restringida, no en crontab ni en el historial de comandos.
5. Añade la entrada cron de POSIX o la acción de Windows Task Scheduler con la cuenta de servicio prevista, ruta absoluta del script y directorio de trabajo elegido expresamente.
6. Inicia una ejecución programada ahora. Guarda el código de salida, lee el registro nuevo, lista el destino de dosya y compara una muestra descargada antes de dejar que siga el horario normal.

Un script POSIX puede ejecutar `/usr/local/bin/rclone copy /srv/export dosya-webdav:All/nightly --config /etc/rclone/dosya.conf --log-file /var/log/rclone/nightly.log --log-level INFO`.

Limitar una clave a una carpeta o espacio de trabajo reduce el alcance del programador, pero no supera los permisos del miembro. Revocarla impide futuras ejecuciones sin borrar lo copiado. Reemplazar un archivo del mismo nombre añade historial de versiones y consume almacenamiento.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referencia de «Programa una copia con rclone»: página general de rclone en dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Programa una copia con rclone»: página general de rclone en dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La primera ejecución desatendida usa configuración y rutas previstas, genera un registro persistente y un destino verificado y registra un fallo si falla la transferencia o el comando que la verifica.

`Unknown remote`, `config file not found` y los errores del origen local suelen revelar un entorno distinto de la cuenta de servicio. Corrige ese entorno. No copies el secreto a una ubicación legible por cualquiera.

## Guías relacionadas

- [Usa rclone con dosya](/integrations/rclone)
- [Simula una sincronización con rclone](/integrations/rclone-sync-dry-run)
