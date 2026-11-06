---
{
  "articleId": "hc-mobile-signout",
  "locale": "es",
  "revision": 1,
  "title": "Cierra sesión y borra los datos locales de la cuenta móvil",
  "summary": "Cierra sesión en dosya móvil, conoce el intento de revocación de cuatro segundos y la limpieza local, y comprueba que otra cuenta empieza sin datos anteriores.",
  "category": "account",
  "articleSlug": "mobile-signout",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026: apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/purge.ts, apps/mobile/app/_layout.tsx y pruebas de cierre de sesión y limpieza. No se revocaron sesiones de producción.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "cerrar sesión en el móvil",
    "seguridad de la cuenta móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "a8b3b45a543ccea4b226d9bb104eb82c8ee7a6be9b4308ca0e2f82b76e9476b0"
}
---
**Cerrar sesión** inicia una secuencia con tiempos máximos antes de mostrar la pantalla sin sesión. Después programa la limpieza local para que otra cuenta no herede datos en caché.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" alt="Cierre de sesión móvil: quitar el registro push, intento acotado de revocación, eliminar tokens y limpiar datos locales de la cuenta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El cierre de sesión se completa en el dispositivo aunque la red no confirme la revocación del servidor. <a class="workflow-map-full" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Termina o detén expresamente las subidas activas. Anota los ajustes de copia de seguridad que necesites después. Cerrar sesión borra de este dispositivo el estado de transferencias en cola y guardado.
2. Abre **Ajustes** y confirma el correo de la tarjeta de cuenta.
3. Baja a **Cerrar sesión** y tócalo. La interfaz móvil actual no pide confirmación.
4. dosya da hasta **3 segundos** a las acciones registradas antes del cierre para quitar el registro push con el token de acceso aún válido.
5. Después envía el último token de renovación guardado a `/api/auth/mobile/logout`. Espera como máximo **4 segundos** a la revocación. Sin conexión, por agotarse el tiempo o por fallo del servidor, el móvil cierra sesión igualmente.
6. Confirma la vuelta a **Hola de nuevo** o a la bienvenida que aparece una vez por dispositivo en instalaciones nuevas.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidad del perfil de dosya para comprobar la cuenta antes de cerrar su sesión móvil." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comprueba el correo de la cuenta antes de que Cerrar sesión inicie la limpieza local irreversible. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Antes de mostrar la pantalla sin sesión, se borran los tokens locales y las respuestas de la API en caché. La limpieza posterior intenta detener audio y copia de seguridad, cancelar subidas en segundo plano y borrar colas, espacio de trabajo activo, registro, historial y ajustes de copia, estado de contactos, historial CarPlay, sesión y caché descifrada de Vault, bytes de archivos, cachés de imágenes, configuración inicial de cuenta y ubicación iOS Archivos vinculada. Se conservan tema, preferencia biométrica, presentación del lector y pista de acceso **Último uso**.

Si llega al servidor, el cierre revoca esta sesión móvil y su sesión secundaria vinculada del proveedor de Archivos. No elimina la cuenta, los espacios de trabajo, los archivos en la nube, los enlaces ni las sesiones independientes de otros dispositivos.

## Resultado esperado

La pantalla de autenticación sustituye la interfaz de cuenta. El dispositivo ya no tiene tokens locales utilizables y otra cuenta que inicie sesión después no hereda la caché de espacios de trabajo anterior.

## Resolución de problemas

**El móvil no tenía conexión.** El cierre local se completa. El intento de revocación puede haber fallado: si necesitas revocar sesiones de forma centralizada, usa la página web de sesiones al recuperar la conexión.

**Faltan los ajustes de copia de seguridad al volver a iniciar sesión.** Es la limpieza local descrita. Vuelve a elegir destinos, carpetas, política de red y permiso de fotos si hace falta. Las copias ya subidas siguen guardadas.

**La app parece sin sesión al iniciarse con el llavero bloqueado.** Un inicio en segundo plano puede no leer temporalmente el almacenamiento seguro. Esa vía no registra un cierre explícito ni limpia datos de la cuenta. Desbloquea o reinicia antes de dar la sesión por revocada.

## Guías relacionadas

- [Vuelve a iniciar sesión tras la limpieza local](/account/mobile-sign-in)
- [Revisa las sesiones activas](/account/sessions)
