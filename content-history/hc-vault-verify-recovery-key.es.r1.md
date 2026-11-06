---
{
  "articleId": "hc-vault-verify-recovery-key",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba una clave de recuperación de Vault",
  "summary": "Comprueba una clave de recuperación desbloqueando Vault en el móvil, identifica el mensaje de error exacto y conserva la única copia sin conexión.",
  "category": "files",
  "articleSlug": "vault-verify-recovery-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/mobile/src/vault/ui/onboarding/RecoveryKeyStep.tsx, apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, packages/e2ee-client/src/session.ts y packages/e2ee-core/src/keys.ts. No se probó el funcionamiento en producción durante esta actualización. Comprobación puntual del código el 23/10/2026: se sustituyó la referencia eliminada a RecoveryKeyCard por onboarding/RecoveryKeyStep.tsx. Se confirmó que UnlockCard.tsx contiene el selector de recuperación, el campo y el envío, y borra el valor antes de cada intento asíncrono. RecoveryKeyStep.tsx muestra la clave una sola vez y la borra al pulsar Finalizar. Las instrucciones existentes no cambian. Se conserva la fecha de revisión original del artículo completo. No se probó la recuperación en producción.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "comprobar clave de recuperación de Vault",
    "recuperación y diagnóstico de Vault",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5028d36de1848d9739be34a5419f21bc95a46a2f9bc943cf10251458b1e109f"
}
---
dosya no tiene un comprobador de claves de recuperación. La comprobación consiste en desbloquear la identidad existente de Vault con la clave guardada. Si funciona, la clave descifra la misma identidad que usan tus espacios. No renueva la clave ni valida una copia impresa que no hayas introducido.

<figure class="help-screenshot"><a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp"><img src="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp" alt="Comprobación móvil con Usar clave de recuperación y Desbloquear con clave de recuperación." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba la identidad existente de la cuenta y conserva el registro original de recuperación sin conexión. <a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Conserva la clave de recuperación original sin conexión donde está. Usa una copia temporal para introducirla. No muevas ni destruyas la única copia durante la comprobación.
- Confirma que has iniciado sesión en la cuenta que creó la clave. Una clave correcta de otra cuenta de dosya no servirá para autenticarte.
- El secreto generado tiene 32 bytes aleatorios, mostrados como 64 caracteres hexadecimales en minúsculas. El analizador móvil acepta espacios, saltos de línea y guiones.
- Conéctate a la red para obtener el conjunto de claves cifrado de la cuenta. Este desbloqueo no envía la clave de recuperación a dosya ni llama al punto de conexión OPRF de la contraseña de Vault.

## Pasos

1. Si Vault está abierto, pulsa **Bloquear**. Se borran la sesión activa y la caché descifrada de Vault, sin cambiar los datos en la nube ni la envoltura de recuperación guardada.
2. En **Desbloquear Vault**, pulsa **Usar clave de recuperación**.
3. Pega la copia temporal en **Clave de recuperación**. Compara sus primeros y últimos grupos con el original sin conexión.
4. Pulsa **Desbloquear con clave de recuperación**. El campo se borra en cuanto se envía, tanto si funciona como si falla.
5. Comprueba que aparecen las entradas esperadas de **Mis espacios** y **Compartidos conmigo**. Abre un espacio y una carpeta conocidos para comprobar las concesiones de acceso de la identidad recuperada.
6. Bloquea Vault de nuevo, elimina la copia temporal del portapapeles o de las notas y conserva el original protegido sin conexión.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Pantalla de recuperación de Vault de dosya con el campo Clave de recuperación y el botón para desbloquear." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Si el desbloqueo funciona, se restaura la misma identidad en memoria para esta sesión. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Vault se desbloquea y descifra los espacios conocidos con la misma identidad. La comprobación no cambia la contraseña de Vault, la envoltura de recuperación, las claves públicas, la pertenencia, los archivos ni el plan. La clave sigue siendo la única alternativa si pierdes la contraseña de Vault.

## Solución de problemas

**Aparece «Esa clave de recuperación no desbloqueó Vault.»** Comprueba la cuenta y los 64 caracteres hexadecimales. Se quitan espacios y guiones, pero un dígito ausente, un carácter no hexadecimal, una clave de otra cuenta o una envoltura guardada alterada impiden la autenticación.

**Aparece «No se pudo comprobar el estado del cifrado.»** No se pudo obtener el conjunto de claves antes de comprobarlo. Recupera la conexión y pulsa **Reintentar**. No elijas configurar mientras se desconozca el estado de la identidad.

**Se desbloquea, pero falta un espacio.** La clave de recuperación restaura la identidad, no una pertenencia revocada. Actualiza la lista de espacios. Si era compartido, pide a un miembro actual que compruebe el acceso.

**Cerraste «Guardar la clave de recuperación» al configurar sin conservarla.** La tarjeta muestra el valor una sola vez y después el estado móvil lo olvida. dosya no puede volver a mostrarlo ni reconstruirlo. Guarda bien la contraseña de Vault. Si pierdes ambos secretos, la identidad cifrada y sus datos serán irrecuperables.

**Esperabas definir una contraseña de Vault nueva.** El flujo móvil solo desbloquea una sesión con la clave derivada de recuperación. No vuelve a envolver la identidad ni sustituye la contraseña de Vault anterior.

## Guías relacionadas

- [Recupera el acceso a Vault](/files/vault-recovery)
- [Soluciona errores al desbloquear Vault](/troubleshooting/vault-unlock)
