---
{
  "articleId": "hc-mobile-permissions",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona los permisos de fotos y notificaciones del móvil",
  "summary": "Elige acceso completo, limitado o denegado a las fotos y controla las notificaciones en iPhone o Android sin cambiar los archivos guardados en dosya.",
  "category": "account",
  "articleSlug": "mobile-permissions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 con apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/steps/PermissionDeniedStep.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/notification-settings.tsx y apps/mobile/src/notifications/push.ts. No se probó ningún aviso de permisos en un dispositivo físico ni con el servicio push de producción. Comprobación específica de etiqueta de canal el 23/10/2026: apps/mobile/src/notifications/groups.ts:7 usa common.label.inApp (En la app) para el interruptor de entrega en la bandeja. No cambió ninguna afirmación sobre el envío.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-limited-photo-access",
    "hc-notification-preferences"
  ],
  "keywords": [
    "permisos de dosya para móviles",
    "acceso a fotos en iPhone",
    "fotos seleccionadas en Android",
    "permiso de copia de seguridad de fotos en la nube",
    "ajustes de notificaciones push"
  ],
  "sourceRevision": 7,
  "sourceHash": "a9c0d64a2851e57aa8cc76be8b2f62427466565ab4cced8e35d17bc70c0fc67a"
}
---
El sistema operativo del móvil decide si dosya puede leer fotos y mostrar notificaciones. Dentro de ese alcance, dosya aplica sus filtros de copia de seguridad y preferencias de notificación. Ningún rol de espacio de trabajo ni plan de pago concede estos permisos.

Hay tres estados de acceso a fotos: el completo permite ver la biblioteca, el limitado solo los elementos elegidos y el denegado impide analizarla. iOS llama al acceso parcial **Limited**; Android 14 muestra **Select photos** e informa a dosya del mismo estado limitado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" alt="Flujo de permisos: alcance de fotos, registro de notificaciones y vuelta a dosya para comprobar el resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige el alcance en el sistema operativo, vuelve a la pantalla de dosya correspondiente y comprueba una acción segura. <a class="workflow-map-full" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

### Configura el acceso a fotos

1. Abre dosya y elige **Copia de seguridad**.
2. Si aún no has decidido el acceso, toca la acción de configuración de copia de seguridad y lee **Activar copia de seguridad de fotos**. Toca **Continuar** para abrir el único aviso del sistema que usa la configuración inicial.
3. Elige acceso completo para una copia amplia, acceso limitado o a fotos seleccionadas para un alcance menor controlado por el sistema, o deniega el acceso si no quieres que dosya lea la biblioteca.
4. Si está denegado, usa **Abrir ajustes** en **Acceso a fotos desactivado**. En iPhone, sigue **Ajustes → dosya.dev → Fotos → Acceso completo**. En Android, **Ajustes → Aplicaciones → dosya.dev → Permisos → Fotos y vídeos**.
5. Vuelve a **Copia de seguridad**. dosya comprueba el permiso cada vez que se activa esa pestaña.
6. Si la lista de avisos muestra **Acceso limitado a las fotos** y **Solo se incluyen en la copia de seguridad las fotos seleccionadas. Toca para permitir el acceso completo en Ajustes.**, tócala para cambiar el alcance del sistema.
7. Revisa **Ajustes de copia de seguridad → Qué incluir**. El permiso determina a qué elementos puede acceder dosya; **Fotos**, **Vídeos**, **Carpetas del dispositivo**, **Empezar desde** y **Omitir archivos grandes** aún determinan qué pone dosya en cola.

### Configura el acceso a notificaciones

1. Abre **Ajustes → Notificaciones** en dosya.
2. En **Envío**, activa **Notificaciones push**. En un móvil físico, dosya pide permiso al sistema si aún puede mostrar el aviso. Después registra el token push del dispositivo en la cuenta activa.
3. Si indica **Activa las notificaciones de dosya.dev en Ajustes.**, abre los ajustes del sistema y permite las notificaciones. Si el sistema ya no permite volver a preguntar, cambiar el interruptor de dosya no mostrará otro aviso del sistema.
4. Configura **En la app** para la campana y la bandeja de notificaciones de dosya. El correo y las notificaciones push tienen interruptores y reglas de grupos propios: ambos pueden seguir activos con **En la app** desactivado.
5. En **Temas de notificación**, activa los grupos de eventos de dosya que quieras recibir. Desactivar un grupo principal también desactiva sus interruptores secundarios.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tarjetas de las apps para iPhone y Android cuyos permisos gestiona cada sistema operativo." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>El texto de los permisos varía por plataforma. dosya lee el estado resultante: permitido, limitado o denegado. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La pestaña **Copia de seguridad** cuenta solo los elementos multimedia visibles según el sistema y luego aplica los filtros de dosya. Si push está permitido, **Notificaciones push** sigue activo y este dispositivo físico se registra en la cuenta con sesión iniciada. Denegar cualquiera de los permisos no cambia los archivos en la nube.

## Qué cambia y qué se mantiene

- Revocar el acceso a fotos impide que los nuevos análisis lean la biblioteca. No elimina las copias ya subidas a un espacio de trabajo.
- El acceso limitado puede hacer que una foto parezca ausente aunque **Fotos** y su carpeta estén activadas en los ajustes de copia de seguridad.
- La primera sesión puede pedir permiso para notificaciones una vez. Las posteriores reutilizan la decisión sin volver a preguntar en cada inicio.
- El registro push no funciona en simuladores e indica **Push requiere un dispositivo físico.** Sin ID de proyecto de EAS, la compilación indica **Push no está configurado en esta compilación (sin ID de proyecto de EAS).**
- Desactivar **Notificaciones push** elimina el token del móvil del registro de envío del servidor. No desactiva los propios grupos de notificaciones.
- El permiso de contactos se pide aparte desde la pantalla de contactos. La configuración inicial de fotos no lo pide.

## Resolución de problemas

**La copia de seguridad aún indica que no hay acceso a fotos.** Abre dosya en los ajustes del sistema y confirma que se guardó el cambio. Sal de **Copia de seguridad** y vuelve para que se compruebe de nuevo el permiso.

**Solo se cuentan algunas imágenes.** Busca **Acceso limitado a las fotos** o el modo de fotos seleccionadas de Android antes de cambiar filtros. La app no puede listar lo que el sistema no le permite ver.

**Push está activo, pero no llegan avisos.** Comprueba que el grupo de eventos esté activo, el dispositivo siga registrado y el sistema permita notificaciones. El registro push requiere un dispositivo físico y conexión a internet. **En la app** afecta a la campana y la bandeja, no al envío push.

**El sistema ya no muestra el aviso.** Usa la ruta manual de ajustes. dosya no repite una petición de permiso que la plataforma ha marcado como no disponible.

## Guías relacionadas

- [Configura la copia de seguridad de fotos en el móvil](/files/mobile-photo-backup)
- [Amplía el acceso limitado a fotos](/files/mobile-backup-limited-photo-access)
- [Elige las preferencias de notificación](/account/notification-preferences)
