---
{
  "articleId": "hc-desktop-vault-upload",
  "locale": "es",
  "revision": 1,
  "title": "Sube un archivo cifrado de Vault desde el escritorio",
  "summary": "Sube archivos a un espacio de Vault desbloqueado, conoce el cifrado local y los límites de almacenamiento y resuelve errores de carpeta o cuota en escritorio.",
  "category": "desktop",
  "articleSlug": "desktop-vault-upload",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-core/src/chunker.ts y apps/api/src/pages/api/e2ee/chunk-upload-url.ts. No se probó el comportamiento en producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "subir a Vault desde escritorio",
    "Vault en la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d0ddfbc90654f7ef7cf55f748aad175b35deb8efea9fc8400a4131c131f42a3"
}
---
Vault cifra cada archivo elegido en el ordenador antes de subir el texto cifrado. El cliente actual de escritorio lee un archivo entero en memoria y lo divide según su contenido: tamaño mínimo objetivo de 256 KiB, media aproximada de 1 MiB y máximo de 4 MiB sin cifrar por fragmento. El último puede ser menor de 256 KiB.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp" alt="Flujo de subida de Vault en escritorio: elige un espacio desbloqueado y espera la confirmación Subido." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige archivos dentro del espacio previsto y espera la confirmación de subida con su nombre. <a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Desbloquea **Vault**, abre un espacio y navega a la carpeta de destino que muestra la ruta de navegación.
- Comprueba el almacenamiento libre del espacio de trabajo vinculado a ese espacio. Los bytes de Vault cuentan para el plan activo del propietario y cualquier límite del espacio de trabajo en GB enteros; el rechazo por cuota pide vaciar la papelera o ampliar la capacidad.
- Elige archivos que quepan en la memoria del dispositivo. El proceso de interfaz almacena cada archivo antes de cifrarlo: los muy grandes pueden fallar localmente aunque quede cuota en la nube.
- Debes seguir siendo miembro del espacio cifrado. La subida no exige un plan aparte de Vault, pero el espacio de trabajo de destino debe existir y tener cuota disponible.

## Pasos

1. En **Vault**, elige el espacio correcto y abre la carpeta de destino.
2. Pulsa **Subir**, elige uno o más archivos y confirma el selector del sistema. La cuadrícula indica actividad mientras se procesan en secuencia.
3. También puedes arrastrar archivos sueltos al área discontinua de Vault. Si sueltas un directorio, muestra **Aún no se admiten carpetas en Vault.**. Solo se suben archivos sueltos del nivel superior; no se importa el contenido de subcarpetas.
4. Mantén abierta la aplicación hasta que el aviso diga **Subido** e indique el nombre o número de archivos.
5. Confirma que cada tarjeta nueva de archivo cifrado aparece en la misma carpeta. Su etiqueta de extensión deriva del nombre; no es una vista previa descifrada.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Cifrado de Vault: el texto sin cifrar permanece en el dispositivo y los fragmentos cifrados llegan al almacenamiento en la nube." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La subida envía fragmentos y metadatos cifrados en lugar del contenido original del archivo. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Almacenamiento, cifrado y recuperación

Cada fragmento admite hasta 4.194.304 bytes sin cifrar; el cifrado autenticado añade 16 bytes al enviarlo. Un manifiesto de archivo cifrado registra la secuencia y la raíz de integridad; otro manifiesto raíz firmado vincula la raíz Merkle del índice de carpetas. El límite por fragmento no limita el archivo a 4 MiB.

Si un espacio antiguo no está vinculado a un espacio de trabajo de almacenamiento vigente, la primera subida puede recibir HTTP 412. La aplicación lo vincula al espacio de trabajo activo y reintenta una vez. Esto decide qué espacio de trabajo paga los bytes: confirma el activo antes de subir.

## Resolución de problemas

- **No se pudo subir** seguido de un mensaje de cuota: vacía la papelera del espacio de trabajo, aumenta su límite administrativo o usa un plan con almacenamiento suficiente para toda la cuenta.
- **This Space is not attached to a storage workspace yet - attach it to one of your workspaces before adding files** indica que no hay un espacio de trabajo válido al que cargar el uso. Elige uno activo válido y reintenta.
- **No se pudo subir el archivo.** Reintenta un archivo pequeño para distinguir un problema de memoria o conexión de uno propio de ese archivo. Los anteriores que se subieron bien se conservan; no es un lote que se complete o revierta entero.
- No des por hecho que soltar una carpeta conservó su árbol. Crea antes la estructura en un cliente compatible o sube sus archivos a la carpeta actual de Vault.

## Resultado esperado

dosya muestra **Subido**, actualiza la carpeta elegida y muestra los elementos confirmados correctamente. El contenido se cifró localmente; el almacenamiento recibe fragmentos de texto cifrado, un manifiesto de archivo cifrado y el índice de carpetas cifrado. Otro manifiesto raíz firmado vincula la raíz Merkle del índice. El fallo de un archivo posterior no revierte los ya completados.

## Guías relacionadas

- [Conoce Vault](/files/vault-overview)
- [Recupera Vault](/files/vault-recovery)
