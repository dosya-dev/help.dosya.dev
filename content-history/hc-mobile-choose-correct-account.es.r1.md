---
{
  "articleId": "hc-mobile-choose-correct-account",
  "locale": "es",
  "revision": 1,
  "title": "Elige la cuenta correcta en el móvil",
  "summary": "Comprueba el correo y el espacio de trabajo activo en el móvil. Cambia de cuenta sin arrastrar archivos en caché, estado de copias de seguridad ni enrutamiento de notificaciones push.",
  "category": "account",
  "articleSlug": "mobile-choose-correct-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/profile.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts y pruebas del estado de espacios de trabajo. No se cambió ninguna cuenta real.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "elegir cuenta correcta en el móvil",
    "detalles de configuración y permisos móviles",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6105c55d4f89082379e031b5d2d004571e12cfbaa7b72085b94f40d9203ea026"
}
---
dosya móvil admite una sola cuenta con sesión iniciada. Comprueba la tarjeta de cuenta y el espacio de trabajo antes de subir, abrir un aviso privado o configurar copias de seguridad.

<figure class="help-screenshot"><a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp" alt="Comprobación de cuenta móvil: correo en Ajustes, elección del espacio de trabajo y nuevo inicio de sesión si la identidad no es correcta." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba la identidad antes de elegir el espacio de trabajo para las subidas y la actividad de copias de seguridad. <a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Ajustes**. La tarjeta superior muestra el nombre y correo actuales. Púlsala para abrir **Perfil** con la misma identidad.
2. En **Espacio de trabajo**, elige **Mis espacios de trabajo**. Esta pantalla de solo lectura muestra los espacios de trabajo, tu rol **Propietario**, **Administrador**, **Miembro** o **Lector** y cuándo se unió la cuenta.
3. Vuelve a una pestaña y comprueba el nombre del espacio de trabajo en la cabecera. Púlsalo para abrir **Tus espacios de trabajo** y elegir el previsto. Se guarda de forma segura para posteriores aperturas.
4. Si el correo es incorrecto, vuelve a **Ajustes** y pulsa **Cerrar sesión**. No hay un selector que cambie la identidad sin cerrar sesión.
5. En **Hola de nuevo**, elige **Continuar con Google**, **Iniciar sesión con Apple**, **Continuar con GitHub** o introduce el **Correo** y la **Contraseña** correctos. **Último uso** indica el último método correcto en este dispositivo. No demuestra qué cuenta elegirá el proveedor.
6. Tras autenticarte y completar la verificación en dos pasos si procede, revisa la tarjeta de cuenta y la lista de espacios antes de reanudar copias de seguridad o abrir archivos.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia de disponibilidad móvil de dosya junto a comprobaciones de cuenta y espacio de trabajo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Instala desde la página actualizada de la aplicación móvil antes de comprobar la identidad con sesión iniciada. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Cambiar de espacio de trabajo conserva la sesión y muestra **Cambiando de espacio de trabajo…** durante dos segundos. Cambiar de cuenta tiene otros efectos: borra de inmediato la caché de consultas anterior y después limpia el espacio activo, cola de subida, historial y ajustes de copia de seguridad, estado de contactos, historial de audio, sesión de Vault, bytes en caché y vínculo con el proveedor de Archivos de iOS.

## Resultado esperado

El correo de **Ajustes**, las entradas de **Mis espacios de trabajo** y el espacio de trabajo de la cabecera corresponden a la identidad prevista. Las subidas nuevas y los avisos de toda la cuenta usan esa sesión.

## Resolución de problemas

**El proveedor elige otra identidad.** Cierra sesión, vuelve a abrir el mismo proveedor y usa su selector de cuentas. dosya no puede cambiar la elección de Google, Apple o GitHub desde su interfaz.

**Falta un espacio de trabajo.** Comprueba primero el correo conectado y actualiza **Mis espacios de trabajo**. **No se cargaron los espacios de trabajo.** con **Reintentar** indica un fallo de carga. **Sin espacios de trabajo** significa que la API no devolvió ninguno.

**Aparece contenido antiguo brevemente al cambiar de cuenta.** Deja de usar la pantalla y reinicia la aplicación. Se borran las respuestas en memoria antes de mostrar la sesión nueva. Después se intenta eliminar por separado los datos persistentes de la cuenta.

## Guías relacionadas

- [Instala el cliente móvil verificado](/account/mobile-install)
- [Revisa los permisos tras cambiar de cuenta](/account/mobile-permissions)
