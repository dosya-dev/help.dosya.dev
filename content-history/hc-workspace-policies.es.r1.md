---
{
  "articleId": "hc-workspace-policies",
  "locale": "es",
  "revision": 1,
  "title": "Configura límites y políticas para compartir en el espacio de trabajo",
  "summary": "Configura reglas de subida, almacenamiento, uso compartido y acceso del espacio de trabajo y entiende cómo se combinan con los límites del plan y del rol.",
  "category": "workspaces",
  "articleSlug": "policies",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados los ajustes actuales de Límites máximos y Seguridad con la web local y la API el 12/10/2026. Las capturas usan ajustes representativos aislados. Se comprobaron las afirmaciones sobre distintos clientes con los controles y pruebas actuales del servidor.",
  "related": [
    "hc-workspace-roles",
    "hc-storage-usage",
    "hc-password-link"
  ],
  "keywords": [
    "políticas del espacio de trabajo",
    "límite de subida",
    "límite de almacenamiento",
    "política para compartir",
    "exigir contraseña",
    "desactivar enlaces para compartir",
    "dominio permitido"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e3cbdffe1f4d20212e1230921ec1c206ef5710d8c681067f746f78c97d9fc01"
}
---
Las políticas del espacio de trabajo permiten a un administrador autorizado fijar límites más estrictos que el plan de la cuenta. Usa **Límites máximos** para tamaño de archivo, almacenamiento y subidas y **Seguridad** para compartir, sesiones y listas de acceso.

## Antes de empezar

- Selecciona el espacio de trabajo previsto y abre **Ajustes**.
- Necesitas el permiso de cada ajuste. La mayoría de los controles de seguridad requieren **Gestionar ajustes**. Los límites máximos tienen permisos específicos.
- Anota los valores actuales antes de cambiarlos.
- Prueba los cambios restrictivos con un archivo inocuo y otro miembro de prueba antes de usarlos con el equipo.
- Una política del espacio de trabajo puede reducir la capacidad permitida. No crea almacenamiento ni capacidades que superen el plan de la cuenta.

## Pasos: configura límites máximos

1. Abre **Ajustes → Límites máximos**.
2. Fija **Tamaño máximo de archivo al subir** para el archivo más grande que deba aceptar el espacio de trabajo.
3. Fija **Almacenamiento por miembro** si ningún miembro debe consumir toda la asignación. Déjalo vacío si no hace falta un límite por miembro.
4. Fija **Límite total de almacenamiento del espacio de trabajo** en un valor igual o inferior a la asignación disponible para el espacio de trabajo.
5. Fija **Máximo de subidas simultáneas** para controlar las transferencias simultáneas por miembro.
6. Usa **Tipos de archivo permitidos** como lista de extensiones permitidas separadas por comas o **Tipos de archivo bloqueados** para rechazar ciertas extensiones. Evita listas contradictorias.
7. Guarda cada fila cambiada y espera su confirmación.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp"><img src="/screenshots/workspace-policy-hard-limits-2026-10-12.webp" alt="Ajustes de espacio de trabajo de dosya con tamaño máximo de archivo, almacenamiento por miembro y total, subidas simultáneas y tipos de archivo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Límites máximos aplica topes de subida y almacenamiento propios del espacio de trabajo. Revisa las unidades y guarda cada fila. <a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: configura reglas para compartir y acceder

1. Abre **Ajustes → Seguridad**.
2. Activa **Desactivar enlaces públicos para compartir** si debes impedir la creación de nuevos enlaces para compartir.
3. Activa **Exigir contraseña en enlaces compartidos** si cada enlace nuevo debe tener contraseña.
4. Elige **Caducidad máxima de enlaces para compartir** para limitar la duración de los enlaces. **Caducidad predeterminada de enlaces para compartir** solo preselecciona un valor que quien tenga permiso para compartir puede cambiar dentro del límite.
5. Configura **Cierre por inactividad** y **Límite de solicitudes de descarga** si hace falta.
6. Gestiona con cuidado las listas de IP, países y dominios de correo permitidos. Un error puede bloquear a miembros legítimos.
7. Guarda y prueba un acceso permitido y otro denegado con un miembro de prueba que no sea propietario.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Ajustes de Seguridad del espacio de trabajo de dosya para desactivar enlaces públicos, exigir contraseñas al compartir y registrar el origen de subidas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Las políticas de seguridad regulan la creación de enlaces y otros accesos. La caducidad máxima es un límite. La predeterminada es solo el valor inicial. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Los valores guardados siguen visibles al recargar. Las acciones nuevas que superen un límite o incumplan una regla se rechazan con una explicación. Los miembros conservan solo el acceso que permitan juntos su rol, el alcance de carpetas, las políticas del espacio de trabajo y el plan.

## Límites e interacciones

- El límite efectivo de subida es el menor aplicable del plan, espacio de trabajo, rol, credencial y solicitud.
- Desactivar enlaces para compartir impide crearlos. Gestiona los existentes por separado.
- Exigir contraseñas se aplica a la creación de enlaces para compartir. No cifra el almacenamiento normal como Vault.
- Los dominios de correo permitidos afectan a las altas. No cambian los correos de miembros existentes.
- Las VPN, proxies y pasarelas de empresa pueden afectar a las reglas de IP y países.
- No des por hecho que se apliquen ajustes de la API que no aparezcan en la interfaz actual.

## Resolución de problemas

**Un miembro ve un límite menor que el anunciado por el plan.** Compara la capacidad del plan con los límites máximos del espacio de trabajo, las condiciones del rol y el límite de subida o solicitud de archivos. Prevalece el menor.

**No puedes crear enlaces.** Revisa **Desactivar enlaces públicos para compartir**, el rol del miembro y su alcance de carpetas.

**El enlace no admite la caducidad solicitada.** El máximo del espacio de trabajo acorta los plazos más largos. Elige uno menor o pide a un administrador autorizado que revise el límite.

**Una persona legítima no puede unirse.** Revisa los dominios de correo permitidos y el límite de miembros. No relajes permisos de rol ajenos al problema para sortearlo.

**Una política bloquea a un usuario de prueba.** Reviértela desde la sesión del propietario o de un administrador autorizado. Conserva el error exacto y el nombre del ajuste para soporte privado.

## Guías relacionadas

- [Elige roles integrados y personalizados del espacio de trabajo](/workspaces/roles)
- [Entiende el uso de almacenamiento y los fallos de cuota](/uploading/storage-usage)
- [Protege un enlace para compartir con contraseña](/sharing/password-link)
