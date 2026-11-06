---
{
  "articleId": "hc-workspace-member-removal",
  "locale": "es",
  "revision": 1,
  "title": "Quita a un miembro, sal de un espacio de trabajo o elimínalo",
  "summary": "Elige la salida adecuada del espacio de trabajo: quita a otro miembro, sal como miembro, transfiere la propiedad o completa la eliminación con verificación.",
  "category": "workspaces",
  "articleSlug": "member-removal",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron el diálogo actual para quitar miembros de Equipo, la zona de riesgo de ajustes del espacio de trabajo y el componente de eliminación protegida con la aplicación web y la API locales actuales el 12/10/2026. Las capturas usan datos aislados. No se enviaron acciones destructivas a producción.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "quitar miembro",
    "salir del espacio de trabajo",
    "eliminar espacio de trabajo",
    "transferir la propiedad",
    "eliminación del espacio de trabajo"
  ],
  "sourceRevision": 1,
  "sourceHash": "bc47a65ca7c82ee87c1b625557873d381b24ffbb949342392358dc8246f35220"
}
---
Elige la acción según quién deba salir y si el espacio de trabajo debe continuar. Quitar a un miembro conserva el espacio de trabajo. Al salir, pierdes tu propio acceso. Eliminar el espacio de trabajo borra de forma permanente sus archivos y datos relacionados tras un proceso de confirmación y verificación.

Si eres el propietario del espacio de trabajo y solo quieres salir, transfiere primero la propiedad a otro miembro.

## Antes de empezar

- Selecciona el espacio de trabajo correcto y confirma su nombre.
- Revisa las subidas, integraciones, enlaces para compartir y solicitudes de archivos activos que gestione o posea quien sale.
- Decide si otro miembro necesita un rol, la propiedad o acceso a carpetas distintos antes de la salida.
- Exporta o mueve lo que deba seguir disponible antes de eliminar el espacio de trabajo.
- Usa el registro de actividad para anotar el contexto si el cambio forma parte de una revisión de accesos.

## Pasos: quita a otro miembro

1. Abre **Equipo** y busca a la persona en **Miembros**.
2. Confirma su correo, rol y alcance de carpetas.
3. Selecciona el control para quitarla a la derecha de su fila.
4. En **Quitar miembro**, comprueba el nombre y el aviso de pérdida inmediata de acceso.
5. Selecciona **Quitar**.
6. Confirma que ya no aparece en **Miembros**.
7. Revisa las integraciones, claves de API, solicitudes de archivos pendientes y responsabilidades de propiedad que debas resolver por separado.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-remove-member-dialog-2026-10-12.webp" alt="Confirmación para quitar a un miembro de dosya: Maya Chen perderá el acceso al espacio de trabajo de inmediato." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Comprueba el nombre del miembro antes de seleccionar **Quitar**. Perderá de inmediato el acceso al espacio de trabajo. <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Necesitas **Gestionar roles** para quitar a otro miembro no propietario. No se puede quitar al propietario desde **Equipo**.

## Pasos: sal de un espacio de trabajo

1. Abre **Ajustes** del espacio de trabajo.
2. En la navegación de ajustes, selecciona **Zona de riesgo**.
3. Busca **Salir del espacio de trabajo** y selecciona **Salir**.
4. Lee la confirmación: perderás el acceso a todos sus archivos de inmediato.
5. Selecciona de nuevo **Salir** para confirmar.

El propietario debe transferir la propiedad antes de salir. Si se va a retirar el espacio de trabajo, elimínalo solo tras revisar sus efectos permanentes.

## Pasos: transfiere la propiedad

1. Abre **Ajustes → Zona de riesgo** como propietario actual.
2. Selecciona **Transferir** junto a **Transferir la propiedad**.
3. Elige a un miembro existente que no sea propietario.
4. Confirma la transferencia.
5. Recarga los ajustes y verifica que esa persona es propietaria y tu cuenta tiene ahora un rol de miembro normal.
6. Sal del espacio de trabajo solo tras confirmar el cambio de propiedad.

## Pasos: elimina un espacio de trabajo

