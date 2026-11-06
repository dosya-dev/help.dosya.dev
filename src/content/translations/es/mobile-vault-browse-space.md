---
{
  "articleId": "hc-mobile-vault-browse-space",
  "locale": "es",
  "revision": 1,
  "title": "Explora un espacio de Vault en el móvil",
  "summary": "Encuentra tus espacios propios y compartidos de Vault en el móvil, abre carpetas cifradas y resuelve errores al cargar nombres, concesiones de acceso o listas de carpetas.",
  "category": "files",
  "articleSlug": "mobile-vault-browse-space",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/mobile/app/(tabs)/vault/index.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts y apps/api/src/pages/api/e2ee/my-workspaces.ts. No se probó el funcionamiento en producción durante esta actualización de la documentación.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "explorar espacio de Vault móvil",
    "Vault en la aplicación móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ac93b5911a3566e7c7f584589938bf7e18f8661d0da991f2214faa7f784945b"
}
---
Un espacio de Vault es una estructura de archivos con cifrado de extremo a extremo. El descubrimiento devuelve tus ID de espacios y los metadatos visibles `globalWorkspaceId` y `createdByMe` sin cifrar. Los nombres de carpetas y archivos, los tamaños, los manifiestos y los contenidos siguen cifrados y se abren en el móvil.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp" alt="Vault móvil separa Mis espacios de Compartidos conmigo antes de abrir un espacio." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige el espacio en la sección que indica cómo lo recibió tu cuenta. <a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Inicia sesión, elige el espacio de trabajo de dosya deseado en la cabecera y desbloquea **Vault** en este móvil.
- Solo puedes explorar un espacio si tu cuenta es miembro actual y tiene una concesión de acceso válida con la clave del espacio sellada. La pertenencia a Vault es independiente del rol de los archivos normales del espacio de trabajo.
- **Mis espacios** usa los campos sin cifrar `createdByMe` y `globalWorkspaceId` del descubrimiento para mostrar tus espacios del espacio de trabajo de almacenamiento elegido, además de espacios antiguos o sin vínculo temporalmente. **Compartidos conmigo** contiene entradas descubiertas cuyo vínculo creó otra cuenta.
- El espacio de trabajo de almacenamiento y su plan determinan dónde se contabilizan los bytes del espacio. Explorar entradas cifradas existentes no consume más almacenamiento.

## Pasos

1. Abre **Vault** y espera al descubrimiento de espacios. Un nombre recién descubierto puede aparecer como **Espacio** o **Espacio compartido**, seguido de seis caracteres de su ID, mientras el móvil obtiene su nombre cifrado.
2. En **Mis espacios** o **Compartidos conmigo**, pulsa el espacio deseado. La aplicación abre su concesión de acceso antes de ir a la raíz.
3. En la raíz, comprueba el nombre del espacio en la cabecera. Las carpetas aparecen antes que los archivos. Dentro de cada tipo, los nombres se ordenan alfabéticamente sin distinguir mayúsculas.
4. Pulsa la **fila de la carpeta** para entrar. Al volver a una carpeta superior, se borran las filas anteriores antes de cargar la lista correcta, para evitar abrir entradas obsoletas con otro ID de carpeta.
5. Usa el control de más opciones de la fila para **Guardar en el dispositivo** en archivos o **Eliminar** en entradas. El control **+** ofrece **Subir fotos o vídeos**, **Subir un archivo** y **Crear carpeta**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vista general de Vault de dosya para entrar en un espacio cifrado y explorar su carpeta raíz." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vuelve a la vista general si falla el cambio de espacio o la actualización de la lista. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La carpeta elegida muestra las entradas descifradas sin revelar nombres ni contenido de archivos al servicio de dosya. Abrir carpetas es de solo lectura. Guardar crea una copia externa sin cifrar. **Eliminar** es una operación de Vault distinta, confirmada e irreversible.

## Solución de problemas

**Aparece «No se pudieron comprobar los espacios.»** Falló el descubrimiento. Mantén Vault desbloqueado, recupera la conexión y vuelve a la pestaña de Vault para repetirlo.

**Aparece «No se pudo abrir el espacio.»** Puede faltar la concesión de acceso, estar obsoleta, revocada o no ser legible con esta identidad. Vuelve a **Vault** y actualiza la sesión. Si era compartido, pide a un miembro actual que confirme tu pertenencia.

**Aparece «No se pudo cargar esta carpeta.»** Se abrió el espacio, pero no su índice cifrado de carpetas. Reintenta con una conexión estable. No crees otra carpeta con el mismo nombre para recuperarla: sería una carpeta cifrada distinta.

**El espacio no aparece en Mis espacios.** Comprueba el espacio de trabajo de almacenamiento activo. Los compartidos siguen en **Compartidos conmigo**. Un espacio propio vinculado a otro espacio de trabajo queda excluido deliberadamente de **Mis espacios**.

**La tarjeta de bloqueo sustituye la lista.** La sesión acabó al vencer el tiempo de espera de cinco minutos en segundo plano, al pulsar **Bloquear**, al cerrar sesión o al cambiar de cuenta. Desbloquea desde esa pantalla para que vuelva a abrir el espacio y cargar la carpeta actual.

## Guías relacionadas

- [Configura Vault](/files/vault-setup)
- [Gestiona miembros de Vault](/files/vault-member-access)
