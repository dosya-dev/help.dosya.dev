---
{
  "articleId": "hc-mobile-activity-open",
  "locale": "es",
  "revision": 1,
  "title": "Abre la actividad del espacio de trabajo en el móvil",
  "summary": "Abre el registro de actividad del espacio de trabajo desde el móvil si tienes permiso. Consulta eventos de 30 en 30, sus detalles y el filtrado de privacidad.",
  "category": "account",
  "articleSlug": "mobile-activity-open",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente el 14/10/2026 con apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityEntry.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts y apps/api/src/lib/paging.ts. No se accedió a espacios de trabajo ni registros de auditoría de producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir actividad en el móvil",
    "actividad y notificaciones del móvil",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3d0b094fd3d8630494108b20aeda258e889a232ffe9d2fc786e1f2e412bd302"
}
---
Usa **Actividad** para saber quién hizo una acción en el espacio de trabajo, sobre qué recurso y cuándo. El registro abarca todo el espacio y requiere `view_activity`. No es un registro personal del dispositivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp" alt="Flujo de Actividad móvil: espacio de trabajo, páginas de eventos y detalles de auditoría desplegados." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Despliega un evento en la lista para consultar los campos que el rol actual tiene permiso para recibir. <a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Comprueba el nombre del espacio de trabajo en la cabecera móvil. Si no es el previsto, abre el selector y elige el correcto antes de continuar.
2. Abre **Ajustes → Actividad**. La cabecera indica primero **Cargando…** y luego el total: **1 actividad** o **N actividades**.
3. Lee quién actuó, la acción, el recurso, el tiempo relativo y las insignias: resultado no satisfactorio, origen móvil o CLI, nombres antes y después de renombrar, correo, número de archivos o identidad «en nombre de».
4. Toca la fila para desplegarla. Las etiquetas de detalle disponibles son **Cuándo**, **Dónde**, **Dispositivo**, **Origen**, **Resultado**, **Recurso**, **Cuenta** y **Sesión**. **Cuándo** incluye fecha y hora locales absolutas y tiempo relativo.
5. Elige **Ver anteriores** para cargar la página siguiente. El móvil pide **30 filas de auditoría por página**. El servidor admite 10–100, pero esta pantalla usa el valor predeterminado.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia de la app móvil de dosya que muestra filas de auditoría desplegables del espacio de trabajo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La app móvil publicada ofrece Actividad desde Ajustes a los miembros con permiso. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Propietarios y administradores pueden recibir detalles forenses de otros miembros. Los demás roles con acceso a actividad ven todos sus propios campos, pero la API elimina la IP de origen, dispositivo o agente de usuario, ubicación, sesión, ID de petición y metadatos no aprobados de otros miembros. También quita nombres de archivos o carpetas que no puedan abrir. Estos controles se aplican en el servidor, no solo en la interfaz del móvil.

## Resultado esperado

El evento permitido más reciente aparece primero. Al desplegar una fila, ves solo los detalles que esta cuenta puede recibir. Un espacio de trabajo sin actividad muestra **Aún no hay actividad aquí.**

## Resolución de problemas

**Ves «Not a member».** Puede que se haya eliminado el espacio de trabajo, haya terminado tu pertenencia o tu cuenta esté limitada a una carpeta. Elige otro espacio válido o pide al propietario que revise la pertenencia.

**Falta un nombre de recurso o campo forense.** Puede ser intencional. Se quitan los nombres de recursos ocultos, bloqueados o inaccesibles. Quien no sea propietario ni administrador no recibe el contexto sensible de las peticiones de otros miembros.

**La paginación falló.** Se conservan las páginas ya cargadas. Restablece la conexión y pulsa **Reintentar** bajo **No se pudo cargar más. Inténtalo de nuevo.**

## Guías relacionadas

- [Comprueba el acceso móvil antes de leer auditorías](/account/mobile-permissions)
- [Investiga notificaciones de actividad que faltan](/troubleshooting/notifications)
