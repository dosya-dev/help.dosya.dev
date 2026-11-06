---
{
  "articleId": "hc-invite-team",
  "locale": "es",
  "revision": 1,
  "title": "Invita a otras personas a un espacio de trabajo",
  "summary": "Abre Equipo, elige una invitación por correo o un enlace de invitación, asigna un rol y comprueba si se ha aceptado la invitación.",
  "category": "workspaces",
  "articleSlug": "invite-team",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron el diálogo de invitación de Equipo y una invitación pendiente con la aplicación actual y la API locales aisladas el 10/10/2026. Se revisaron capturas reales. La invitación pendiente se creó mediante la API local con un adaptador de correo de prueba. No se verificaron en el navegador la entrega al buzón, la aceptación, las incorporaciones mediante enlaces ni producción.",
  "related": [
    "hc-create-link"
  ],
  "keywords": [
    "equipo",
    "espacio de trabajo",
    "invitar",
    "miembros",
    "roles del equipo",
    "correo electrónico"
  ],
  "sourceRevision": 1,
  "sourceHash": "3224f23eb498449c179fdfe0deb61e1084da17e8d4077a430efb643f0b58c5cf"
}
---
Selecciona el espacio de trabajo que quieres compartir, abre **Equipo** y selecciona **Invitar al espacio de trabajo**. Usa **Invitación por correo** para vincular la invitación a una dirección concreta o **Enlace de invitación** para que las personas se unan con el rol y los límites que elijas.

Una invitación incorpora a alguien a un espacio de trabajo cuando la acepta. Es distinto de enviar un enlace a un archivo.

## Antes de empezar

- Inicia sesión y elige el espacio de trabajo correcto en el selector de la aplicación. Confirma el nombre en **Equipo** antes de enviar nada.
- Necesitas permiso para invitar miembros en ese espacio de trabajo. Si **Invitar al espacio de trabajo** no está disponible, pregunta al propietario por tu rol.
- Elige el acceso necesario. El selector solo ofrece roles que puedes conceder. No puedes dar permisos superiores a los tuyos ni invitar a alguien como **Propietario**.
- Los límites de miembros y las políticas de dominios de correo pueden restringir las invitaciones o incorporaciones. Lee el rechazo antes de reintentarlo.

## Pasos: invita a direcciones de correo concretas

