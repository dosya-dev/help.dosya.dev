---
{
  "articleId": "hc-mobile-vault-unlock",
  "locale": "es",
  "revision": 1,
  "title": "Desbloquea Vault en el móvil",
  "summary": "Desbloquea Vault en el móvil con su contraseña o clave de recuperación, entiende el bloqueo tras cinco minutos en segundo plano y resuelve los errores exactos.",
  "category": "files",
  "articleSlug": "mobile-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, apps/mobile/src/vault/backend.ts y apps/api/src/pages/api/e2ee/oprf-evaluate.ts. No se probó el funcionamiento en producción durante esta actualización de la documentación.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "desbloquear Vault móvil",
    "Vault en la aplicación móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "66186b1984c002ace54e91734aa0b909d15ccab8ad28bae8bad773baab57a360"
}
---
Vault se desbloquea localmente en cada móvil. Tu contraseña de Vault se refuerza y se usa para descifrar tu identidad cifrada. dosya no la recibe ni guarda una alternativa. Debes iniciar sesión en la cuenta propietaria de la identidad, pero el cliente móvil no comprueba por separado el plan ni el rol del espacio de trabajo para desbloquear.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp" alt="Tarjeta móvil de Vault con el campo Contraseña, el botón Desbloquear y Usar clave de recuperación." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vault acepta un secreto cada vez y borra el campo tras cada intento. <a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Actualiza a una versión publicada de la aplicación móvil de dosya con el entorno nativo de Vault. Expo Go no incluye el módulo criptográfico nativo necesario.
- Confirma la cuenta de dosya con la sesión iniciada. La identidad de Vault y la pertenencia a espacios dependen de la cuenta, no solo del espacio de trabajo de almacenamiento elegido.
- Ten la contraseña de Vault exacta o la clave de recuperación de 64 caracteres hexadecimales en minúsculas creada al configurar. Al pegar la clave se ignoran espacios, saltos de línea y guiones.
- Mantén la conexión para desbloquear. Con contraseña de Vault hacen falta el conjunto de claves guardado, la clave pública OPRF y una evaluación OPRF autenticada. Con clave de recuperación se obtiene el conjunto guardado, sin la solicitud OPRF.

## Pasos

1. Abre la pestaña **Vault**. Espera a que se compruebe si la cuenta actual tiene identidad de Vault.
2. En **Desbloquear Vault**, introduce el valor en **Contraseña** y pulsa **Desbloquear**. El botón no está disponible si el campo está vacío o hay un intento en curso.
3. Si no tienes la contraseña de Vault, pulsa **Usar clave de recuperación**, pega la clave guardada en **Clave de recuperación** y elige **Desbloquear con clave de recuperación**. Pulsa **Usar la contraseña de Vault** para volver.
4. Tras desbloquear correctamente, confirma que aparece **Mis espacios**. Los espacios que comparten otras personas se muestran aparte en **Compartidos conmigo**.
5. Para bloquearlo, usa la fila **Bloquear** de la pantalla de Vault. La aplicación también lo bloquea tras cinco minutos en segundo plano. Al volver, tendrás que desbloquearlo de nuevo localmente.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault de dosya desbloqueado con Mis espacios, Compartidos conmigo, Nuevo espacio y Bloquear." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Una sesión desbloqueada muestra las listas de espacios y la acción Bloquear. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El móvil guarda la identidad descifrada solo durante la sesión activa de Vault y puede abrir espacios asignados a esa cuenta. Desbloquear no exporta archivos sin cifrar ni cambia espacios de trabajo, miembros, planes u objetos en la nube.

## Solución de problemas

**Aparece «No se pudo comprobar el estado del cifrado.»** Falló la consulta de identidad. Comprueba la conexión y pulsa **Reintentar**. No empieces a configurar: que la consulta no esté disponible no demuestra que la cuenta no tenga Vault.

**Aparece «No se pudo desbloquear. Comprueba la contraseña de Vault e inténtalo de nuevo.»** Introduce de nuevo la contraseña original de Vault. El campo se borró justo tras pulsar. La evaluación admite 10 intentos por usuario y hora en cada entorno aislado actual de la API, no en un contador global. El móvil sustituye cualquier error, incluido HTTP 429, por esa frase genérica y no muestra `Retry-After` ni la hora de restablecimiento. Deja de repetir intentos y prueba más tarde. No esperes una cuenta atrás en la aplicación.

**Aparece «Esa clave de recuperación no desbloqueó Vault.»** Comprueba que es de esta cuenta y que copiaste todos los caracteres hexadecimales. Los espacios y guiones de formato no afectan. Los caracteres ausentes o cambiados no se pueden recuperar.

**Se bloquea mientras lees o descargas.** Cinco minutos en segundo plano cierran la sesión de Vault, cancelan las descargas activas, borran las filas de transferencias y limpian la caché descifrada. Desbloquea y abre el archivo de nuevo. La copia cifrada en la nube sigue intacta.

## Guías relacionadas

- [Configura Vault](/files/vault-setup)
- [Gestiona miembros de Vault](/files/vault-member-access)
