---
{
  "articleId": "hc-vault-clear-device-cache",
  "locale": "es",
  "revision": 1,
  "title": "Borra con seguridad la caché obsoleta de Vault del dispositivo",
  "summary": "Borra solo el estado local de Vault: espera a que acaben las transferencias, usa Bloquear y distingue los datos de espacios guardados del control irreversible para eliminar Vault.",
  "category": "files",
  "articleSlug": "vault-clear-device-cache",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts y packages/e2ee-client/src/file.ts el 2026-10-14. No se consultó el funcionamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "borrar caché de Vault del dispositivo",
    "recuperación y diagnóstico de Vault",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9eee254bd96f13bfc97434a972d99714ec673adcb98c8d69a86c886ca5898de1"
}
---
Los secretos de Vault solo están en memoria. El estado persistente web guarda datos no secretos: ID, nombres, referencias de propiedad, agrupación por espacio de trabajo y estado compartido. No guarda contraseñas de Vault, claves privadas o de recuperación, sesiones ni archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: esperar a las transferencias de Vault, pulsar Bloquear, borrar datos del sitio y descargar un archivo conocido del espacio esperado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El proceso usa controles existentes del navegador y de Vault, sin inventar un botón de restablecimiento en la aplicación. <a class="workflow-map-full" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Espera a que desaparezca el indicador de carga de Vault y a que cualquier subida muestre **Subido** o **No se pudo subir**. No hay cola persistente que puedas reanudar tras borrar el estado del navegador.
2. Pulsa **Bloquear** en la cabecera de Vault. Esto elimina de inmediato de la memoria la sesión, el espacio abierto, las entradas descifradas, la lista de miembros y el error actual.
3. Recarga Vault y desbloquéalo. Prueba primero este restablecimiento: conserva la lista local no secreta de espacios y obtiene el estado cifrado con una sesión nueva.
4. Si persisten nombres de espacios obsoletos, cierra sesión y borra los datos del sitio de dosya desde los ajustes del navegador. Se borran el registro `dosya_e2ee` de localStorage y otros datos del sitio. Tendrás que iniciar sesión otra vez.
5. Vuelve a **Vault** y desbloquéalo con la contraseña de Vault o **Usar clave de recuperación**. Espera a que dosya enumere los espacios disponibles para la identidad del servidor.
6. Abre el espacio y la carpeta esperados y descarga un archivo pequeño conocido. Si se descifra correctamente, los datos en la nube y la identidad actual siguen correspondiéndose.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Pantalla de recuperación de Vault con Clave de recuperación, Desbloquear, Usar contraseña y Eliminar Vault y empezar de nuevo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Tras borrar el estado local, reconstruye la sesión en memoria con la contraseña de Vault o la clave de recuperación guardada. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Evita el control equivocado.** **Eliminar Vault y empezar de nuevo** no limpia la caché. Elimina definitivamente tu identidad de Vault, concesiones de acceso y pertenencia a espacios tras confirmar la contraseña de la cuenta. Los demás miembros conservan sus identidades y acceso a los datos compartidos. La verificación en dos pasos con una aplicación de autenticación exige un código actual. Si usas códigos por correo, debes cambiar a una aplicación de autenticación antes de poder eliminar Vault.

## Resultado esperado

Una sesión nueva en memoria carga los metadatos cifrados y los archivos del espacio sin eliminar contenido del servidor. Si borras los datos del sitio, solo se pierden los datos no secretos del navegador. La identidad de Vault sigue intacta.

## Guías relacionadas

- [Recupera el acceso a Vault con credenciales guardadas](/files/vault-recovery)
- [Resuelve errores al desbloquear Vault](/troubleshooting/vault-unlock)
