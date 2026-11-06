---
{
  "articleId": "hc-vault-overview",
  "locale": "es",
  "revision": 1,
  "title": "Entiende Vault de dosya",
  "summary": "Conoce qué protege Vault, cómo funcionan el cifrado en el navegador y los espacios cifrados y cuándo convienen los archivos normales o los enlaces para compartir con contraseña.",
  "category": "files",
  "articleSlug": "vault-overview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados localmente configuración, desbloqueo, espacios, subidas, descargas y bloqueo de Vault con la aplicación web y el almacén de cifrado actuales el 2026-10-12. Las capturas usan datos representativos aislados. Comprobación específica el 23/10/2026: navegación de carpetas cifradas, subidas a currentFolderId y filtrado al soltar en apps/web/src/components/e2ee/encrypted-browser.tsx, y métodos con carpetas en apps/web/src/stores/e2ee.ts. Distinguida la navegación existente de la importación de árboles no compatible. Se conserva la fecha de revisión original del artículo completo. Sin acciones de Vault en producción.",
  "related": [
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-password-link"
  ],
  "keywords": [
    "Vault",
    "cifrado de extremo a extremo",
    "archivos cifrados",
    "espacio cifrado",
    "cifrado en el dispositivo",
    "bloqueo de Vault"
  ],
  "sourceRevision": 2,
  "sourceHash": "e870663279e4dacd1ee330d4d7a427ccb1ed758814cd3eafe3f52f0b62beb60f"
}
---
Vault es un área aparte de dosya para archivos con cifrado de extremo a extremo. El navegador cifra el archivo antes de que salga del dispositivo. dosya guarda texto cifrado. Desbloqueas Vault localmente con tu contraseña de Vault o clave de recuperación.

## Antes de empezar

- Decide si el archivo necesita la protección de Vault o la colaboración del almacenamiento normal.
- Usa un navegador actual en un dispositivo de confianza.
- Decide dónde guardar la clave de recuperación antes de configurar. dosya solo la muestra una vez.
- La contraseña de la cuenta y la contraseña de Vault protegen cosas distintas.

## Pasos: elige el método de almacenamiento

1. Usa **archivos normales** para el explorador habitual y las formas estándar de compartir.
2. Usa un **enlace para compartir con contraseña** si el destinatario necesita esa protección. No convierte el archivo guardado en un archivo de Vault.
3. Usa **Vault** si necesitas cifrar en el navegador y puedes gestionar una contraseña de Vault y una clave de recuperación aparte.
4. Dentro, elige o crea un **Espacio**. **Mis espacios** son tuyos. **Compartido conmigo** contiene espacios cifrados a los que otro miembro te dio acceso.
5. Bloquea Vault al acabar, sobre todo en dispositivos compartidos. Se borra la sesión activa de Vault de la memoria.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Configuración de Vault de dosya: pide una contraseña de cifrado independiente y su confirmación antes de crear la identidad cifrada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La configuración empieza con una contraseña de Vault independiente. Perderla junto con la clave de recuperación deja los archivos cifrados irrecuperables. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Vault desbloqueado: espacios cifrados privados y compartidos, distintivo de cifrado de extremo a extremo, subida y archivos cifrados." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vault desbloqueado organiza los archivos cifrados en espacios. Los nombres de archivos y espacios de la captura son datos representativos aislados. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Con Vault desbloqueado, ves los espacios disponibles y trabajas con sus archivos cifrados. Las subidas se cifran y las descargas se descifran en el navegador. Si bloqueas Vault o cierras la sesión, debes desbloquearlo de nuevo para leerlos.

## Límites y protección

- dosya no puede restablecer una contraseña de Vault olvidada ni reconstruir una clave de recuperación perdida.
- El navegador permite abrir carpetas cifradas existentes y subir archivos individuales a la carpeta actual. No admite la importación de árboles: soltar una carpeta no recrea su jerarquía ni sube su contenido anidado. Solo sube los archivos sueltos que la acompañan a la carpeta cifrada actual.
- Los enlaces normales y sus contraseñas son independientes del acceso a Vault y no descifran sus archivos.
- Cualquiera con tu clave de recuperación puede desbloquear tu identidad de Vault. Guárdala como un secreto de gran valor.
- El cifrado de extremo a extremo protege el contenido en Vault. Sigue siendo necesario proteger el dispositivo, la sesión del navegador y la cuenta.

## Solución de problemas

**Vault pide otra contraseña.** Introduce la contraseña de Vault creada al configurarlo, en vez de la contraseña normal de tu cuenta.

**La carpeta que soltaste no aparece.** El navegador no admite la importación de árboles de carpetas. Sube los archivos individuales a un destino cifrado que ya exista: el espacio o la carpeta que hayas elegido. No des por subido el contenido anidado.

**Un compañero no abre un enlace para compartir normal a un archivo de Vault.** Vault usa la pertenencia a espacios cifrados. Añade al miembro previsto mediante el acceso de Vault, en vez de enviar un enlace para compartir normal.

**Los archivos desaparecieron al bloquear.** Desbloquea Vault otra vez. Bloquear quita la sesión local, sin borrar el espacio cifrado ni sus archivos.

## Guías relacionadas

- [Configura y desbloquea Vault](/files/vault-setup)
- [Sube y descarga archivos cifrados de Vault](/files/vault-files)
- [Recupera el acceso a Vault](/files/vault-recovery)
- [Protege un enlace para compartir con contraseña](/sharing/password-link)
