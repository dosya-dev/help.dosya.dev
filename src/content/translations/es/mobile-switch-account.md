---
{
  "articleId": "hc-mobile-switch-account",
  "locale": "es",
  "revision": 1,
  "title": "Cambia de cuenta en la app móvil",
  "summary": "Cierra la sesión de dosya, borra los datos locales de esa cuenta e inicia sesión con otra. Comprueba sus espacios de trabajo antes de reactivar las copias de seguridad.",
  "category": "account",
  "articleSlug": "mobile-switch-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en código local el 14/10/2026: apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts, apps/mobile/src/auth/sessionDrop.ts, apps/mobile/app/_layout.tsx y pruebas de cambio de cuenta. No se usaron cambios en dispositivos físicos, revocaciones de tokens de producción ni cuentas reales en la nube.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-backup-setup"
  ],
  "keywords": [
    "cambiar de cuenta móvil de dosya",
    "cerrar sesión en app de almacenamiento en la nube",
    "cambiar acceso móvil",
    "separar cuentas de copias de seguridad",
    "caché de cuenta de dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "cd26b96935b07efbd1e0067a7e2e35402d5c12e602e00b0b2dfa52a43f555042"
}
---
La app no muestra una lista de varias cuentas abiertas. Para cambiar, usa **Cerrar sesión** con la identidad actual y autentícate con la otra. Así ninguna cuenta hereda archivos en caché, el espacio de trabajo activo ni el registro de copias de seguridad de fotos de otra.

Espera a que se completen las subidas importantes. Cerrar sesión explícitamente borra las tareas locales pendientes aunque el móvil no llegue al punto de conexión de cierre. Los archivos ya subidos siguen en su cuenta y espacio de trabajo originales.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" alt="Cambio de cuenta: completa las subidas, cierra sesión explícitamente, accede a la otra cuenta y confirma el espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Completa el trabajo local, cierra sesión y confirma la segunda identidad antes de activar sus copias de seguridad. <a class="workflow-map-full" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre **Copia de seguridad** y la cola de subidas de la primera cuenta. Completa las transferencias necesarias: la limpieza descarta los elementos en cola y preparados.
- Verifica sus archivos importantes desde otro cliente dosya si este móvil guarda los únicos originales locales.
- Prepara la contraseña o acceso al proveedor de la segunda cuenta y su método de verificación en dos pasos.
- Anota los espacios de trabajo y destinos de copia de seguridad de cada identidad. Los nombres parecidos no los convierten en el mismo almacenamiento.

## Pasos

1. Abre **Ajustes** y lee el nombre y correo de la tarjeta de cuenta.
2. Confirma que **Copia de seguridad** está inactiva y no hay subidas manuales en cola ni en curso.
3. Vuelve a **Ajustes** y pulsa **Cerrar sesión**.
4. dosya intenta dar de baja el registro push del móvil y pide revocar la sesión de renovación actual y su sesión vinculada de iOS Archivos. Espera como máximo cuatro segundos al cierre remoto. El cierre local continúa sin conexión o si falla la petición.
5. En **Hola de nuevo**, introduce la segunda cuenta en **Correo** y **Contraseña**, o usa Google, GitHub o Apple. Completa **Verificación en dos pasos** si aparece.
6. Abre **Ajustes** y verifica el segundo nombre y correo antes de entrar en carpetas o iniciar copias de seguridad.
7. Abre **Archivos**, elige el espacio de trabajo previsto en la cabecera y abre un elemento conocido de la segunda cuenta.
8. Ve a **Ajustes → Copia de seguridad**. Configura de nuevo sus destinos y opciones del dispositivo: cerrar sesión restablece los valores de las copias de fotos.
9. Haz una copia pequeña de prueba y comprueba su archivo en la nube, en el espacio de la segunda cuenta elegido.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil para comprobar el correo tras cambiar de cuenta en la app móvil de dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El correo del perfil es la comprobación más clara antes de que la segunda cuenta suba o comparta archivos. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La tarjeta de cuenta, la lista de espacios de trabajo y los archivos pertenecen a la segunda identidad. El servidor revoca la credencial móvil anterior al recibir el cierre. Sus datos en caché ya no aparecen. Los archivos guardados en ambas cuentas no cambian.

## Datos borrados de este móvil

Cerrar sesión detiene la reproducción y las copias de seguridad, cancela tareas en segundo plano compatibles y borra: cola de subidas, registro e historial de copias, ajustes de copias, espacio de trabajo activo, estado de copias de contactos, registro de notificaciones, respuestas de la API guardadas, miniaturas en caché, bytes de archivos descargados, recientes de CarPlay, desbloqueo de Vault e incorporación inicial de la primera cuenta. La limpieza intenta cada paso para que un fallo no mantenga la sesión abierta.

Se conservan preferencias del dispositivo: **Desbloqueo biométrico**, pista del último método de acceso, tema y ajustes de presentación de archivos. El bloqueo biométrico puede proteger la segunda cuenta de inmediato.

## Límites importantes

- Cerrar sesión no exige rol ni plan. La pertenencia y los permisos se evalúan otra vez cuando la segunda cuenta abre un espacio de trabajo.
- No equivale a eliminar la cuenta: no borra archivos del servidor, espacios ni registros de facturación.
- Si falla la revocación por red, la credencial remota puede seguir válida hasta revocarse o caducar, aunque no queden tokens locales. Usa **Sesiones** en otro cliente con sesión si perdiste el dispositivo o cerraste sin conexión.
- Cambiar solo el espacio activo no cambia el correo de la cuenta. Usa la cabecera para cambiar de proyecto y este cierre para cambiar de identidad.

## Solución de problemas

**La primera cuenta sigue tras pulsar Cerrar sesión.** Espera el cambio de pantalla y reabre dosya. Si se interrumpió, usa otra vez **Ajustes → Cerrar sesión** y revisa **Sesiones** desde otro cliente.

**La segunda cuenta ve Archivos vacío.** Comprueba el correo y cambia el espacio activo. La cuenta puede ser válida y no pertenecer al espacio de trabajo esperado.

**Desaparecieron los ajustes de copia de seguridad.** Se restablecen para aislar las cuentas. Configura de nuevo destinos, tipos de contenido, fecha, tamaño, Wi-Fi y carga para la nueva identidad.

**El bloqueo biométrico sigue activo.** Es una preferencia de la instalación, no de la cuenta. Desactiva **Ajustes → Seguridad → Desbloqueo biométrico** si no es adecuado para la nueva persona.

## Guías relacionadas

- [Inicia sesión en dosya desde el móvil](/account/mobile-sign-in)
- [Revisa y revoca sesiones](/account/sessions)
- [Configura las copias de seguridad de fotos del móvil](/files/mobile-photo-backup)
