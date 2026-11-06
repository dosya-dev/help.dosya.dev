---
{
  "articleId": "hc-mobile-vault-transfer-progress",
  "locale": "es",
  "revision": 1,
  "title": "Consulta el progreso de transferencias de Vault en el móvil",
  "summary": "Consulta los bytes de subidas y descargas de Vault, reintenta subidas fallidas, resuelve fallos exclusivos de descarga y entiende el bloqueo tras cinco minutos.",
  "category": "files",
  "articleSlug": "mobile-vault-transfer-progress",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/mobile/src/vault/ui/TransferBar.tsx, apps/mobile/src/vault/store.ts, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx y apps/mobile/app/(tabs)/vault/file.tsx. No se probó el funcionamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "progreso de transferencias de Vault móvil",
    "Vault en la aplicación móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "4117b0decf4475559dc66893d1112ef22783d8bec9d4d7f2f3a53d177d514f62"
}
---
Las transferencias de Vault solo existen durante la sesión desbloqueada. Cada fila muestra el nombre del archivo y los bytes escritos como `_done_ de _total_`. Las filas completadas desaparecen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" alt="Transferencias de Vault móvil: mantén el espacio desbloqueado, reintenta la subida fallida en su misma fila, comprueba la entrada cifrada de destino y finaliza antes de cinco minutos en segundo plano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Transferencias de Vault móvil: mantén el espacio desbloqueado, reintenta la subida fallida en su misma fila, comprueba la entrada cifrada de destino y acaba antes del bloqueo tras cinco minutos en segundo plano. <a class="workflow-map-full" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una subida fallida muestra **No se pudo subir _nombre_.** y conserva **Reintentar** y **Cerrar**. Reintentar reutiliza la fila y el origen, sin dejar otra fila fallida que pudiera duplicar la subida. Una descarga fallida muestra **No se pudo descargar _nombre_.**, sin datos para reintentar. Ciérrala, vuelve a la carpeta y abre el archivo otra vez.

## Pasos

1. Mantén Vault desbloqueado y permanece en el espacio correspondiente durante la transferencia.
2. Lee el nombre y los bytes en la fila. Si se desconoce el total, solo se muestran los bytes completados.
3. Ante **No se pudo subir _nombre_.**, corrige la conexión o el vínculo al espacio de trabajo y pulsa **Reintentar** en esa misma fila.
4. Ante **No se pudo descargar _nombre_.**, pulsa **Cerrar**, vuelve a la carpeta del espacio y abre el archivo para iniciar otra descarga.
5. Cuando desaparezca una fila de subida completada, actualiza o revisa la carpeta de destino y abre la nueva entrada cifrada.
6. Acaba o abandona deliberadamente las transferencias antes de dejar Vault cinco minutos en segundo plano: el bloqueo automático cancela las descargas y borra la caché descifrada.

Las subidas pueden reintentar una vez el vínculo al espacio de trabajo tras una respuesta 412. **Cerrar** solo quita la fila de estado: pulsarlo durante una subida activa no la cancela. Cerrar una subida fallida también borra la copia sin cifrar de la caché del selector, por lo que desaparece **Reintentar**. Bloquear borra las filas, cancela las descargas a la caché y elimina los archivos descifrados de la sesión.

## Resultado esperado

La fila de una transferencia completada correctamente desaparece y la entrada subida está presente o el archivo descargado se abre desde la caché de la sesión. Una subida fallida sigue permitiendo reintentar. Una descarga fallida se reinicia cerrándola y reabriendo el archivo.

## Guías relacionadas

- [Configura Vault](/files/vault-setup)
- [Gestiona miembros de Vault](/files/vault-member-access)
