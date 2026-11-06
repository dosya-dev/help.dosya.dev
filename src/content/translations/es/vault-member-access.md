---
{
  "articleId": "hc-vault-members",
  "locale": "es",
  "revision": 1,
  "title": "Da o quita acceso a un espacio de Vault",
  "summary": "Invita a otro usuario de dosya a un espacio cifrado, verifica el contacto antes de confiar en su clave y revoca el acceso futuro mediante la renovación de claves.",
  "category": "files",
  "articleSlug": "vault-member-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron la lista de miembros de Vault, el control para invitar, el aviso de confianza en el primer uso y la confirmación de revocación con la aplicación web y el estado de cifrado locales actuales el 2026-10-12. Las capturas usan miembros representativos aislados.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "compartir espacio de Vault",
    "miembros de Vault",
    "invitar a espacio cifrado",
    "revocar acceso a Vault",
    "renovar claves de espacio",
    "confianza en el primer uso"
  ],
  "sourceRevision": 1,
  "sourceHash": "0ae680468132bb4a86be121193a74abaa5b6328f0e3aaca309c81ab1e2341b7b"
}
---
El acceso a Vault se concede por espacio cifrado. Invita mediante el correo de la cuenta de dosya de esa persona desde **Miembros**, verifica el contacto por otro canal y revoca allí el acceso cuando deba acabar.

## Antes de empezar

- Desbloquea Vault y abre el espacio exacto que quieres compartir.
- Confirma el correo de la cuenta de dosya del destinatario por un canal de confianza.
- Pídele que configure primero el cifrado de Vault. Aún no puedes invitar a una cuenta sin identidad cifrada.
- Quita del espacio compartido los archivos que no deban estar allí antes de dar acceso.
- Ten en cuenta que revocar el acceso no borra las copias que el miembro ya haya descargado.

## Pasos para invitar a un miembro

1. Abre **Vault**, desbloquéalo y elige el espacio deseado.
2. Pulsa **Miembros** sobre la lista de archivos cifrados.
3. Revisa los miembros actuales y el nombre del espacio en el título del diálogo.
4. Introduce el correo completo de la cuenta de dosya del destinatario.
5. Verifica la dirección con esa persona fuera de dosya, porque el acceso actual usa confianza en el primer uso.
6. Pulsa **Invitar** y espera a que se actualice la lista.
7. Pídele que desbloquee Vault y busque el espacio en **Compartido conmigo**.

<figure class="help-screenshot"><a href="/screenshots/vault-members-2026-10-12.webp"><img src="/screenshots/vault-members-2026-10-12.webp" alt="Diálogo Miembros de Vault de dosya para el espacio cifrado Board records, con miembros, aviso de confianza en el primer uso y campo para invitar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comprueba el nombre del espacio y los miembros actuales antes de invitar. Las personas son cuentas representativas aisladas. Verifica el contacto real fuera de dosya antes de confiar en su primera clave. <a href="/screenshots/vault-members-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos para revocar el acceso de un miembro

1. Abre el espacio y pulsa **Miembros**.
2. Busca el correo exacto cuyo acceso deba acabar.
3. Pulsa su control de revocación.
4. Lee la confirmación. Se renuevan las claves del espacio para impedir que ese miembro lea contenido futuro, pero conserva las copias ya descargadas.
5. Pulsa **Revocar** y mantén Vault abierto hasta que acabe la renovación de claves.
6. Abre de nuevo **Miembros** y confirma que ya no aparece el correo.

<figure class="help-screenshot"><a href="/screenshots/vault-revoke-access-2026-10-12.webp"><img src="/screenshots/vault-revoke-access-2026-10-12.webp" alt="Confirmación de revocación de Vault: se renovarán las claves del espacio, pero el antiguo miembro conservará los archivos ya descargados." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La revocación protege el contenido futuro del espacio mediante la renovación de claves. No puede recuperar ni borrar archivos que la persona ya haya descargado. <a href="/screenshots/vault-revoke-access-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Tras desbloquear Vault, el invitado ve el espacio cifrado en **Compartido conmigo**. Si la revocación y la renovación de claves se completan correctamente, el usuario eliminado no puede leer contenido futuro del espacio y su correo desaparece de la lista de miembros.

## Límites y condiciones de confianza

- La pertenencia a espacios de Vault es independiente de la pertenencia a espacios de trabajo normales y de los enlaces para compartir normales.
- La interfaz actual aún no ofrece protección automática de transparencia de claves. Verifica a los contactos nuevos por otro canal.
- El destinatario debe tener ya una identidad de cifrado de Vault.
- Revocar el acceso no elimina copias que el antiguo miembro haya descargado o guardado de otra forma.
- La renovación de claves de un espacio grande puede llevar tiempo. No cierres la sesión ni lo des por completado antes de que lo confirme la interfaz.

## Solución de problemas

**La invitación indica que el usuario no ha configurado el cifrado.** Pídele que abra Vault, cree su identidad de cifrado y guarde la clave de recuperación. Reinténtalo cuando acabe.

**Has invitado al correo equivocado.** Revoca pronto el acceso de ese miembro, espera a que acabe la renovación de claves e invita a la dirección verificada.

**El destinatario no encuentra el espacio.** Confirma el correo exacto de la cuenta, pídele que desbloquee Vault y mire en **Compartido conmigo**. Después, actualizad la sesión.

**No se cargan los miembros.** Mantén Vault desbloqueado, verifica el espacio activo y reinténtalo tras comprobar la conexión. No crees un espacio duplicado para resolverlo.

**La revocación parece atascada.** Deja Vault abierto mientras se renuevan las claves. Si falla, conserva el error visible y el nombre del espacio para soporte privado. Nunca incluyas la contraseña de Vault ni la clave de recuperación.

## Guías relacionadas

- [Entiende Vault de dosya](/files/vault-overview)
- [Configura y desbloquea Vault de dosya](/files/vault-setup)
- [Sube y descarga archivos cifrados de Vault](/files/vault-files)
- [Resuelve problemas al desbloquear Vault](/troubleshooting/vault-unlock)
