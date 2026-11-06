---
{
  "articleId": "hc-mobile-recheck-permissions-after-update",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los permisos móviles tras actualizar el sistema",
  "summary": "Revisa los permisos de fotos y notificaciones tras actualizar el móvil. Actualiza las pantallas afectadas y distingue los permisos denegados por el sistema de los ajustes de dosya.",
  "category": "account",
  "articleSlug": "mobile-recheck-permissions-after-update",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 2026-10-14 con apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/app/_layout.tsx y pruebas de permisos. No se cambiaron ajustes del dispositivo ni datos de producción.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "revisar permisos móviles tras actualizar",
    "detalles de configuración y permisos móviles",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "72b904931d276fbdf65cd49ee4869600b2e363fedcf38496563b8fc4683623fa"
}
---
Actualizar la aplicación o el sistema no concede acceso nuevo automáticamente. Revisa la pantalla de la función y los ajustes del dispositivo si cambian las copias de seguridad o las notificaciones push.

<figure class="help-screenshot"><a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp" alt="Revisión de permisos móviles tras actualizar: acceso a fotos, entrega de notificaciones y canal de distribución Android." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vuelve a abrir cada función para que dosya lea de nuevo el estado del sistema tras actualizarlo. <a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Ajustes** en dosya y anota la **Versión** al pie. Las versiones directas de Android pueden mostrar **La versión X está disponible**. Las versiones de las tiendas se actualizan desde la tienda.
2. Abre **Copia de seguridad**. La pantalla vuelve a comprobar el permiso de fotos cada vez que vuelves a ella. **Permitir acceso a las fotos** indica que no hay permiso utilizable. **Acceso limitado a las fotos** indica que solo se pueden revisar los elementos elegidos.
3. Si hace falta, pulsa la fila de aviso correspondiente. El acceso limitado abre los ajustes del sistema. La primera solicitud de permiso parte del flujo explicativo de dosya.
4. Vuelve a Copia de seguridad y espera a que se actualicen los recuentos de cobertura. Retirar el permiso puede dejar de mostrar el total de la fototeca sin borrar copias de la nube.
5. Abre **Ajustes → Notificaciones** y revisa **En la app** y **Notificaciones push**. Compáralos con el permiso de notificaciones del sistema y, en Android, el canal **Notificaciones**.
6. Desactiva y activa las notificaciones push solo para reparar el registro. Se intenta dar de baja este dispositivo y registrarlo de nuevo. Puede aparecer la solicitud del sistema si aún permite pedir el permiso.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página de disponibilidad móvil de dosya para comprobar la plataforma instalada y el canal de actualización." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Para recuperar permisos, confirma primero qué versión compatible está instalada. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El acceso a fotos puede ser completo, limitado a una selección o denegado. El permiso push abarca el dispositivo. El canal de envío de dosya se guarda para la cuenta conectada. Reinstalar reinicia las solicitudes de permisos y la configuración local. También puede borrar tokens, caché, subidas en cola y ajustes de copia de seguridad del móvil.

## Resultado esperado

Copia de seguridad refleja el acceso actual a fotos. Las notificaciones push respetan el interruptor de la cuenta y el permiso del sistema. Esta revisión no modifica los archivos en la nube ni las notificaciones registradas.

## Resolución de problemas

**Al volver de Ajustes, el estado de fotos no cambia.** Sal y vuelve a abrir Copia de seguridad para actualizarla. Si el sistema sigue indicando acceso limitado, añade las fotos que faltan o concede acceso completo ahí.

**No llegan las notificaciones push.** Comprueba primero la bandeja. Si hay una fila, revisa el modo de concentración, los avisos y el sonido, la importancia del canal de Android, el dispositivo físico y el registro. Si no la hay, revisa **En la app** y el grupo del evento.

**La actualización procede de otro canal Android.** Play y las versiones directas tienen firmas incompatibles. No instales una sobre la otra. Cambia de canal solo tras completar las subidas y aceptar que desinstalar borra los datos locales.

## Guías relacionadas

- [Comprueba la versión móvil actual](/account/mobile-install)
- [Revisa todos los permisos tras actualizar](/account/mobile-permissions)
