---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "es",
  "revision": 1,
  "title": "Revoca todas las demás sesiones abiertas",
  "summary": "Usa Revocar todas las demás sesiones para cerrar el acceso web y móvil en los demás dispositivos y conservar la credencial del dispositivo actual.",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado siguiendo apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/auth/credential-revocation.ts y packages/test-harness/tests/me-sessions.int.test.ts. No se contactó con cuentas de producción, canales de notificaciones ni proveedores externos. La corrección limitada de caché de revocación se comprobó el 23/10/2026 con apps/api/src/pages/api/me/sessions/index.ts y apps/api/src/lib/kv-cache.ts: la invalidación vacía el entorno aislado actual y solicita el borrado en KV, pero otro entorno activo o caché perimetral puede conservar brevemente la autorización. Comprueba el rechazo con una nueva petición autenticada de un dispositivo controlado una vez propagada la invalidación. La fecha de revisión integral y las capturas conservan su alcance original. No se revocó ninguna sesión en producción.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "revocar otras sesiones",
    "cerrar sesión en otros dispositivos",
    "seguridad de la cuenta de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "9f8a58ed07def494ace5ca2aee90ef93c8cb161c740bb8e37b380855998d7c67"
}
---
**Revocar todas las demás sesiones** cierra las demás sesiones de navegador y tokens móviles activos de tu cuenta. La credencial que hace la petición sigue activa: hazlo desde un dispositivo de confianza. Es una medida de seguridad de la cuenta y no depende del espacio de trabajo activo ni de tu rol en él.

**Sesiones activas** reúne accesos web y móviles. Las filas web pueden mostrar clase de dispositivo, navegador, ubicación guardada o IP y hora de inicio de sesión. Las móviles muestran **dosya.dev app** y su última actividad. La fila actual lleva la insignia **Actual** en la web.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Sesiones activas: identifica la fila Actual y revoca todas las credenciales de navegador y móvil de otros dispositivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma la sesión <strong>Actual</strong> en un dispositivo de confianza antes de cerrar todos los demás accesos web y móviles. <a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el dispositivo de confianza que quieras conservar, abre **Perfil → Sesiones**.
2. Busca **Actual** y compara dispositivo, navegador, ubicación o IP y actividad con el que tienes delante.
3. Revisa las demás filas. Si hay más de una sesión, debajo aparece **Revocar todas las demás sesiones**.
4. Pulsa **Revocar todas las demás sesiones**. La acción web es inmediata, sin diálogo de confirmación.
5. Espera **Sesiones revocadas — Se ha cerrado tu sesión en todos los demás sitios.**
6. Deja que se recargue la página y confirma que tu dispositivo permanece. Tras propagarse la invalidación de la caché, un navegador o app controlado en otro dispositivo debe pedir inicio de sesión al hacer una nueva petición autenticada.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Navegación de Perfil para llegar a Sesiones activas, página de seguridad de la cuenta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La revocación de sesiones afecta a la cuenta abierta en Perfil. Cambiar de espacio de trabajo no cambia los dispositivos cuyo acceso se cierra. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué se revoca

Se eliminan las demás sesiones web, se revocan los otros tokens móviles y se inicia la invalidación de sus cachés de autenticación. Otro entorno aislado de ejecución o caché perimetral puede conservar brevemente la autorización: comprueba el rechazo del dispositivo controlado en una nueva petición autenticada tras propagarse la invalidación. Las credenciales vinculadas de la extensión Archivos creadas por el dispositivo revocado también se revocan. Se conservan las vinculadas a la sesión web o móvil actual, pues representan el equipo que elegiste mantener.

La acción funciona aunque no queden otras sesiones. El botón se oculta en la web si la lista solo contiene una entrada.

No cambia la contraseña, desactiva claves de API, revoca enlaces públicos para compartir ni elimina pertenencias a espacios de trabajo. Si sospechas de un acceso, revisa la lista y cambia la contraseña: también cierra las demás sesiones de la cuenta.

## Solución de problemas

**No se pudo revocar.** indica que el servidor no completó la operación. Si la petición ya no tiene una cookie o token móvil válido, la API puede devolver **No active session**. Inicia sesión de nuevo en el dispositivo de confianza y repite la revisión.

Si el dispositivo actual desaparece o pierde la sesión, vuelve a iniciarla y comprueba si hiciste la acción desde otro perfil de navegador o instalación de la app.

## Resultado esperado

Tras propagarse la invalidación de la caché, solo siguen válidos el dispositivo que hizo la petición y sus credenciales locales vinculadas. Los demás dispositivos web o móviles de la lista deben autenticarse de nuevo.

## Guías relacionadas

- [Actualiza los ajustes del perfil](/account/profile-settings)
- [Revisa las sesiones activas](/account/sessions)
