---
{
  "articleId": "hc-vault-wrong-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Muestra los espacios de Vault del espacio de trabajo correcto",
  "summary": "Cambia al espacio de trabajo vinculado al espacio cifrado que buscas en Vault móvil, distingue Mis espacios de Compartidos conmigo y actualiza la lista de la cuenta con seguridad.",
  "category": "files",
  "articleSlug": "vault-wrong-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con el código local actual de la cabecera móvil, el descubrimiento de espacios de Vault, el filtro por espacio de trabajo activo, la lista de espacios compartidos, la persistencia por cuenta y el desbloqueo el 2026-10-14. Se revisaron los elementos visuales y el texto repetido con las instrucciones existentes de esta guía y el tema de la captura. Migración: apps/help/scripts/rewrite-task-copy.mjs. No cambiaron el funcionamiento ni los recursos de imagen.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault espacio de trabajo equivocado",
    "espacio de trabajo de almacenamiento cifrado",
    "falta espacio de Vault",
    "cambiar espacio de trabajo de Vault",
    "guía de Vault de dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "396550a4814383f20dca5cab24c8ece703b6679ea3519a9c507da4eba0e442df"
}
---
Vault móvil filtra **Mis espacios** según el espacio de trabajo de la cabecera. Un espacio vinculado a otro espacio de trabajo no aparece ahí hasta que cambies de contexto. Los que comparten otras personas aparecen aparte, en **Compartidos conmigo**.

<figure class="help-screenshot"><a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp"><img src="/screenshots/vault-workspace-scope-map-2026-10-14.webp" alt="Muestra los espacios de Vault correctos: pulsa la cabecera, abre Tus espacios de trabajo, abre el espacio y comprueba una carpeta o un archivo inofensivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de la interfaz: lee el espacio de trabajo de la cabecera de Vault, cambia de contexto y revisa Mis espacios y Compartidos conmigo. <a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma qué cuenta de dosya posee o recibe el espacio que buscas.
- Identifica el espacio de trabajo normal de dosya vinculado a ese espacio.
- Mantén en privado la contraseña de Vault y la clave de recuperación sin conexión. Cambiar de espacio de trabajo no vuelve a pedirlas mientras Vault siga desbloqueado.
- No crees otro espacio solo porque el que esperas no aparezca en la vista del espacio de trabajo actual.

## Pasos para cambiar el espacio de trabajo de Vault

1. Abre la pestaña **Vault** y desbloquéala como de costumbre.
2. Lee el nombre del espacio de trabajo en la cabecera sobre el contenido de Vault.
3. Pulsa la cabecera para abrir **Tus espacios de trabajo**.
4. Elige el espacio de trabajo vinculado al espacio que falta. Espera a que acabe la transición.
5. Vuelve a **Mis espacios** y busca el nombre esperado.
6. Si se creó o renombró en otro dispositivo, espera un momento a que el nombre provisional descubierto se actualice desde los metadatos cifrados del espacio.
7. Si otra persona lo compartió, mira en **Compartidos conmigo**. Los espacios compartidos se muestran aparte del filtro de **Mis espacios** por espacio de trabajo activo.
8. Abre el espacio y comprueba una carpeta conocida o un archivo inofensivo.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Pantalla de recuperación de Vault de dosya para desbloquear espacios con una clave sin conexión." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El desbloqueo con recuperación restaura el acceso a la identidad de Vault. No elige un espacio de trabajo ni mueve espacios entre ellos. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

**Mis espacios** muestra los espacios vinculados al espacio de trabajo elegido. Al abrir el espacio esperado, aparece su contenido descifrado. Los espacios compartidos siguen en **Compartidos conmigo** con independencia del espacio de trabajo activo.

## Límites y detalles importantes

- El móvil guarda la lista de espacios conocidos por cuenta. Cambiar de cuenta de dosya cambia la identidad de Vault y la lista disponibles.
- Los espacios antiguos sin vínculo guardado con un espacio de trabajo global pueden aparecer en varios contextos.
- Al crear un **Nuevo espacio**, se vincula al espacio de trabajo activo en ese momento. Comprueba la cabecera antes.
- Cambiar de espacio de trabajo cambia el filtro de la lista. No descifra, copia, renombra ni mueve archivos cifrados.

## Solución de problemas

**El espacio de trabajo correcto no muestra espacios.** Confirma la cuenta, desbloquea Vault y espera al descubrimiento inicial. Pulsa **Reintentar** si la comprobación de identidad o de espacios muestra un error.

**Un espacio tiene un nombre provisional.** Deja la lista abierta un momento con Vault desbloqueado. dosya obtiene los nombres de los metadatos cifrados en segundo plano.

**El espacio es compartido, no propio.** Mira en **Compartidos conmigo**. Se separa de **Mis espacios** de forma deliberada.

**Vault pide datos de recuperación.** Completa primero el desbloqueo o la recuperación habituales. Soporte no puede reconstruir una contraseña de Vault ni una clave de recuperación perdidas.

## Guías relacionadas

- [Recupera el acceso a Vault](/files/vault-recovery)
- [Soluciona errores al desbloquear Vault](/troubleshooting/vault-unlock)
