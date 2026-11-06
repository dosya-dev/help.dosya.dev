---
{
  "articleId": "hc-mobile-change-phone",
  "locale": "es",
  "revision": 1,
  "title": "Cambia de móvil sin perder las copias en la nube",
  "summary": "Confirma las subidas del móvil antiguo, revoca su sesión, inicia sesión desde el nuevo y restaura sus ajustes locales de copia de seguridad sin duplicados.",
  "category": "account",
  "articleSlug": "mobile-change-phone",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/app/sessions.tsx, apps/mobile/src/auth/purge.ts y API de sesiones. No se probaron migraciones reales de teléfonos ni espacios de trabajo de producción.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-sessions",
    "hc-review-duplicates"
  ],
  "keywords": [
    "cambiar móvil copia de seguridad en la nube",
    "pasar dosya a otro iPhone",
    "migrar copia de seguridad de fotos Android",
    "conservar fotos en la nube",
    "revocar sesión del móvil antiguo"
  ],
  "sourceRevision": 6,
  "sourceHash": "8fde6408d82a3226a1ba65ac73408e7861daa5094167ea64429349c1ae5373aa"
}
---
Los archivos que llegaron a un espacio de trabajo de dosya pertenecen a la cuenta, no al móvil. El nuevo puede verlos al iniciar sesión. La cola de subidas, el registro de copias de seguridad, los permisos, las carpetas elegidas y los interruptores son locales. No prueban que el servidor tenga todo.

Verifica antes de borrar o entregar el móvil antiguo. Borrar un original que nunca llegó a **Con copia de seguridad** puede ser irreversible si no existe otra copia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" alt="Cambio de móvil: completar la copia de seguridad, verificar la nube, configurar el nuevo y revocar la sesión antigua." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica primero las copias remotas, configura la nueva fototeca y revoca el móvil antiguo solo cuando funcione el nuevo. <a class="workflow-map-full" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Mantén ambos móviles encendidos y conectados hasta comprobar los archivos importantes desde otro cliente con la sesión iniciada.
- Abre **Copia de seguridad** en el antiguo y resuelve pausas de almacenamiento, red, permisos o pertenencia que indique el motor.
- Deja **Eliminar originales tras la copia de seguridad** desactivado mientras compruebas el cambio, salvo que entiendas y quieras aceptar la confirmación de borrado del sistema.
- Confirma la cuenta y el espacio de trabajo de destino. Otra cuenta o un espacio de nombre similar mostrarán archivos distintos.

## Pasos

1. Abre **Copia de seguridad** en el antiguo y espera a que acaben el análisis y las subidas. Revisa los recuentos de **en la copia de seguridad**, **ya estaban incluidos**, **fallidos** y **skipped large** de la última actividad.
2. Abre varios archivos recientes e importantes desde la web u otro cliente de confianza. Confirma nombres, vistas previas y espacio de trabajo. No te fíes solo del porcentaje.
3. Instala dosya en el nuevo desde un canal compatible e inicia sesión con la misma cuenta. Completa la verificación en dos pasos si se pide.
4. En **Archivos**, elige el espacio original y abre las mismas muestras. Deben estar en la nube antes de conceder permiso de fotos en el nuevo.
5. Abre **Copia de seguridad** y elige su acceso a fotos. La fototeca, los álbumes o las fotos seleccionadas a las que das acceso pueden ser distintos.
6. Ve a **Ajustes → Copia de seguridad**. Configura **Fotos**, **Vídeos**, **Carpetas del dispositivo**, **Empezar desde**, **Omitir archivos grandes**, **Copia de seguridad automática**, **Solo con Wi-Fi**, **Solo mientras se carga** y los espacios de destino según necesites. No se sincronizan con la cuenta.
7. Haz una copia de seguridad manual pequeña y revisa la actividad. dosya contrasta huellas de archivo en cada destino. Una coincidencia se cuenta como **ya estaban incluidos** y se vincula sin reenviar bytes.
8. Cuando puedas navegar y hacer copias correctamente en el nuevo, abre **Ajustes**, pulsa la tarjeta con tu nombre y correo y elige **Sesiones**. Identifica la sesión móvil antigua por el dispositivo y la actividad y pulsa su icono de cierre. La actual lleva **Este dispositivo** y no se puede revocar desde su fila.
9. Si conservas el antiguo, usa también **Ajustes → Cerrar sesión** allí. Bórralo solo tras comprobar los archivos en la nube y cerrar sus sesiones.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Disponibilidad de plataformas para instalar dosya en un iPhone o Android nuevo." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Instala la compilación de tu plataforma en el nuevo y usa la cuenta de dosya verificada. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El móvil nuevo abre los archivos de la nube verificados, usa permisos y ajustes de copia de seguridad revisados y registra su sesión móvil. El antiguo pierde futuros accesos al revocarse su sesión. Los archivos del servidor siguen en sus espacios de trabajo.

## Qué no se transfiere automáticamente

- El registro y el historial de copias de seguridad de cada espacio de trabajo son locales. El móvil nuevo reconstruye su cobertura analizando la fototeca y contrastando huellas de archivo con el servidor.
- Las miniaturas en caché, los bytes descargados, las subidas preparadas, el estado de las copias de contactos, el espacio activo y la cola pendiente son locales.
- El bloqueo biométrico pertenece al dispositivo. Configúralo en el nuevo. Quitar la app o borrar el antiguo elimina su preferencia local.
- Los permisos de fotos y notificaciones pertenecen a cada instalación del sistema. Los de un móvil no dan acceso al otro.
- Revocar bloquea la credencial, no borra la cuenta ni el almacenamiento en la nube. **Cerrar sesión en los demás dispositivos** cierra las demás sesiones web y móviles y conserva la del móvil que actúa.

## Solución de problemas

**Faltan fotos recientes en la nube.** Revisa fallos, omisiones y tareas pendientes en el antiguo. No lo borres hasta que otro cliente abra lo que falta.

**El análisis nuevo encuentra miles de candidatos.** Revisa **Empezar desde**, los tipos de contenido y las carpetas del dispositivo. Es normal tener un registro local nuevo. Las huellas del servidor evitan volver a subir contenido existente verificado.

**Aparece un duplicado.** El archivo de origen puede haber cambiado, perdido bytes legibles o acabado en otro espacio de trabajo. Compara el tamaño y el destino y revisa los duplicados antes de borrar a ciegas.

**El antiguo aún abre contenido en caché.** Revocar la sesión impide peticiones autenticadas al servidor. Borra el dispositivo o desinstala la app para quitar los bytes locales.

## Guías relacionadas

- [Sigue el progreso de las copias de seguridad móviles](/files/mobile-backup-progress)
- [Revisa y revoca sesiones](/account/sessions)
- [Revisa archivos duplicados](/files/review-duplicates)
