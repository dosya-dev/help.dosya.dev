---
{
  "articleId": "hc-sftp-retry-interrupted-transfer",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta una transferencia SFTP interrumpida",
  "summary": "Recupera una transferencia SFTP interrumpida: reanuda solo descargas sin cambios, reinicia subidas desde el byte cero y verifica todos los bytes.",
  "category": "integrations",
  "articleSlug": "sftp-retry-interrupted-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, packages/test-harness/tests/sftp.int.test.ts y apps/help/src/content/articles/sftp-resume-transfer.md. No se interrumpió ninguna transferencia de producción. Corrección puntual contrastada el 23/10/2026 con apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts y apps/api/src/lib/kv-cache.ts. Se distinguieron TTL de cachés SFTP y propagación aparte de cachés de autorización API. Se matizaron latencia configurable de listados y sustitución de versiones cuando corresponde. La revisión integral y las capturas conservan su alcance original. No hubo acciones de producción.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "reintentar transferencia SFTP interrumpida",
    "fiabilidad de conexiones SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "9b8945d5dc1d53631311e990ef3fb5d4ddca142854a50b49b1551f83b99a97ec"
}
---
La pasarela SFTP recupera descargas y subidas de forma distinta. Las lecturas admiten desplazamientos para reanudar una descarga remota sin cambios. Los identificadores de escritura empiezan vacíos y solo se guardan en CLOSE. El servidor no recarga el prefijo existente. No uses Resume, Append, `reput` ni `put -a` para subir: pueden faltar los bytes del prefijo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" alt="Cuatro pasos: identifica la transferencia interrumpida, reanuda solo una descarga sin cambios, reinicia la subida incompleta y verifica respuesta CLOSE y bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: identifica la transferencia interrumpida, reanuda solo una descarga sin cambios, reinicia la subida incompleta y verifica respuesta CLOSE y bytes. <a class="workflow-map-full" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una subida interrumpida sin CLOSE correcto normalmente no deja un archivo remoto guardado. Si el cliente perdió la respuesta tras guardarlo, puede existir un archivo completo o una versión nueva. Comprueba dosya antes de repetir para evitar una sustitución innecesaria.

## Pasos

1. Anota si falló subida o descarga, rutas de origen y destino, último mensaje y tamaños visibles a ambos lados. Aún no pulses un botón genérico **Resume**.
2. Para descargas, confirma que nombre remoto, tamaño en bytes y versión no cambiaron desde que empezó la copia local parcial. Si cambió algo, borra o aísla esa copia y empieza desde el byte cero.
3. Reanuda una descarga sin cambios con la lectura por desplazamientos del cliente. Compara tamaño final y suma de comprobación local con un origen fiable. dosya sirve lecturas grandes desde una caché de intervalos acotada cuando el archivo llega a 64 MiB.
4. Para subidas, revisa la carpeta de destino en **Archivos** de dosya y vuelve a listar por SFTP. Conserva un destino ya completo. Si no lo está, reinicia todo el archivo local desde el desplazamiento cero con un nombre temporal único.
5. Espera la respuesta CLOSE final de la subida reiniciada. Compara nombre y tamaño en el listado remoto y descárgala para verificar su suma de comprobación. Solo tras verificar debes sustituir o quitar otra copia.
6. Ante API 429 respeta la espera indicada. Si CLOSE es ambiguo tras un error de red o 5xx, vuelve a revisar el destino antes de escribir otra vez. Conserva ambos archivos si difiere el contenido.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página SFTP de dosya: tarjeta Transfer con put y get, las dos direcciones que hay que distinguir antes de recuperar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página SFTP de dosya: tarjeta Transfer con put y get, las dos direcciones que hay que distinguir antes de recuperar. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una subida completa a un nombre de archivo existente usa versiones de dosya. Puede sustituir los bytes actuales y conservar una versión anterior según las reglas de retención. Reiniciar con otro nombre evita cambiar los bytes actuales hasta verificar. La pasarela actual no guarda subidas vacías.

El máximo de subida desplegado es 352 MiB. Políticas del espacio de trabajo, almacenamiento restante o límites de rol o credencial pueden rechazar un archivo menor. Si supera el máximo activo, usa otra vía de subida admitida, sin trucos con desplazamientos.

## Resultado esperado

La descarga sin cambios se reanuda hasta un archivo local completo verificado, o la subida reinicia desde el byte cero y guarda una sola copia remota verificada. Ningún prefijo parcial se trata como subida válida de dosya.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Resuelve problemas de SFTP](/troubleshooting/sftp)
