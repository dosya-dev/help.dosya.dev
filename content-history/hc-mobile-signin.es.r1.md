---
{
  "articleId": "hc-mobile-signin",
  "locale": "es",
  "revision": 1,
  "title": "Inicia sesión en dosya desde el móvil",
  "summary": "Accede desde iPhone o Android con contraseña, Google, GitHub o Apple. Completa los retos de seguridad y confirma primero el espacio de trabajo correcto.",
  "category": "account",
  "articleSlug": "mobile-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026 con apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/tokenStore.ts, apps/mobile/src/api/client.ts, apps/api/src/pages/api/auth/mobile/login.ts y apps/api/src/lib/auth-login.ts. No se usaron iPhone o Android físicos, compilaciones de tienda ni cuentas de producción.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-two-factor-signin",
    "hc-sessions"
  ],
  "keywords": [
    "iniciar sesión móvil de dosya",
    "acceso iPhone a almacenamiento en la nube",
    "acceso Android para compartir archivos",
    "verificación en dos pasos móvil",
    "espacio de trabajo dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "cc6698e1b7e40b4dc1936621e4263fd0fb1ad6a0358bdb76b6e3ec4ddfbee87d"
}
---
La app móvil de dosya admite acceso con correo y contraseña, Google, GitHub y Apple. En iPhone, **Iniciar sesión con Apple** abre la hoja nativa de Apple. En Android usa el navegador. Google y GitHub lo usan en ambas plataformas. Estas opciones funcionan en iOS 15.1 o posterior y Android 7.0 o posterior.

El rol de un espacio de trabajo no determina si puedes autenticarte. Tu pertenencia determina qué espacios de trabajo y archivos aparecen al abrir la sesión.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" alt="Inicio de sesión móvil: credenciales, posible reto de verificación en dos pasos y comprobación del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa el factor solicitado, completa el reto de seguridad si aparece y revisa el espacio de trabajo antes de modificar archivos. <a class="workflow-map-full" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Instala dosya desde el origen de tu plataforma descrito en la guía de instalación.
- Prepara el correo y la contraseña, o el acceso a Google, GitHub o Apple vinculado a la cuenta.
- Si tienes verificación en dos pasos, prepara el autenticador, el correo o un código de recuperación sin usar.
- Conecta el móvil a internet. Sin conexión puede restaurar una sesión guardada, pero un inicio de sesión nuevo debe llegar a la API.

## Pasos

1. Abre dosya. Una instalación ya usada muestra **Hola de nuevo**, **Correo**, **Contraseña**, **¿Has olvidado la contraseña?** e **Iniciar sesión**.
2. Introduce el correo completo y la contraseña y pulsa **Iniciar sesión**. La app quita espacios de los extremos del correo y normaliza mayúsculas y minúsculas antes de enviarlo.
3. O elige **Continuar con Google**, **Continuar con GitHub** o **Iniciar sesión con Apple**. Completa la pantalla del proveedor y vuelve. El último usado lleva **Último uso** en este móvil.
4. Si necesitas otro factor, se abre **Verificación en dos pasos**. Introduce el código de correo o autenticador, o pulsa **Usar un código de recuperación**, y después **Verificar**.
5. Con la sesión abierta, ve a **Ajustes** y revisa el nombre y correo de la tarjeta.
6. Abre **Archivos** y lee el espacio de trabajo de la cabecera. Cámbialo ahí si tus archivos están en otro.
7. Abre una carpeta conocida sin datos sensibles. Su contenido debe corresponder a la cuenta y espacio elegidos antes de activar copias de seguridad o subir nada.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Disponibilidad de dosya móvil con instalaciones admitidas para iPhone y Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Puedes usar la misma cuenta de dosya en las apps admitidas de iPhone y Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

dosya abre las pestañas de la sesión. **Ajustes** muestra la identidad prevista y **Archivos**, un espacio de trabajo de esa cuenta. Aparece una sesión móvil nueva en **Perfil → Sesiones**. El token de acceso dura una hora y se renueva con una credencial válida hasta 60 días, salvo revocación.

## Seguridad y sesiones

- Un acceso correcto guarda el par de tokens y el último perfil en el almacén seguro del sistema. En iPhone, las tareas en segundo plano pueden leer el token tras el primer desbloqueo después de reiniciar.
- La app reintenta renovar el token de acceso caducado con la sesión guardada. Un fallo de red o servidor no borra por sí solo la credencial.
- **Cerrar sesión** revoca la sesión remota si el servidor es accesible, quita los tokens locales, borra datos en caché y vuelve al estado sin sesión.
- Contraseña y OAuth exigen el método de verificación en dos pasos de la cuenta. Completar el proveedor no lo omite.
- El acceso a fotos, permisos push y copias de seguridad son ajustes del dispositivo. Iniciar sesión no los concede automáticamente.

## Solución de problemas

**Aparece «Email and password are required».** Rellena ambos campos. Una contraseña vacía o un correo solo con espacios se rechazan antes de autenticar.

**Aparece «Invalid email or password».** Reintroduce las credenciales o usa **¿Has olvidado la contraseña?**. Evita probar al azar: los fallos de una red activan bloqueos de 15 minutos y una hora. 20 fallos consecutivos pueden bloquear la cuenta 24 horas.

**Aparece «Please verify your email before signing in».** Completa la verificación del correo de esa dirección y vuelve a **Hola de nuevo**.

**dosya indica «Error de conexión.»** Comprueba la conexión y reintenta. La app no recibió respuesta de la API. Es distinto de un rechazo de credenciales.

**Se rechaza el retorno del proveedor.** Si aparece **El enlace de inicio de sesión no procede de esta aplicación. Inténtalo de nuevo.**, inicia ese acceso otra vez desde dosya. No reabras un enlace antiguo.

**Aparecen otros archivos al acceder.** Comprueba la tarjeta de cuenta y después la cabecera del espacio de trabajo. Cambiar de espacio no cambia de cuenta.

## Guías relacionadas

- [Instala la app móvil de dosya](/account/mobile-install)
- [Completa el acceso móvil con verificación en dos pasos](/account/mobile-two-factor-signin)
- [Revisa y revoca sesiones](/account/sessions)
