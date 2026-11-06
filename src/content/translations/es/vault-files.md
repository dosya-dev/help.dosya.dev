---
{
  "articleId": "hc-vault-files",
  "locale": "es",
  "revision": 1,
  "title": "Sube y descarga archivos cifrados de Vault",
  "summary": "Crea o elige un espacio cifrado para subir archivos tras cifrarlos en el navegador. Aprende a descargar y comprobar copias respetando los límites actuales de Vault.",
  "category": "files",
  "articleSlug": "vault-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron la selección de espacios, la subida cifrada, la lista de archivos y la descarga en el navegador con la aplicación web y la API locales actuales el 2026-10-12. La captura usa archivos representativos aislados. Comprobación puntual del código el 23/10/2026: se verificaron la navegación por carpetas cifradas, las subidas con currentFolderId y el filtrado al soltar en apps/web/src/components/e2ee/encrypted-browser.tsx, y los métodos del estado con carpetas en apps/web/src/stores/e2ee.ts. Se distinguió la navegación por carpetas existentes de la importación de ramas, que no está disponible. Se conserva la fecha original de revisión completa. No se realizó ninguna acción de Vault en producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-recovery",
    "hc-download-files"
  ],
  "keywords": [
    "subir a Vault",
    "descargar de Vault",
    "archivos cifrados",
    "espacio cifrado",
    "cifrado al subir",
    "descifrado al descargar"
  ],
  "sourceRevision": 2,
  "sourceHash": "e24cc385f5913c9c6ae8856e0c335ed0b0f13a2f81e5910408793d3d5ed3d999"
}
---
Los archivos de Vault pertenecen a un espacio cifrado. El navegador los cifra antes de subirlos y los descifra al recibir una descarga. Mantén Vault desbloqueado hasta que acabe la operación.

## Antes de empezar

- Configura y desbloquea Vault.
- Elige el espacio donde guardar el archivo y confirma que tienes acceso.
- Deja espacio suficiente en el disco local para el original y la descarga completa.
- Sube archivos individuales a la raíz del espacio o a una carpeta cifrada existente. El navegador permite recorrer carpetas existentes, pero no importa una rama de carpetas al soltarla.
- Si el archivo es importante, conserva el original hasta descargar y abrir una copia de comprobación.

## Pasos para subir un archivo cifrado

1. Abre **Vault** y desbloquéalo.
2. Elige un espacio existente en **Mis espacios** o **Compartido conmigo**, o crea el adecuado si se ofrece esa opción. Para subir a una carpeta cifrada existente, ábrela antes y confirma el destino en la ruta de navegación.
3. Pulsa **Subir** y elige uno o varios archivos.
4. Mantén la pestaña abierta mientras el navegador cifra y sube cada archivo.
5. Espera a que aparezcan en el espacio elegido sin ninguna transferencia activa.
6. Confirma los nombres y tamaños mostrados antes de eliminar los originales locales.

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Lista de archivos de Vault de dosya desbloqueado con espacios privados y compartidos, estado cifrado, botón Subir y acciones de archivos." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Elige el espacio cifrado de destino antes de subir. La captura usa nombres y tamaños de archivos representativos aislados. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos para descargar y comprobar un archivo

1. Desbloquea Vault y abre el espacio del archivo.
2. Abre el menú de acciones del archivo y elige **Descargar**.
3. Mantén Vault desbloqueado y la pestaña abierta mientras el navegador recibe y descifra el archivo.
4. Abre la copia descargada en tu dispositivo.
5. Si son datos críticos, compara tamaño, formato y contenido con el original esperado antes de dar la copia por comprobada.

## Resultado esperado

El archivo subido aparece en el espacio elegido y sigue disponible tras bloquear y desbloquear Vault. La descarga completa se abre como el archivo original legible en tu dispositivo. El resultado final no es el texto cifrado.

## Límites y condiciones para compartir

- El navegador abre carpetas cifradas existentes, pero al soltar una carpeta no recrea su estructura ni sube su contenido. Solo sube los archivos sueltos que la acompañan a la carpeta cifrada actual.
- Los enlaces para compartir normales de dosya no dan acceso al descifrado de archivos de Vault. Usa la pertenencia al espacio cifrado para dar acceso a las personas correspondientes.
- Cerrar la pestaña, bloquear Vault o perder la conexión puede interrumpir una operación activa.
- Las acciones disponibles dependen de tu acceso al espacio cifrado.
- El cifrado de Vault no analiza ni repara un original dañado. Comprueba el original antes de subirlo y la copia local después de descargarla.

## Solución de problemas

**La subida se ha detenido.** Desbloquea Vault si hace falta, comprueba la conexión y reinténtalo con la pestaña activa. Antes de crear un duplicado, mira si el archivo ya aparece.

**Tras soltar, solo aparecen archivos sueltos.** El navegador acepta los archivos sueltos que acompañan a la carpeta, pero omite la rama y su contenido. Comprueba la carpeta cifrada actual y sube directamente los archivos individuales que necesites. No des por subida la estructura omitida.

**El archivo descargado no se abre.** Espera a que acabe la descarga y reinténtalo con Vault desbloqueado. Compara el tamaño descargado con el de la lista y comprueba que una aplicación local adecuada admita el formato.

**Un colaborador no ve el archivo.** Confirma que tiene acceso al mismo espacio cifrado. La pertenencia a un espacio de trabajo normal o tener un enlace para compartir estándar no da por sí solo acceso al descifrado de Vault.

## Guías relacionadas

- [Entiende Vault de dosya](/files/vault-overview)
- [Configura y desbloquea Vault de dosya](/files/vault-setup)
- [Recupera el acceso a Vault de dosya](/files/vault-recovery)
- [Descarga archivos del almacenamiento normal](/uploading/download-files)
