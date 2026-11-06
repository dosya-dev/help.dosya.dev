---
{
  "articleId": "hc-workspace-invite-links",
  "locale": "es",
  "revision": 1,
  "title": "Usa los enlaces de invitación al espacio de trabajo con seguridad",
  "summary": "Crea un enlace reutilizable de invitación al espacio de trabajo con rol, caducidad y límite de usos adecuados. Supervísalo o revócalo desde Equipo.",
  "category": "workspaces",
  "articleSlug": "invite-links",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron las interfaces actuales de creación y gestión de enlaces de Equipo con la aplicación web y la API locales el 12/10/2026. Las capturas usan datos representativos aislados de un espacio de trabajo. La aceptación, los dominios de correo y la entrega en producción se verificaron mediante código actual y pruebas automatizadas, sin usar una invitación de producción.",
  "related": [
    "hc-invite-team",
    "hc-workspace-roles",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "enlace de invitación al espacio de trabajo",
    "invitación al equipo",
    "máximo de usos",
    "caducidad",
    "revocar invitación",
    "unirse al espacio de trabajo"
  ],
  "sourceRevision": 1,
  "sourceHash": "8ec76a7fb2298c40eebaa56696ef41a47c04d2c34fae8a855da581243a711dfa"
}
---
Usa un enlace de invitación al espacio de trabajo si varias personas deben unirse con el mismo rol y no necesitas vincular cada invitación a un correo. Cualquiera con la URL puede intentar usarla. Define una caducidad corta y un límite de usos realista antes de compartirla.

Para una persona concreta, la invitación por correo suele ser más fácil de controlar. Consulta [Invita a personas a un espacio de trabajo](/workspaces/invite-team) para el proceso vinculado al correo.

## Antes de empezar

- Elige el espacio de trabajo previsto y abre **Equipo**. Confirma el nombre bajo el título.
- Necesitas el permiso **Invitar miembros**. Si falta **Invitar al espacio de trabajo**, pide ayuda al propietario o a un miembro que tenga ese permiso.
- Decide qué rol recibirá cada persona que use el enlace. **Propietario** nunca está disponible: la propiedad se transfiere por otra acción.
- Decide cuántas incorporaciones esperas y cuánto debe durar el enlace.
- Trata la URL como una credencial de acceso. Envíala por un canal privado y evita incluirla en solicitudes de soporte, documentos públicos o capturas.

## Pasos: crea un enlace de invitación

1. En la aplicación web, selecciona **Equipo** en la navegación del espacio de trabajo.
2. Selecciona **Invitar al espacio de trabajo** arriba a la derecha.
3. Elige la pestaña **Enlace de invitación**.
4. En **Rol de los miembros nuevos**, elige el rol integrado o personalizado para los miembros nuevos. Solo aparecen roles que puedes conceder.
5. En **Máximo de usos**, elige el número mínimo que cubra a los destinatarios previstos. **Sin límite** quita esta protección.
6. En **Caduca**, elige durante cuánto tiempo debe funcionar la URL. La selección inicial es siete días. **Nunca** crea un enlace sin límite de tiempo.
7. Selecciona **Crear enlace de invitación**.
8. Copia la URL generada en **Compartir este enlace** y envíala solo a las personas previstas.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">
    <img src="/screenshots/workspace-invite-link-controls-2026-10-12.webp" alt="Diálogo de invitación al espacio de trabajo de dosya: enlace de invitación con rol, máximo de usos y caducidad." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elige primero el rol. Define el máximo de usos y la caducidad antes de seleccionar **Crear enlace de invitación**. <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: supervisa o revoca un enlace

1. Vuelve a **Equipo** y baja hasta **Enlaces de invitación**.
2. Comprueba el rol, los usos y la caducidad bajo la URL.
3. Usa el control de copia para reenviar la URL existente. Crear otro enlace genera otra URL con límites independientes.
4. Selecciona **Revocar** si se envió al lugar equivocado, ya se han unido suficientes personas o el rol ya no es adecuado.
5. Revisa **Miembros** tras cada incorporación prevista. La fila del miembro indica el rol recibido.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Equipo de dosya con miembros, invitación por correo pendiente y enlace activo con rol, usos, caducidad y controles de copia y revocación." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>La fila de **Enlaces de invitación** indica quién puede unirse, los usos del enlace y su caducidad. Revócalo cuando ya no deba permitir incorporaciones. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La nueva URL aparece en **Enlaces de invitación** con su rol, usos y caducidad. Quien cumpla los requisitos, la abra, inicie sesión y acepte se convierte en miembro del espacio de trabajo con ese rol. El recuento aumenta tras una incorporación correcta.

Revocar el enlace impide futuras incorporaciones con esa URL. No quita a quienes ya se hayan unido.

## Límites y seguridad

- El enlace de invitación no está ligado al correo del destinatario y puede reenviarse.
- El formulario ofrece usos y caducidades predefinidos. La API rechaza límites no positivos, fraccionarios o excesivos.
- Los límites de pertenencia del espacio de trabajo y las políticas de dominios siguen aplicándose al unirse.
- Quien crea el enlace no puede usarlo para crear una segunda pertenencia.
- Quien ya es miembro no obtiene otra plaza con el mismo enlace.
- No puedes invitar a un rol que conceda permisos que no tienes.
- La revocación afecta al enlace, sin quitar a los miembros. Cambia su rol o quítalos por separado.

## Solución de problemas

**Falta Invitar al espacio de trabajo.** Tu rol no tiene **Invitar miembros** o no puedes acceder a **Equipo**. Pide al propietario que revise el rol.

**No aparece el rol que necesito.** No puedes conceder **Propietario** ni permisos superiores a los tuyos. El propietario puede crear o revisar un rol personalizado adecuado.

**El destinatario ve que el enlace ha caducado, está revocado o agotado.** Revisa su fila en **Enlaces de invitación**. Si aún debe unirse, crea otro con límites adecuados. No elijas un rol con más permisos para sortear el problema.

**El destinatario cumple los requisitos, pero no puede unirse.** Comprueba el límite de miembros del espacio de trabajo, la política de dominios y si ya es miembro. Pídele el mensaje de error exacto sin que comparta la URL de invitación activa.

**El enlace se ha publicado.** Revócalo de inmediato. Revisa **Miembros** y el registro de actividad del espacio de trabajo para detectar incorporaciones inesperadas. Quita o ajusta las cuentas sin acceso autorizado.

## Preguntas frecuentes

### ¿Puedo editar un enlace de invitación ya creado?

No aparece un control de edición. Revoca el anterior y crea otro con el rol y los límites necesarios.

### ¿Cambiar después el rol cambia a quienes ya se unieron?

No. El rol del enlace se aplica al unirse. Cambia el rol de un miembro existente desde su fila en **Equipo**.

### ¿Debo elegir Nunca y Sin límite para un enlace de equipo permanente?

Solo si tienes un procedimiento definido para proteger y revisar esa URL. Una caducidad corta y usos limitados reducen las consecuencias de reenviarla por accidente.

## Guías relacionadas

- [Invita a otras personas a un espacio de trabajo](/workspaces/invite-team)
- [Elige roles integrados y personalizados del espacio de trabajo](/workspaces/roles)
- [Quita a un miembro, sal de un espacio de trabajo o elimínalo](/workspaces/member-removal)
