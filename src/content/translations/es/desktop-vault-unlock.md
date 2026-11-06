---
{
  "articleId": "hc-desktop-vault-unlock",
  "locale": "es",
  "revision": 1,
  "title": "Desbloquea Vault en la aplicación de escritorio",
  "summary": "Desbloquea Vault con su contraseña o una clave de recuperación de 32 bytes. Conoce la gestión local de claves y evita eliminar y reiniciar Vault irreversiblemente.",
  "category": "desktop",
  "articleSlug": "desktop-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-client/src/session.ts y apps/api/src/pages/api/e2ee/oprf-evaluate.ts. No se probó el comportamiento en producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "desbloquear Vault en escritorio",
    "Vault en la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "06d4ab08bd6c5440302a3328230ed4b9a07d53c38e4af91c2d3b39e09361a874"
}
---
Desbloquear reconstruye la sesión de cifrado en este ordenador. dosya nunca recibe la contraseña de Vault sin cifrar: el cliente la oculta criptográficamente para un intercambio OPRF verificado, aplica Argon2id localmente y descifra las claves privadas de identidad solo en memoria.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp" alt="Desbloqueo de Vault en escritorio: modos de contraseña y clave de recuperación, y navegador de espacios cifrados desbloqueado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la contraseña de Vault o la clave de recuperación que se mostró una sola vez y guardaste al configurarlo. <a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Inicia sesión en la cuenta correcta de dosya y mantén la conexión a internet para obtener la identidad y realizar el intercambio que refuerza la contraseña de Vault.
- Usa la contraseña de cifrado de Vault, que puede diferir de la de la cuenta. Esta última solo se pide para **Eliminar Vault y empezar de nuevo**.
- Si no tienes la contraseña de Vault, busca la clave de recuperación de 32 bytes mostrada una vez como 64 caracteres hexadecimales. Se ignoran espacios, guiones y saltos de línea añadidos al guardarla.

## Pasos

1. Abre **Vault** en la barra lateral. Espera a que compruebe si la cuenta ya tiene una identidad cifrada.
2. En **Desbloquear Vault**, introduce **Tu contraseña de Vault** y pulsa **Desbloquear**. Indica **Desbloqueando…** durante la derivación local de claves.
3. Para recuperar, pulsa **Usar clave de recuperación**, pega el valor en **Clave de recuperación** y pulsa **Desbloquear**. **Usar contraseña** vuelve al modo anterior.
4. Cuando aparezca el navegador de Vault, confirma **Cifrado de extremo a extremo** en la cabecera y que empiezan a cargarse tus espacios.
5. Pulsa **Bloquear** al alejarte del ordenador. Bloquear quita de la memoria de la aplicación la sesión activa, el espacio abierto, las entradas de carpeta y la lista de miembros.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Seguridad de Vault: identidad cifrada almacenada a distancia y claves desbloqueadas en el dispositivo local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El servicio guarda la identidad cifrada; las claves privadas desbloqueadas permanecen en el motor de cifrado de escritorio. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Errores y plazos de reintento

- **No se pudo comprobar el estado del cifrado.** deja la identidad sin determinar y ofrece **Reintentar**. No elijas configurar como solución: sustituir claves reales dejaría los datos cifrados existentes sin acceso.
- Una contraseña de Vault errónea produce **Contraseña de Vault incorrecta o identidad no encontrada.** Un valor de recuperación incorrecto produce **Esa clave de recuperación no desbloquea tu Vault.** Estos mensajes ocultan a propósito los detalles criptográficos internos.
- **El desbloqueo con clave de recuperación aún no está disponible en esta versión. Vuelve a intentarlo después de la próxima actualización.** Actualiza la aplicación antes de recuperar de nuevo.
- El punto de conexión OPRF autenticado limita por cuenta a 10 evaluaciones en 3.600 segundos mediante una ventana móvil dentro de un entorno aislado; no es un contador distribuido globalmente. Si devuelve **Too many requests**, deja de probar valores y respeta **Retry-After** o **X-RateLimit-Reset**, o usa la clave de recuperación guardada.

## Restablece solo como último recurso

Usa **Eliminar Vault y empezar de nuevo** solo si has perdido para siempre ambos métodos. Exige la **Contraseña de la cuenta** de dosya y marcar **Entiendo que mis archivos cifrados no se podrán recuperar después.** Si usas verificación en dos pasos con una aplicación de autenticación, exige **Código de dos factores**; admite hasta 10 caracteres sin espacios aunque el ejemplo dice **Código de 6 cifras**. La verificación en dos pasos por correo no puede completar esta reautenticación de una sola solicitud y devuelve **Destroying a vault is not available on accounts using email codes for two-factor authentication. Switch to an authenticator app in your security settings, then try again.**

Pulsar **Eliminar mi Vault** elimina la identidad de Vault, concesiones de acceso selladas y filas de pertenencia de esta cuenta. Conserva cabeceras de espacios de trabajo, índices de carpetas, manifiestos, fragmentos cifrados y registro de miembros para preservar los datos de los demás miembros de un espacio compartido. El texto cifrado antiguo queda ilegible para siempre para esta cuenta; configurarlo de nuevo crea claves distintas y no restaura el acceso anterior.

## Resultado esperado

Una contraseña de Vault o clave de recuperación válida desbloquea la sesión y muestra solo espacios cuyas claves puede abrir la cuenta. Los intentos fallidos mantienen Vault bloqueado. Eliminar la identidad es la única vía irreversible descrita aquí; nunca la uses para resolver problemas habituales.

## Guías relacionadas

- [Conoce Vault](/files/vault-overview)
- [Recupera Vault](/files/vault-recovery)
