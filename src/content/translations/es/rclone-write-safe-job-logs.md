---
{
  "articleId": "hc-rclone-write-safe-job-logs",
  "locale": "es",
  "revision": 1,
  "title": "Guarda registros seguros de tareas de rclone",
  "summary": "Registra tiempos, recuentos, código de salida y errores útiles de rclone. Excluye claves de API, secretos de configuración y rutas de archivos sensibles de los registros compartidos.",
  "category": "integrations",
  "articleSlug": "rclone-write-safe-job-logs",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Guarda registros seguros de tareas rclone» frente a la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/rclone.tsx`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/rclone.ts`, `packages/prod-smoke/src/rclone-config.ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes; no se describe comportamiento sin publicar.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone registros seguros de tareas",
    "detalles de automatización rclone",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7319952e365df4898e0fc3aa27001a2aff9362f82a06f45891e06185ae073eab"
}
---
La página publicada de rclone de dosya configura una conexión remota nativa `dosya:` con clave de API, ID de espacio de trabajo y `https://api.dosya.dev`. Un registro útil explica qué pasó sin copiar la credencial ni el archivo de configuración completo a solicitudes de soporte, chat o salida CI.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" alt="Cuatro fases: revisa los límites de la clave dedicada, el espacio de trabajo, la carpeta y el ámbito de protocolo; prueba lsf sin cambios y con tiempos de espera finitos, registra la versión de rclone y el código de salida; oculta claves, URL firmadas y rutas sensibles sin perder tiempos ni errores; busca secretos en el registro final y conserva recuentos y estado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema crea registros seguros de tareas de rclone: «Revisa los límites de la clave dedicada, el espacio de trabajo, la carpeta y el ámbito de protocolo», «Prueba lsf sin cambios y con tiempos de espera finitos, registra la versión y el código de salida», «Oculta claves, URL firmadas y rutas sensibles sin perder tiempos ni errores» y «Busca secretos en el registro final y conserva recuentos y estado». <a class="workflow-map-full" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Usa una clave de API dedicada cuyos permisos, espacio de trabajo, carpeta, protocolo, IP, horario y caducidad se ajusten a esta automatización. El formulario web muestra el secreto una vez; la configuración de rclone publicada lo guarda como `api_key`. Trata la clave y el archivo de configuración como secretos.

El ejecutor de pruebas de producción del repositorio fija límites de fallo probados: tiempo de espera de conexión `15s`, de operación `60s`, un reintento de alto nivel, dos de bajo nivel y un máximo estricto de duración del proceso `120s`. Acotan un fallo sin supervisión y dejan un código de salida para registrar.

## Pasos

1. Abre **Perfil → Claves API**, crea o identifica la clave restringida de esta tarea y confirma su alcance de espacio de trabajo y carpeta antes de ejecutar rclone.
2. Guarda la credencial en la configuración de rclone protegida que indica `rclone config file`. No pongas `dos_…`, una clave secreta S3 ni el contenido de configuración en comandos ni en la cabecera del registro.
3. Ejecuta una prueba inocua `rclone lsf dosya:` con esa configuración y tiempos de espera para fallar pronto. Anota la hora de inicio en UTC, la versión de rclone, la operación y el código de salida.
4. Pon `--` antes de los archivos para que un nombre válido como `-x.bin` no se interprete como opción. Registra etiquetas de origen y destino sin datos sensibles en vez de rutas completas confidenciales.
5. Captura stdout o stderr necesarios para diagnosticar, pero oculta claves de API, cadenas Bearer, URL firmadas, contraseñas, tokens y nombres confidenciales antes de sacar el registro de su almacenamiento restringido.
6. Confirma que incluye duración, recuentos transferidos o comprobados, estado final de salida y el primer error que permita actuar. Busca `dos_`, `secret_access_key` y `Authorization`: no debe haber resultados.

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="«Guarda registros seguros de tareas de rclone»: página general de rclone de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Guarda registros seguros de tareas de rclone»: página general de rclone de dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El registro indica cuándo se ejecutó la tarea de rclone, qué modo seguro usó, qué intentó y por qué funcionó o falló. Conserva tiempos y recuentos suficientes para reproducir el problema, sin material de autenticación ni nombres protegidos.

Si rclone no acaba, aplica reintentos y tiempos de espera finitos antes de registrar otra ejecución. Si falta la configuración, usa `rclone config file` y verifica los permisos: la versión Snap con aislamiento estricto puede no leer rutas ocultas o temporales.

## Guías relacionadas

- [Usa rclone con dosya](/integrations/rclone)
- [Simula una sincronización de rclone](/integrations/rclone-sync-dry-run)