1. **Abre Equipo en el espacio de trabajo.** Selecciona **Equipo** en la navegación o abre [Equipo](https://app.dosya.dev/teams) después de elegir el espacio de trabajo. Confirma el nombre en su distintivo.
2. **Abre el diálogo de invitación.** Selecciona **Invitar al espacio de trabajo** junto al título de la página. Si eres el único miembro, también aparece **Invitar a alguien** en la pantalla vacía. Ambos abren el mismo diálogo.
3. **Elige Invitación por correo.** En **Invitar al espacio de trabajo**, selecciona **Invitación por correo**.
4. **Añade los destinatarios.** Introduce una dirección en **Direcciones de correo** y pulsa Intro para añadirla. Repite por cada persona. Revisa las etiquetas de direcciones y quita las erróneas con su pequeño control de eliminación. Cada destinatario recibe una invitación propia vinculada a ese correo.
5. **Elige Rol.** Selecciona el rol para todas las personas de este lote. Si necesitan roles distintos, envía lotes separados. **Guía de roles** explica los roles integrados. El selector también puede mostrar roles personalizados.
6. **Envía las invitaciones.** Selecciona **Invitar**. Si se envían correctamente, aparece **Invitaciones enviadas**. La invitación por correo caduca a los siete días. Si solo fallan algunas direcciones, el diálogo las conserva para corregirlas o reintentarlo.
7. **Revisa Invitaciones pendientes.** En **Equipo**, busca a los destinatarios en **Invitaciones pendientes** y revisa sus roles y caducidad. Enviar una invitación no convierte al destinatario en miembro de inmediato.
8. **Pide a cada destinatario que acepte.** Debe abrir la invitación, revisar el espacio de trabajo y el rol, iniciar sesión o crear una cuenta con la dirección de correo invitada y seleccionar **Accept invitation**. Después, recarga **Equipo** y confirma su entrada en **Miembros**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-2026-10-10.webp">
    <img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Diálogo Invite to workspace con un correo de ejemplo: el indicador 1 señala Email invite; el 2, Role; y el 3, Send invite." width="454" height="426" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Elige **Invitación por correo**. <strong>2.</strong> Revisa **Rol** para estos destinatarios. <strong>3.</strong> Selecciona **Invitar**. <a href="/screenshots/workspace-invite-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: crea un enlace de invitación

1. **Abre el mismo diálogo.** En **Equipo**, selecciona **Invitar al espacio de trabajo** y luego **Enlace de invitación**.
2. **Define el rol.** Elige **Rol de los miembros nuevos**. Todos los que se unan con este enlace recibirán ese rol.
3. **Define los límites del enlace.** Elige **Máximo de usos** y **Caduca**. La caducidad inicial es **7 días**. Puedes elegir otra duración ofrecida. Están disponibles **Sin límite** para los usos y **Nunca** para la caducidad. Revisa ambos campos con atención.
4. **Créalo y cópialo.** Selecciona **Crear enlace de invitación**. En **Compartir este enlace**, usa el botón para copiar junto a la URL generada. Envíala en privado a los destinatarios previstos.
5. **Comprueba las incorporaciones y los usos restantes.** **Enlaces de invitación** muestra el enlace, el rol y el recuento de usos. Los destinatarios aún deben iniciar sesión y aceptar la invitación. Las políticas de dominios y miembros del espacio de trabajo pueden impedir que se unan aunque exista el enlace.

Un enlace de invitación no está vinculado al correo de un solo destinatario. Quien lo recibe puede reenviarlo. Elige el rol, la caducidad y el máximo de usos teniendo en cuenta esa posibilidad.

## Resultado esperado

En una invitación por correo, **Invitaciones pendientes** la muestra hasta que el destinatario acepta o deja de estar disponible. Tras aceptarla, **Miembros** muestra a la persona con el rol asignado.

Los enlaces aparecen en **Enlaces de invitación**. Su recuento de usos aumenta cuando se unen personas que cumplen los requisitos. El rol del miembro determina sus permisos en el espacio de trabajo.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-pending-2026-10-10.webp">
    <img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Página Team con una invitación pendiente por correo: el indicador 1 señala collaborator@example.com y el 2, el control Revoke." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Comprueba el destinatario en **Invitaciones pendientes**. <strong>2.</strong> **Revocar** impide aceptar esa invitación. Una fila pendiente no confirma la entrega al buzón ni la aceptación. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Gestiona las invitaciones pendientes

En **Invitaciones pendientes**, usa **Copiar enlace** para enviar tú la invitación vinculada al correo, **Reenviar** para solicitar otro correo o **Revocar** para invalidarla. Al revocar una invitación por correo se abre **Revocar invitación**. Comprueba el destinatario y selecciona **Revocar** para confirmar.

En **Enlaces de invitación**, usa **Revocar** para impedir futuras incorporaciones con ese enlace. La acción se inicia directamente, sin el diálogo de confirmación de las invitaciones por correo. Revocar una invitación no quita a alguien que ya sea miembro.

## Limitaciones

- Que se complete la solicitud de invitación no demuestra que el correo haya llegado al buzón. Revisa la fila pendiente y usa los controles para copiar o reenviar si hay problemas de entrega.
- Solo la cuenta con el correo invitado puede aceptar una invitación por correo. Los enlaces de invitación siguen otro procedimiento.
- Los controles de invitación no transfieren la propiedad del espacio de trabajo. **Propietario** no es un rol de invitación.
- El diálogo elige un rol, sin restringir carpetas. Los miembros con el permiso específico para gestionar roles pueden configurar después el acceso a carpetas del miembro. No des por hecho que la invitación lo limita a una carpeta.
- Los planes y las políticas del espacio de trabajo pueden limitar los miembros. Un enlace de invitación no elude esas restricciones.

## Solución de problemas

Si aparece **An invite is already pending for this email**, busca la fila existente y usa **Copiar enlace** o **Reenviar**. Si la persona ya es miembro, revisa su entrada en lugar de seguir invitándola.

Si la invitación por correo ha caducado o se ha revocado, crea otra tras comprobar el destinatario y el rol. Si **Reenviar** indica un tiempo de espera, respétalo. Si alcanzas un límite de solicitudes al enviar, vuelve a intentarlo más tarde en vez de repetir las mismas direcciones.

Si un destinatario no puede aceptar, comprueba que haya iniciado sesión con el correo invitado, que el enlace siga vigente y que las políticas de miembros y dominios permitan unirse. Usa [soporte privado](https://app.dosya.dev/support) si el problema persiste. Incluye el nombre del espacio de trabajo y el mensaje de error. No publiques URL de invitación activas en comentarios públicos.

## Preguntas frecuentes

### ¿Puedo invitar a alguien que no tenga cuenta de dosya?

Sí. Puede crear una cuenta antes de aceptar. En una invitación vinculada al correo, la dirección de la cuenta debe coincidir con la invitación.

### ¿Por qué falta un rol en el selector de invitación?

Solo puedes conceder roles con permisos incluidos en los tuyos. El propietario del espacio de trabajo puede revisar el rol o enviar la invitación. La propiedad se transfiere por otro procedimiento.

### ¿Revocar un enlace quita a las personas que lo usaron?

No. Revocarlo impide aceptaciones o incorporaciones posteriores. Quien ya se haya unido es miembro del espacio de trabajo. Revisa su acceso por separado.

## Guías relacionadas

- [Crea un enlace para compartir un archivo](/sharing/create-link)
- [Mira el tutorial existente de invitación al equipo](https://dosya.dev/tutorials/invite-your-team/)
- [Mira el tutorial existente de roles y permisos](https://dosya.dev/tutorials/set-roles-and-permissions/)
- [Mira el tutorial existente de políticas del espacio de trabajo](https://dosya.dev/tutorials/set-workspace-limits-and-policies/)
