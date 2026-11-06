---
{
  "articleId": "hc-vault-recovery",
  "locale": "es",
  "revision": 1,
  "title": "Recupera el acceso a Vault de dosya",
  "summary": "Desbloquea Vault con la clave de recuperación si no tienes la contraseña de Vault y conoce las consecuencias definitivas de eliminar una identidad de Vault.",
  "category": "files",
  "articleSlug": "vault-recovery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados el desbloqueo con clave y el reinicio destructivo con la aplicación web y el almacén de cifrado locales actuales el 2026-10-12. La clave ilustrada es ficticia y aislada. Comprobación específica el 23/10/2026: eliminación solo de identidad, concesiones de acceso y pertenencias del solicitante y conservación de datos compartidos en apps/api/src/pages/api/e2ee/user-keys.ts y user-keys.delete.unit.test.ts. Corregido el alcance de la pérdida irreversible de acceso. Confirmadas reautenticación con contraseña de cuenta/TOTP y negativa expresa para 2FA por email. Se conserva la fecha original de revisión completa. Sin acciones de Vault en producción.",
  "related": [
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-vault-files",
    "hc-password-reset"
  ],
  "keywords": [
    "recuperar Vault",
    "clave de recuperación",
    "contraseña de Vault olvidada",
    "eliminar Vault",
    "reiniciar identidad cifrada",
    "archivos irrecuperables"
  ],
  "sourceRevision": 2,
  "sourceHash": "7d765a18dd241cb9db5c33c2eaf6668a3aee029f4f051eae89328020a127fb97"
}
---
Usa la clave de recuperación si no puedes introducir la contraseña de Vault. Recupera el acceso a la identidad cifrada. Eliminarla es un último recurso aparte que quita definitivamente tu acceso de descifrado mediante ella. No destruye las identidades de otros miembros ni su acceso existente a los datos de espacios compartidos.

## Antes de empezar

- Busca la clave de recuperación en el gestor de contraseñas o registro sin conexión que elegiste al configurar.
- Hazlo en privado. No pegues la clave en chats, email, solicitudes de soporte ni grabaciones de pantalla.
- Mantén abierta cualquier sesión de Vault aún desbloqueada en otro dispositivo de confianza hasta recuperar el acceso.
- Trata **Eliminar Vault y empezar de nuevo** como pérdida definitiva de datos, no como restablecimiento normal de contraseña.

## Pasos: desbloquea con la clave de recuperación

1. Inicia sesión en dosya y abre **Vault**.
2. En el desbloqueo, elige **Usar clave de recuperación**.
3. Pega o escribe la clave de recuperación completa. La clave se admite con o sin espacios y guiones.
4. Elige **Desbloquear**.
5. Abre los espacios necesarios y confirma que puedes descargar y abrir archivos importantes.
6. Usa los controles de seguridad disponibles para establecer un acceso que puedas conservar. Protege la clave de recuperación hasta verificar la nueva vía.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Vault en modo de recuperación: campo de clave de recuperación, Desbloquear y opción destructiva de reinicio debajo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Elige **Use recovery key** si no tienes la contraseña de Vault. La opción destructiva de abajo solo sirve si puedes prescindir de los datos cifrados. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Diálogo único de clave de recuperación de Vault con una clave ficticia e indicaciones para guardarla en un gestor de contraseñas o sin conexión." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La clave de recuperación viene del diálogo único de configuración. La que se ve aquí es ficticia y no desbloquea ningún Vault. Nunca compartas tu clave real. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una clave de recuperación válida desbloquea la identidad existente de Vault y sus espacios cifrados en el navegador. Compruébalo abriendo o descargando un archivo conocido. No te fíes solo de la pantalla desbloqueada.

## Pasos: empieza de nuevo solo si puedes perder los datos cifrados

1. Agota la búsqueda de la contraseña de Vault, clave de recuperación y dispositivos de confianza con sesión activa desbloqueada.
2. Lee entero el aviso destructivo.
3. Elige **Eliminar Vault y empezar de nuevo** solo si puedes perder para siempre tu acceso mediante la identidad antigua, incluidos los espacios compartidos. Los demás miembros conservan sus identidades y acceso. Un espacio sin miembros supervivientes queda sin nadie que pueda abrirlo.
4. Confirma con la contraseña de cuenta y la aceptación exigida. La verificación en dos pasos por aplicación de autenticación exige un código actual. Las cuentas con códigos por email no pueden completar la eliminación. Cambia antes a una aplicación de autenticación.
5. Crea otra identidad cifrada y guarda su nueva clave de recuperación.

## Límites y consecuencias irreversibles

- dosya no puede restablecer la contraseña de Vault ni generar la clave de recuperación antigua.
- Si pierdes ambas, soporte no puede recuperar los archivos cifrados antiguos.
- Eliminar la identidad no descifra ni migra archivos. Borra tus datos de identidad, concesiones de acceso y pertenencias a espacios. Ya no puedes leer esos archivos mediante esa identidad. Se conservan las identidades ajenas y los datos compartidos. Las copias locales ya guardadas no cambian.
- La contraseña de cuenta y su correo de restablecimiento no descifran Vault.
- Quitar espacios o guiones puede normalizar una clave copiada, pero no reconstruye caracteres ausentes o cambiados.

## Solución de problemas

**Se rechaza la clave de recuperación.** Cópiala del registro seguro original. Quita espacios exteriores, revisa el principio y el final y no uses una clave de otra cuenta o identidad.

**Tienes otra sesión desbloqueada.** Déjala abierta. Descarga los archivos esenciales desde ese dispositivo de confianza antes de cambiar o eliminar nada.

**La verificación en dos pasos impide el reinicio destructivo.** Recupera primero el acceso de verificación de la cuenta. No recupera la contraseña de Vault, pero puede ser necesario para autorizar la eliminación de la identidad.

**Perdiste la contraseña de Vault y la clave de recuperación.** Busca en copias de seguridad e historial del gestor de contraseñas antes de usar la opción destructiva. Soporte no puede saltarse el cifrado ni restaurar después los archivos antiguos.

## Guías relacionadas

- [Configura y desbloquea Vault](/files/vault-setup)
- [Entiende Vault](/files/vault-overview)
- [Sube y descarga archivos cifrados de Vault](/files/vault-files)
- [Restablece la contraseña de tu cuenta de dosya](/account/reset-password)
