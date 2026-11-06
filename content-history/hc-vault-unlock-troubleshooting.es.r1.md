---
{
  "articleId": "hc-vault-unlock-troubleshooting",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve los problemas para desbloquear Vault",
  "summary": "Diagnostica fallos del estado de cifrado, la contraseña de Vault y la clave de recuperación sin exponer secretos ni destruir por error un Vault cifrado.",
  "category": "troubleshooting",
  "articleSlug": "vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 12/10/2026: reintento del estado de identidad, fallos genéricos de contraseña y clave de recuperación y protección del reinicio destructivo en la web y su almacén de estado. La captura no contiene secretos reales. Comprobación del 23/10/2026 en apps/api/src/pages/api/e2ee/user-keys.ts y user-keys.delete.unit.test.ts: eliminación solo de identidad, concesiones y pertenencias del solicitante; datos compartidos conservados. Se corrigió el alcance de la pérdida irreversible de acceso. Confirmadas reautenticación con contraseña de cuenta/TOTP y negativa expresa para 2FA por correo. Se conserva la fecha original de revisión completa. Sin acciones de Vault en producción.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Vault no se desbloquea",
    "contraseña de Vault incorrecta",
    "clave de recuperación rechazada",
    "error en el estado de cifrado",
    "problemas con Vault",
    "aviso de eliminación de Vault"
  ],
  "sourceRevision": 2,
  "sourceHash": "1b55c18384e87f6f99519802c3f64d35a8d178948c41e7bc8870c96dd56cc133"
}
---
Un fallo al desbloquear Vault suele ocurrir en una de tres fases: dosya no puede comprobar si existe la identidad cifrada, se rechaza la contraseña de Vault o se rechaza la clave de recuperación. Identifica la fase antes de cambiar nada.

## Antes de empezar

- Mantén abierta la sesión de Vault ya desbloqueada en cualquier dispositivo de confianza.
- No envíes la contraseña de Vault ni la clave de recuperación a soporte ni las pegues fuera del formulario de desbloqueo de Vault.
- Revisa la distribución del teclado, el bloqueo de mayúsculas y la selección del gestor de contraseñas.
- Considera **Eliminar Vault y empezar de nuevo** una pérdida definitiva de datos.
- Si dudas del estado del servicio o la conexión, resuélvelo antes de probar secretos repetidamente.

## Pasos para identificar y resolver el fallo

1. Abre **Vault** y lee el título de la tarjeta y el error exactos.
2. Si indica **No se pudo comprobar el estado del cifrado.**, comprueba la conexión y pulsa **Reintentar**. No crees otra identidad: la aplicación aún no sabe si existe la anterior.
3. Si indica **Desbloquear Vault**, introduce la contraseña específica de Vault. La contraseña de tu cuenta de dosya es otra credencial.
4. Si la rechaza, revisa el teclado y el autocompletado y escríbela a mano una vez. El fallo es genérico a propósito para no revelar detalles de la identidad cifrada.
5. Si no tienes la contraseña de Vault, pulsa **Usar clave de recuperación** y pega la clave completa guardada al configurar. Se ignoran los espacios y los guiones.
6. Tras desbloquear con la clave de recuperación, abre o descarga un archivo conocido para confirmar que se abrió la identidad cifrada correcta.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Modo de desbloqueo de Vault con clave de recuperación: campo de clave, acción Unlock y opción destructiva para empezar de nuevo separada debajo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa el modo de clave de recuperación solo con la clave guardada al configurar. Empezar de nuevo es destructivo y no recupera archivos cifrados. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una contraseña de Vault o clave de recuperación válidas abren los espacios cifrados existentes. Si el reintento del estado de cifrado funciona, aparece la pantalla correcta de configuración o desbloqueo, sin sobrescribir una identidad existente.

## Límites y acciones irreversibles

- dosya no puede restablecer la contraseña de Vault ni reconstruir una clave de recuperación perdida.
- Restablecer la contraseña de la cuenta no descifra Vault.
- Si la versión actual indica que no permite desbloquear con clave de recuperación, actualiza y reintenta. No destruyas Vault para eludir un problema de versión.
- Eliminar tu identidad de Vault retira para siempre tu acceso mediante ella y borra tus concesiones de acceso y pertenencias a espacios. Conserva las identidades de otros miembros y su acceso a datos de espacios compartidos. Si un espacio queda sin miembros, nadie puede abrirlo.
- El reinicio destructivo exige la contraseña de la cuenta, una confirmación y el código actual de la aplicación de autenticación si usas ese método 2FA. La 2FA por correo no permite completar la operación: cambia a una aplicación de autenticación antes de usarla. Esas comprobaciones autorizan la destrucción, no descifran datos antiguos.

## Resuelve mensajes concretos

**No se pudo comprobar el estado del cifrado.** Es una comprobación de identidad o conexión, no una prueba de que no exista una identidad. Pulsa **Reintentar** cuando vuelva la conexión.

**Contraseña de Vault incorrecta o identidad no encontrada.** Confirma la contraseña específica de Vault, el teclado y la cuenta. Si sigues sin tener esa contraseña, usa la clave de recuperación.

**Esa clave de recuperación no ha desbloqueado tu Vault.** Cópiala otra vez del registro seguro original, quita espacios al principio y al final y comprueba ambos extremos. Debe pertenecer a la identidad de Vault de esta cuenta.

**El desbloqueo con clave de recuperación aún no está disponible en esta versión.** Actualiza o recarga el cliente actual y reintenta más tarde. Conserva los datos cifrados: no recurras al reinicio destructivo solo porque esta vía no esté disponible en el cliente.

**Aún tienes otro dispositivo desbloqueado.** Mantenlo conectado y descarga los archivos esenciales antes de cualquier acción destructiva.

**Has perdido ambas credenciales.** Busca en el historial del gestor de contraseñas, registros sin conexión y dispositivos de confianza. Si no queda ninguna, soporte no puede eludir el cifrado. Empieza de nuevo solo si puedes abandonar todos los archivos cifrados antiguos.

## Guías relacionadas

- [Recupera el acceso a Vault de dosya](/files/vault-recovery)
- [Configura y desbloquea Vault de dosya](/files/vault-setup)
- [Conoce Vault de dosya](/files/vault-overview)
- [Recupera el acceso a la verificación en dos pasos de la cuenta](/account/two-factor-recovery)
