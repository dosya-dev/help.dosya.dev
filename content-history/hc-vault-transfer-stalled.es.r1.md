---
{
  "articleId": "hc-vault-transfer-stalled",
  "locale": "es",
  "revision": 1,
  "title": "Diagnostica una transferencia de Vault atascada",
  "summary": "Diagnostica subidas y descargas de Vault que parecen atascadas, teniendo en cuenta el trabajo en memoria y el procesamiento de archivos uno a uno. Reintenta sin duplicar lo ya completado.",
  "category": "files",
  "articleSlug": "vault-transfer-stalled",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx y packages/e2ee-client/src/file.ts el 2026-10-14. No se consultó el funcionamiento en producción. Esta revisión está pendiente de publicación. Comprobación puntual del código el 23/10/2026: se verificó que fileDeps de apps/web/src/stores/e2ee.ts captura referencias a la sesión y al espacio por cada subida o descarga asíncrona. Bloquear borra las referencias activas del motor y del estado sin señal de cancelación. Se distinguió el bloqueo de una cancelación garantizada. Se conserva la fecha original de revisión completa. No se realizó ninguna acción de Vault en producción.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "transferencia de Vault atascada",
    "recuperación y diagnóstico de Vault",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "65bc8c4cb4f22292e193f4d1909feef619d22c339191b344424e2da56121ce77"
}
---
La interfaz actual de Vault usa un estado ocupado común, sin progreso por archivo. En cada subida, lee en la memoria del navegador los archivos elegidos, los cifra y los sube uno tras otro, actualiza la carpeta y muestra un aviso de éxito o error.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: esperar al estado ocupado de Vault, comprobar conexión y almacenamiento, leer el error exacto y reintentar un archivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa refleja las transferencias actuales con un único estado ocupado, no una cola inexistente. <a class="workflow-map-full" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Mantén la pestaña de Vault abierta mientras se vea el indicador de carga. Recargar o borrar los datos del sitio puede interrumpir la operación y no hay cola para reanudarla. Bloquear borra la sesión activa de la interfaz, pero no garantiza cancelar la transferencia: el trabajo que ya conserva su estado de cifrado o una solicitud en curso pueden completarse. Desbloquea y actualiza el destino antes de reintentar.
2. En una subida de varios archivos, espera a que acaben los anteriores antes de dar el último por atascado. `uploadFiles` los procesa uno a uno y solo informa del éxito tras actualizar la carpeta.
3. Comprueba la conexión del navegador, el almacenamiento del espacio de trabajo activo, la política de subida y que el espacio esté vinculado a un espacio de trabajo existente. Ante un rechazo por falta de vínculo, el estado web vincula el espacio al espacio de trabajo activo y reintenta una vez.
4. Lee el error rojo de Vault y el aviso. Los errores de subida usan **No se pudo subir** con la acción **Denunciar**; los de descarga, **No se pudo descargar**. Los mensajes predeterminados son `No se pudo subir el archivo.` y `No se pudo descargar el archivo.`
5. Actualiza la carpeta antes de reintentar. Puede que la operación se haya confirmado aunque la actualización o el aviso final fallen. Mira si ya existe el nombre.
6. Reintenta un archivo pequeño o una descarga cada vez. Vault divide el texto sin cifrar en fragmentos de un máximo de 4 MiB, pero el estado web mantiene en memoria el archivo elegido o la descarga reconstruida.

**Recuperación ante cambios simultáneos.** El cliente cifrado puede volver a sellar y reintentar la confirmación de un archivo hasta cinco veces si cambia la clave del espacio de trabajo. Si sigue cambiando, puede devolver un error en vez de esperar indefinidamente.

**Sin garantía en segundo plano.** El flujo web de Vault no promete seguir transfiriendo si cierras la pestaña o el dispositivo entra en reposo. Con archivos grandes, mantén el navegador activo y evita llenar la memoria con muchas pestañas simultáneas.

## Resultado esperado

El elemento reintentado aparece una sola vez en la carpeta cifrada actualizada o muestra un error concreto que puedes comunicar. No dependes de un porcentaje de progreso ni de una cola reanudable que la interfaz actual de Vault no ofrece.

## Guías relacionadas

- [Recupera y reabre una identidad de Vault](/files/vault-recovery)
- [Resuelve problemas con la contraseña de Vault y la clave de recuperación](/troubleshooting/vault-unlock)
