---
{
  "articleId": "hc-vault-setup",
  "locale": "es",
  "revision": 1,
  "title": "Configura y desbloquea Vault de dosya",
  "summary": "Crea tu identidad cifrada, guarda la clave de recuperación que se muestra una sola vez, entra en Vault y bloquéalo o desbloquéalo en visitas posteriores.",
  "category": "files",
  "articleSlug": "vault-setup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisadas la identidad inicial, el diálogo único de clave de recuperación, el desbloqueo con contraseña de Vault y el bloqueo manual con la aplicación web local actual el 2026-10-12. La clave mostrada es ficticia y aislada. Comprobación específica el 23/10/2026: apps/web/src/components/e2ee/unlock-gate.tsx muestra SetupCard automáticamente si hasIdentity es false. Configurar el cifrado es su CardTitle, no el botón. El formulario usa common.action.setUp tras los dos campos de contraseña. Confirmada la distinción entre encabezado y acción en los catálogos web inglés y turco. Se conserva la fecha original de revisión completa. Sin configuración de Vault en producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-two-factor"
  ],
  "keywords": [
    "configurar Vault",
    "contraseña de Vault",
    "clave de recuperación",
    "desbloquear Vault",
    "bloquear Vault",
    "identidad cifrada"
  ],
  "sourceRevision": 2,
  "sourceHash": "cec3e0920c19ff63f49876bc3eee9f70a5fec2314dbc29e880c20949099ed3e1"
}
---
Configurar Vault crea la identidad cifrada para abrir sus espacios. Exige una contraseña de Vault independiente y genera una clave de recuperación que se muestra una vez durante la configuración.

## Antes de empezar

- Usa un dispositivo de confianza y una sesión privada del navegador.
- Prepara un gestor de contraseñas o una ubicación segura sin conexión para la clave de recuperación.
- Elige una contraseña de Vault única que puedas conservar. La de tu cuenta no la sustituye.
- Completa la configuración sin compartir ni grabar la pantalla de la clave.

## Pasos: crea la identidad de Vault

1. Inicia sesión en dosya y abre **Vault**.
2. En una cuenta nueva, espera a que acabe la comprobación de identidad. El formulario aparece solo bajo **Configurar el cifrado**. Ese encabezado no es un botón.
3. Escribe una contraseña de Vault segura y repítela exactamente.
4. Lee el aviso de recuperación y elige **Configurar** bajo los campos de contraseña.
5. Cuando aparezca **Guarda tu clave de recuperación**, copia la clave entera al gestor de contraseñas o a un registro seguro sin conexión.
6. Verifica que esté completa antes de elegir **Ya la he guardado**. La configuración no vuelve a mostrarla.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Configuración inicial de Vault: contraseña de Vault nueva, confirmación idéntica y aviso de recuperación." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Crea una contraseña de Vault independiente. dosya no puede restablecerla ni recuperar los archivos cifrados si también pierdes la clave de recuperación. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Diálogo de Vault para guardar la clave de recuperación: clave ficticia, indicaciones de almacenamiento y botón de confirmación que se muestran una vez tras configurar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Guarda la clave de recuperación antes de cerrar este diálogo único. La clave de la captura es ficticia y no desbloquea ningún Vault. Nunca publiques ni envíes la tuya real. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: desbloquea y bloquea Vault después

1. Abre **Vault** con la sesión iniciada.
2. Introduce la contraseña de Vault y elige **Desbloquear**.
3. Trabaja en el espacio necesario.
4. Al acabar, usa el control de bloqueo. Este borra de la memoria la sesión activa de Vault.
5. Introduce de nuevo la contraseña de Vault cuando necesites acceso.

## Resultado esperado

Tras la configuración o el desbloqueo, Vault muestra **Mis espacios** y los espacios de **Compartido conmigo** disponibles para tu cuenta. Bloquear vuelve a la pantalla de desbloqueo sin borrar datos cifrados.

## Límites y precauciones

- La clave de recuperación se muestra una vez. No hay otra pantalla para volver a verla.
- Perderla junto con la contraseña de Vault deja ilegibles los archivos cifrados existentes.
- El autocompletado puede confundir la contraseña de cuenta y la contraseña de Vault. Comprueba el valor antes de enviar.
- Las claves activas se mantienen durante la sesión desbloqueada del navegador. Bloquea Vault antes de que otra persona use el dispositivo.

## Solución de problemas

**Las contraseñas de Vault no coinciden.** Repite ambos valores con cuidado. Revisa la distribución del teclado, mayúsculas y sugerencias del gestor de contraseñas.

**La clave de recuperación guardada parece incompleta.** No cierres el diálogo único. Cópiala otra vez y verifica su principio y final en el destino seguro.

**La contraseña no desbloquea Vault.** Usa la contraseña de Vault, no la de inicio de sesión de dosya. Si la perdiste, cambia al desbloqueo con clave de recuperación.

**Vault se bloquea al actualizar o abrir otra sesión.** Desbloquéalo. Las claves no se guardan como secreto reutilizable en el almacenamiento normal del navegador.

## Guías relacionadas

- [Entiende Vault](/files/vault-overview)
- [Sube y descarga archivos cifrados de Vault](/files/vault-files)
- [Recupera el acceso a Vault](/files/vault-recovery)
- [Configura la verificación en dos pasos](/account/two-factor)
