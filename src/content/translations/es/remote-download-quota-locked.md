---
{
  "articleId": "hc-remote-download-quota-locked",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve errores de cuota o destino bloqueado en descargas remotas",
  "summary": "Resuelve errores de almacenamiento y destinos de copia de seguridad bloqueados. Cuenta con la comprobación de cuota al finalizar y reintenta en una carpeta donde puedas escribir.",
  "category": "integrations",
  "articleSlug": "remote-download-quota-locked",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Resuelve errores de cuota o destino bloqueado en descargas remotas» con la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/durable-object.ts`, `apps/api/src/lib/ingest/register.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores de API correspondientes. No se describe comportamiento sin publicar.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "cuota y bloqueo de descarga remota",
    "detalles de errores de descarga remota",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c65cbcfde3b99dffc9e34324e1bb05e0fd7fe909b86be0e549c1575270e2165c"
}
---
La descarga remota comprueba el almacenamiento antes de empezar y al entrar en **Finalizing**. Al registrar el archivo, hace una reserva atómica. Si otras tareas consumen capacidad durante la transferencia, puede aparecer **Almacenamiento insuficiente** al finalizar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" alt="Cuatro pasos para resolver errores de cuota o destino bloqueado en descargas remotas: compara espacio libre y tamaño, contando las subidas simultáneas. Elige una carpeta fuera de las copias de seguridad con bloqueo vigente, que impide registrar archivos. Corrige capacidad o bloqueo y crea otra tarea: las fallidas no se reanudan. Espera a que termine Finalizing y comprueba que indique Completada. Verifica todos los bytes guardados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este esquema recorre la solución de errores de cuota o destino bloqueado en descargas remotas: «Compara espacio libre y tamaño, contando las subidas simultáneas», «Elige una carpeta fuera de las copias de seguridad con bloqueo vigente, que impide registrar archivos» y «Corrige capacidad o bloqueo y crea otra tarea: las fallidas no se reanudan». Termina en «Espera a que termine Finalizing y comprueba que indique Completada. Verifica todos los bytes guardados». <a class="workflow-map-full" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Otra comprobación final protege las copias de seguridad WordPress. Si la carpeta elegida está en una rama con bloqueo vigente, la fila indica **El destino es una copia de seguridad bloqueada** y no se registra ningún archivo allí.

## Antes de empezar

Anota el espacio de trabajo, la carpeta de destino, el tamaño en origen y el error exacto. Pueden impedir la descarga los límites del plan del propietario y del espacio de trabajo, el tamaño de archivo, la política de extensiones o los permisos de subida. La tabla de Descarga remota agrupa errores de almacenamiento en **Almacenamiento insuficiente**.

## Pasos

1. Abre la vista de almacenamiento del espacio de trabajo de destino. Compara la capacidad disponible con los bytes totales de la tarea fallida y deja margen para otras subidas activas.
2. Borra datos innecesarios o amplía la capacidad correspondiente. Actualiza hasta que se vea el nuevo espacio libre.
3. Si la fila indica **El destino es una copia de seguridad bloqueada**, elige una carpeta fuera de esa rama de copias de seguridad o espera a que termine el bloqueo. Repetir en la misma carpeta bloqueada volverá a dar error.
4. Vuelve a **Integraciones → Descarga remota** y selecciona de nuevo el espacio de trabajo activo y la carpeta donde verificaste que puedes escribir.
5. Envía la URL directa como tarea nueva. Las fallidas no se reanudan ni cambian de destino. Su X final solo las quita de la lista.
6. Espera a que termine **Finalizing** y comprueba que indique **Completada**. Confirma el tamaño completo en bytes del archivo en la carpeta elegida antes de quitar el error.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia de «Resuelve errores de cuota o destino bloqueado en descargas remotas»: página de Descarga remota de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve errores de cuota o destino bloqueado en descargas remotas»: página de Descarga remota de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La nueva tarea supera la comprobación inicial, la de finalización y la reserva atómica final. El archivo se registra una vez en un destino desbloqueado. La tarea fallida queda solo como historial que puedes quitar.

Si aún parece haber capacidad suficiente, comprueba las políticas de tamaño de archivo y extensiones del espacio de trabajo. Confirma que tus permisos de miembro permiten subir. El aviso inicial de API conserva la frase detallada de cuota, aunque la fila final use la etiqueta corta.

## Guías relacionadas

- [Resuelve problemas de descargas remotas](/integrations/remote-download-errors)
- [Inicia una descarga remota](/integrations/remote-download-start)