1. Abre **Ajustes → Zona de riesgo** como propietario.
2. Selecciona **Eliminar** junto a **Eliminar espacio de trabajo**.
3. Revisa la vista previa: indica el nombre y el número de archivos, carpetas y miembros afectados y el almacenamiento ocupado.
4. Resuelve todos los bloqueos. Si hay otros miembros, quítalos o resuelve la propiedad. La cuenta debe conservar al menos un espacio de trabajo.
5. Continúa para solicitar el código de seis dígitos por correo.
6. Introduce el código enviado al correo del propietario. Caduca a los 15 minutos.
7. Vuelve a escribir el nombre exacto del espacio de trabajo.
8. Envía la acción final y espera a que termine o se confirme la limpieza pendiente.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">
    <img src="/screenshots/workspace-danger-zone-2026-10-12.webp" alt="Ajustes del espacio de trabajo de dosya: zona de riesgo con acciones para transferir la propiedad, salir y eliminar." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elige **Transferir**, **Salir** o **Eliminar** según el resultado previsto. Eliminar el espacio de trabajo añade una revisión, verificación por correo y confirmación del nombre exacto. <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Tras quitar a un miembro o salir, esa cuenta ya no puede abrir el espacio de trabajo. El espacio de trabajo y los miembros restantes siguen existiendo.

Tras transferir la propiedad, el miembro elegido pasa a ser propietario. El anterior conserva un rol de miembro normal hasta que sale o se le quita.

Tras aceptarse la eliminación, el espacio de trabajo deja de estar disponible y su limpieza física puede seguir en segundo plano. Se eliminan permanentemente sus archivos, carpetas, miembros, enlaces para compartir, solicitudes de archivos, comentarios e historial de versiones.

## Límites y efectos irreversibles

- Quitar a un miembro no elimina el espacio de trabajo.
- No se puede quitar al propietario ni rebajar su rol con los controles de **Equipo**.
- El propietario debe transferir la propiedad antes de salir.
- Eliminar el espacio de trabajo es permanente y soporte no puede restaurar los archivos.
- Si quedan otros miembros, se bloquea la eliminación hasta quitarlos o transferir la propiedad según corresponda.
- No puedes eliminar el único espacio de trabajo de tu cuenta. Crea otro primero.
- El código se envía al propietario y caduca a los 15 minutos.
- El nombre distingue mayúsculas y minúsculas en la confirmación final.
- Revocar una invitación es distinto de quitar a un miembro que ya la aceptó.

## Solución de problemas

**No aparece el control para quitar.** Tu rol no tiene **Gestionar roles**, la fila es la tuya o corresponde al propietario.

**Soy propietario y no puedo salir.** Transfiere primero la propiedad a otro miembro actual. Si no hay nadie adecuado y hay que destruir los datos, revisa los requisitos de eliminación.

**Se bloquea Eliminar porque quedan miembros.** Vuelve a **Equipo** y quita a los demás, o transfiere la propiedad si otra persona debe conservar el espacio de trabajo.

**Se bloquea Eliminar porque es mi único espacio de trabajo.** Crea otro primero. La cuenta siempre debe tener al menos uno.

**No llega el correo de eliminación.** Confirma el correo del propietario, revisa los filtros y solicita otro código tras el intento actual. Nunca pidas a otra persona que comparta su código en un canal público.

**El nombre final no coincide.** Copia el nombre del espacio de trabajo en la vista previa e introdúcelo exactamente, con las mismas mayúsculas y espacios.

## Preguntas frecuentes

### ¿Quitar a un miembro elimina los archivos que subió?

Quitar a un miembro cambia su acceso, sin eliminar el espacio de trabajo. Revisa la propiedad y la retención necesarias de sus archivos e integraciones antes de quitarlo.

### ¿Puedo deshacer la salida de un espacio de trabajo?

No puedes deshacerla por tu cuenta. Un miembro con permiso de invitación debe invitarte de nuevo, sujeto a las políticas y límites del espacio de trabajo.

### ¿Puede soporte restaurar un espacio de trabajo eliminado?

No. El flujo de eliminación indica que ni tú ni soporte de dosya podéis recuperar los archivos.

## Guías relacionadas

- [Consulta la actividad y los detalles de auditoría](/workspaces/activity)
- [Elige roles integrados y personalizados del espacio de trabajo](/workspaces/roles)
- [Invita a personas a un espacio de trabajo](/workspaces/invite-team)
