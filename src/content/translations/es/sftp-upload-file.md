---
{
  "articleId": "hc-sftp-upload-file",
  "locale": "es",
  "revision": 1,
  "title": "Sube un archivo por SFTP",
  "summary": "Sube un archivo por SFTP de dosya, espera a que CLOSE lo guarde, verifica los bytes remotos y evita reanudaciones y archivos vacíos no admitidos.",
  "category": "integrations",
  "articleSlug": "sftp-upload-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/dosya-sftp.service y packages/test-harness/tests/sftp.int.test.ts. No se subieron archivos de producción.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "subir archivo por SFTP",
    "operaciones del cliente SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e933a71af1b56ed4f037188922c17cf80eaac5e4a35c55b879fc97420ee372a"
}
---
SFTP recibe fragmentos de escritura durante la transferencia, pero no empieza la subida a la nube de dosya hasta que el cliente cierra el archivo. Lo decisivo es un CLOSE correcto, seguido del nombre y tamaño remotos esperados. Una barra al 100 % antes de esa respuesta no es confirmación final.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige una carpeta de dosya con permiso de escritura, comprueba el límite por archivo, sube desde el byte cero con un nombre único y espera el resultado final de CLOSE." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: elige una carpeta de dosya con permiso de escritura, comprueba el límite por archivo, sube desde el byte cero con un nombre único y espera el resultado final de CLOSE. <a class="workflow-map-full" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Usa una clave de **Acceso completo** con un cliente normal que explore y suba. Una clave de **Solo subidas** envía bytes, pero no descarga y a menudo no permite los listados que espera un cliente gráfico. El rol del espacio de trabajo debe permitir SFTP y subidas de archivos por separado.

## Pasos

1. Conéctate a `sftp.dosya.dev:2222`, abre el espacio de trabajo previsto y entra en una carpeta existente con permiso de escritura. Confirma la ruta de destino antes de elegir el archivo local.
2. Elige un origen no vacío que no supere el máximo SFTP por archivo. El servicio desplegado fija 352 MiB. La política de tamaño del espacio de trabajo, los límites de clave o rol, la cuota y las reglas de extensión pueden reducirlo.
3. Sube con nombre único mediante `put` o **Upload** del cliente. No añadas al final ni reanudes: la escritura empieza sin el prefijo antiguo y se rechazan los modos no admitidos de lectura/escritura o añadido.
4. Mantén abierta la sesión tras acabar el contador de bytes. Espera el resultado final de CLOSE: aún puede indicar **Permission denied**, `close failed: API 429`, detalles de política o cuota, o **access to this workspace was revoked while the upload was in flight**.
5. Vuelve a listar la carpeta y compara el tamaño remoto con el origen local. Abre **Archivos** de dosya en el mismo espacio de trabajo y verifica nombre y ubicación. Tras guardar correctamente, se invalida la caché del directorio.
6. Descarga a otra ruta local y compara SHA-256 si necesitas verificar la integridad. Borra la prueba desechable solo por un procedimiento de borrado autorizado y tras esa comparación.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página general SFTP de dosya: la fase de transferencia muestra put para enviar un archivo local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página general SFTP de dosya: la fase de transferencia muestra put para enviar un archivo local. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Subir con un nombre existente pasa su ID al proceso de subida de versiones. Cambia los bytes actuales y añade una versión, sin crear una copia independiente. Conserva el original o usa otro nombre antes de reemplazarlo. Actualmente, un CLOSE de cero bytes no crea archivo.

La pasarela reintenta respuestas seguras de límite de solicitudes y ciertas partes multiparte, pero no permite reanudar una subida de forma persistente tras desconectar la sesión. Si el cierre es ambiguo, revisa el destino y las versiones antes de repetir.

## Resultado esperado

CLOSE finaliza correctamente. El listado remoto y Archivos de dosya muestran el nombre, la carpeta y el tamaño en bytes previstos. Una copia descargada coincide con el origen local. Cualquier sobrescritura se reconoce como nueva versión actual.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Conecta por SFTP con una clave restringida](/integrations/sftp-restricted-key)
