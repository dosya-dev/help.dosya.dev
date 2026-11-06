---
{
  "articleId": "hc-desktop-vault-members",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los miembros de Vault en la aplicación de escritorio",
  "summary": "Revisa la pertenencia a Vault, invita a un usuario existente de dosya, revoca acceso renovando las claves y conoce los permisos y límites aplicables.",
  "category": "desktop",
  "articleSlug": "desktop-vault-members",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente frente a apps/desktop/src/renderer/components/vault/VaultMembers.tsx, apps/desktop/src/renderer/lib/vault/engine.ts, packages/e2ee-client/src/workspace.ts y apps/api/src/pages/api/e2ee/role-gates.unit.test.ts. No se probó el comportamiento ni se realizó ninguna acción en producción.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "miembros de Vault en escritorio",
    "Vault en la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "97f52ea45d08fc6f8de660c77947a6773acf807c7924865f1d92794bc04069e4"
}
---
**Miembros** lista las cuentas cuyas claves de cifrado pueden abrir el espacio elegido. Compartir sella la clave del espacio para la clave pública de cifrado de un usuario existente de dosya. dosya guarda esa concesión de acceso sellada sin conocer la clave del espacio.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp" alt="Flujo de miembros de Vault en escritorio: lista de miembros, campo de invitación por correo y confirmación de revocación." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica el nombre del espacio y el correo del miembro antes de conceder o revocar acceso cifrado. <a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Desbloquea Vault y abre el espacio previsto. El título dice **Miembros: _Space name_**.
- El destinatario ya debe tener cuenta de dosya e identidad E2EE. Si el directorio de claves no encuentra identidad para ese correo, indica **Esa persona aún no ha configurado el cifrado.**.
- Si el espacio está vinculado a un espacio de trabajo de almacenamiento, ver miembros requiere **view_team_members**, invitar requiere **invite_members** y revocar a otra persona requiere **manage_roles**. Los espacios antiguos sin vincular usan la pertenencia al espacio cifrado: no hay rol de espacio de trabajo que consultar.
- Vault no requiere un plan aparte. Los roles del espacio de trabajo y la pertenencia actual al espacio controlan estas acciones.

## Pasos

1. Pulsa **Miembros** en el espacio abierto. Busca tu correo: aparece con **Tú** y sin botón de revocación en esa fila.
2. Para invitar, escribe el correo exacto de su cuenta en **compañero@ejemplo.com** y pulsa **Invitar**. Intro hace lo mismo.
3. Verifica a la persona por otro canal antes de compartir. El diálogo avisa: **El acceso se concede al confiar en el primer uso. Verifica la identidad por otro medio. La protección automática mediante transparencia de claves llegará más adelante.**
4. Confirma que el correo nuevo aparece en la lista. El destinatario descubre el espacio en **Compartido conmigo** cuando su aplicación actualiza la lista de pertenencia. No se envía ningún archivo sin cifrar por correo.
5. Para quitar a otro miembro, elige **Revocar acceso**, lee **¿Revocar el acceso?** y pulsa **Revocar** solo tras confirmar el correo y el nombre del espacio.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vista de Vault con claves del espacio cifrado selladas por separado para cada miembro autorizado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Cada miembro autorizado recibe una concesión de acceso con clave sellada, no la clave de cifrado del espacio sin cifrar. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia al revocar

La revocación renueva la clave del espacio y vuelve a sellar registros de archivos y carpetas para los miembros restantes. Un espacio grande puede estar ocupado un tiempo apreciable: deja dosya abierto hasta que se actualice la lista. La persona eliminada no puede leer contenido futuro, pero conserva lo descargado antes, que no puedes retirar.

No puedes revocar tu propio acceso: la interfaz omite **Revocar acceso** en tu fila y el cliente de cifrado rechaza hacerlo antes de enviar la renovación de claves. Otro miembro actual puede elegir al creador del espacio, pero el servidor rechaza la petición con **The creator of this workspace cannot be revoked**. La revocación afecta a la seguridad y no se deshace automáticamente. Si fue un error, hay que conceder acceso de nuevo con otra clave sellada.

## Resolución de problemas

- **You don’t have permission to view members of this workspace**: pide **view_team_members** a un administrador del espacio de trabajo.
- **You don’t have permission to add members to this workspace**: un propietario o gestor de roles debe conceder **invite_members** o invitar.
- **You don’t have permission to remove members from this workspace**: al rol actual le falta **manage_roles**.
- **No se pudo revocar.** conserva la pertenencia existente. Reintenta tras recuperar conexión o permiso. No des por completada la renovación de claves.
- **Aún no hay miembros.** puede indicar que la petición no devolvió filas visibles. Confirma que sigues siendo miembro y reabre el espacio antes de intentar una concesión de acceso.

## Resultado esperado

La lista refleja la concesión de acceso o la revocación completada. El invitado recibe acceso cifrado mediante sus claves. Tras renovar las claves con éxito, la cuenta revocada pierde acceso futuro al espacio; las copias exportadas antes quedan fuera del control de dosya.

## Guías relacionadas

- [Entiende Vault](/files/vault-overview)
- [Recupera Vault](/files/vault-recovery)
