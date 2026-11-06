---
{
  "articleId": "hc-workspace-delete-preview",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza el impacto de eliminar un espacio de trabajo",
  "summary": "Revisa las cifras y los bloqueos de eliminación del espacio de trabajo antes de pedir el código por correo, válido durante 15 minutos. Evita una eliminación irreversible por error.",
  "category": "workspaces",
  "articleSlug": "workspace-delete-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 14/10/2026 con apps/web/src/components/delete-workspace-dialog.tsx, apps/api/src/pages/api/workspaces/[id]/delete-preview.ts, delete-request.ts, index.ts, workspace-operations/service.ts y las pruebas de eliminación. No se eliminó nada en producción.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "vista previa de eliminación del espacio de trabajo",
    "panel y miembros del espacio de trabajo",
    "eliminar espacio de trabajo de almacenamiento en la nube",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "f69cf57662db5f5e6987f22d611a3e4b1d0b6675a553d05e36e5305c8d339226"
}
---
La vista previa es el primer paso, sin efectos destructivos, del proceso de dosya para eliminar un espacio de trabajo en tres pasos. Cuenta los datos en riesgo e indica los bloqueos antes de enviar un código.

Solo el propietario del espacio de trabajo puede abrir este proceso. Un Administrador o rol personalizado no puede eliminarlo, ni con permisos de ajustes. Previsualizar y cancelar no cambia nada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" alt="Vista previa de eliminación del espacio de trabajo con cifras de impacto, bloqueos, código por correo y confirmación del nombre exacto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Detente en la revisión para cuadrar archivos, almacenamiento, carpetas y personas. **Cancelar** cierra el diálogo sin emitir un código ni eliminar contenido. <a class="workflow-map-full" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cuenta la vista previa

- **Archivos eliminados permanentemente** incluye archivos activos y los que siguen en la papelera.
- **Almacenamiento liberado** es el total de bytes de esos archivos, en una unidad legible.
- **Carpetas eliminadas** incluye el árbol de carpetas eliminado en cascada.
- **Miembros del equipo que pierden el acceso** cuenta a los demás miembros, sin el propietario que abrió el diálogo.
- También se eliminan los enlaces para compartir, solicitudes de archivos, comentarios e historial de versiones del espacio de trabajo.

La eliminación se bloquea si queda otro miembro o es el último espacio de trabajo del propietario. La vista previa muestra **has_members** como un aviso para quitar miembros o transferir la propiedad y **last_workspace** como la obligación de crear otro espacio antes.

## Pasos

1. Cambia al espacio de trabajo exacto que quieras evaluar y abre **Ajustes → Zona de riesgo**.
2. Pulsa **Eliminar** junto a **Eliminar espacio de trabajo**. No lo sustituyas por **Salir del espacio de trabajo** ni **Transferir la propiedad**: tienen otros efectos.
3. Espera a que acabe **Contando lo que se eliminaría…**. Si falla, usa el error mostrado y recarga la vista previa en vez de seguir de memoria.
4. Compara el nombre del espacio, número de archivos, bytes totales, carpetas y demás miembros con tu inventario. Los totales incluyen la papelera.
5. Lee cada bloqueo rojo. **Continuar** sigue desactivado hasta que cargue la vista previa y no haya bloqueos.
6. Pulsa **Cancelar** si solo revisas el impacto. No se crea un código por correo y el espacio sigue disponible.
7. Si vas a eliminarlo, exporta o copia antes lo que deba conservarse y comprueba los bytes del destino. Quita a los demás miembros y crea otro espacio propio si este es el último.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Equipo del espacio de trabajo para identificar a todos los demás miembros que impiden al propietario eliminarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa Equipo para resolver el bloqueo de **otros miembros** antes de volver a Zona de riesgo. Tras transferir la propiedad, el propietario anterior ya no puede eliminar este espacio de trabajo. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si continúas tras la vista previa

1. **Continuar** pide un código de seis dígitos al correo de la cuenta del propietario. El mensaje nombra el espacio de trabajo y repite las cifras de archivos, tamaño y miembros.
2. **Validez y límites de reenvío:** el código caduca a los 15 minutos. Cada petición tiene un tiempo de espera de 60 segundos, admite hasta cinco peticiones por hora e invalida los códigos anteriores sin consumir.
3. Introducir los seis dígitos avanza a la comprobación del nombre. El servidor solo valida el código al enviar **Eliminar permanentemente**.
4. Escribe el nombre exacto del espacio de trabajo. Un nombre distinto devuelve **The workspace name you typed does not match.** y no consume un intento de código.
5. **Límite de intentos:** cada envío de seis dígitos consume un intento antes de comparar. El quinto agota el token y se rechaza aunque sea correcto. Pide otro código después.
6. **Eliminar permanentemente** inicia la eliminación lógica. El espacio deja de estar disponible de inmediato. La limpieza de objetos puede seguir en segundo plano. En ese caso, aparece **Eliminación del espacio de trabajo iniciada**.

La acción es irreversible. No hay restauración de archivos, carpetas, papelera, versiones, enlaces compartidos, solicitudes de archivos, comentarios ni pertenencias para el propietario o soporte de dosya.dev. La auditoría se conserva aparte por integridad forense.

## Resuelve los bloqueos y errores

**Este espacio de trabajo aún tiene otros miembros.** Quita a cada miembro no propietario o transfiere la propiedad para que decida el nuevo propietario. El servidor lo vuelve a comprobar justo antes de eliminar.

**This is your only workspace. Create another one first.** Crea otro espacio de trabajo propio. Pertenecer al espacio de otra persona no cumple el requisito de propiedad.

**A code was just sent. Check your inbox, or wait a minute to request another.** Usa el mensaje más reciente o espera 60 segundos. Pedir códigos repetidamente invalida los anteriores.

**Your confirmation code has expired. Request a new one.** Vuelve al paso de verificación y pide otro código tras el tiempo de espera.

**Workspace ownership or membership changed. Review the workspace and try again.** El control atómico detectó un cambio simultáneo. Cierra el diálogo, recarga la vista previa y cuadra de nuevo sus cifras.

**Failed to delete workspace. Please try again.** El lote de eliminación no se completó. Recarga la cuenta: reintentar devuelve la confirmación pendiente o completada existente, sin iniciar otra eliminación.

## Resultado esperado

Si solo previsualizas, cerrar el diálogo conserva el espacio de trabajo y todos los recursos contados. Si el propietario completa todos los pasos, el espacio deja de ser accesible y sus datos no se pueden restaurar. La limpieza en segundo plano puede acabar después de aceptar la solicitud.

## Guías relacionadas

- [Roles del espacio de trabajo](/workspaces/roles)
- [Invita a miembros del equipo](/workspaces/invite-team)
