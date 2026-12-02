---
{
  "articleId": "hc-passkeys",
  "locale": "es",
  "revision": 2,
  "title": "Añade una llave de acceso e inicia sesión con ella",
  "summary": "Crea una llave de acceso en Contraseña y 2FA, ponle nombre y usa tu cara, tu huella o el PIN del dispositivo para iniciar sesión en dosya en la web, el ordenador o el móvil.",
  "category": "account",
  "articleSlug": "passkeys",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/web/src/pages/profile/passkeys.tsx, apps/web/src/pages/profile/password.tsx, apps/web/src/components/passkey-prompt.tsx, apps/web/src/pages/login.tsx, apps/web/src/lib/passkey-sign-in.ts, apps/web/src/pages/connect/desktop-passkey.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/options.ts, apps/api/src/pages/api/me/passkeys/index.ts, apps/api/src/pages/api/me/passkeys/prompt.ts, apps/api/src/lib/passkeys/proof.ts, apps/api/src/lib/passkeys/routes.ts, apps/api/src/lib/notifications/catalog.ts, apps/desktop/src/renderer/pages/LoginPage.tsx, apps/mobile/src/profile/PasskeysSection.tsx, apps/mobile/src/ui/PasskeySignIn.tsx y apps/mobile/src/i18n/messages/en.json. Para esta guía no se creó ni se usó ninguna llave de acceso en producción, y los flujos del móvil y del ordenador no se probaron en un dispositivo.",
  "related": [
    "hc-two-factor",
    "hc-identity-methods",
    "hc-sessions"
  ],
  "keywords": [
    "llave de acceso",
    "añadir llave de acceso",
    "iniciar sesión con una llave de acceso",
    "llave de acceso con Face ID",
    "huella dactilar",
    "inicio de sesión sin contraseña"
  ],
  "sourceRevision": 2,
  "sourceHash": "8ea2be3d7746913c07ac73eb95e3fa6751015d8307c8c0193605a646afc06be7"
}
---
Una llave de acceso te permite iniciar sesión en dosya con tu cara, tu huella o el PIN del dispositivo. No tienes que escribir la contraseña ni un código de verificación en dos pasos. La llave la guarda tu dispositivo o tu gestor de contraseñas. Nosotros solo guardamos una clave pública que por sí sola no permite iniciar sesión.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-help-workflow-2026-11-27.webp" alt="Cuatro paneles: abrir Llaves de acceso en Contraseña y 2FA, confirmar que eres tú, ponerle nombre a la llave de acceso, crearla e iniciar sesión con ella." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Añade una llave de acceso desde <strong>Contraseña y 2FA</strong> y, la próxima vez, usa <strong>Iniciar sesión con una llave de acceso</strong>. <a class="workflow-map-full" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Inicia sesión en dosya en un navegador que admita llaves de acceso. Si no las admite, la página muestra **Este navegador no admite llaves de acceso.** y el botón para añadirlas sigue desactivado.
- Ten claro cómo vas a demostrar que eres tú. Si tu cuenta tiene contraseña, tendrás que escribirla. Si te registraste con Google, GitHub o Apple y nunca has creado una contraseña, te enviaremos por correo un código de 6 cifras.
- Cada cuenta admite hasta 20 llaves de acceso.
- Una llave de acceso no desbloquea Vault. Vault sigue pidiendo su propia contraseña.

## Pasos: añadir una llave de acceso en la web

1. Abre el menú del avatar, selecciona **Perfil** y después **Contraseña y 2FA**. También puedes ir directamente a [Contraseña y 2FA](https://app.dosya.dev/profile/password).
2. Baja hasta la sección **Llaves de acceso** y selecciona **Nueva llave de acceso**. Se abre el diálogo **Nueva llave de acceso**.
3. Demuestra que eres tú.
   - Con contraseña: escríbela en **Contraseña actual** y selecciona **Continuar**.
   - Sin contraseña: te enviamos un código por correo al abrir el diálogo. Escríbelo en **Código de 6 cifras** y selecciona **Continuar**. Si no te llega, selecciona **Reenviar código**.
4. Ponle nombre a la llave de acceso. Te proponemos un nombre a partir de tu dispositivo, como **iPhone**, **Mac** o **Windows**. Puedes cambiarlo. El nombre admite hasta 60 caracteres.
5. Selecciona **Crear llave de acceso**. Tu navegador o tu dispositivo te pide que confirmes con tu cara, tu huella, tu PIN o una llave de seguridad.
6. Espera a que aparezcan **Llave de acceso añadida** y la línea **Ya puedes iniciar sesión con esta llave de acceso.**

Después de iniciar sesión también puede aparecer una barra que dice **Sign in faster with your face or fingerprint.** Selecciona **Añadir llave de acceso** para seguir los mismos pasos, o **Ahora no** para ocultarla. Si la descartas, volvemos a preguntarte a los 30 días. Si vuelves a elegir **Ahora no**, dejamos de preguntar.

## Pasos: añadir una llave de acceso en la aplicación móvil

1. Abre tu perfil y toca **Contraseña y 2FA**.
2. En **Llaves de acceso**, toca **Añadir una llave de acceso**.
3. Introduce tu contraseña en **Confirmar contraseña**, o el código recibido por correo en **Introducir el código recibido por correo**, y toca **Continuar**.
4. Acepta el aviso del sistema. La aplicación le pone a la llave de acceso el nombre del modelo de tu móvil.

La aplicación móvil no permite cambiar el nombre. Si quieres un nombre más claro, cámbialo desde la web.

## Resultado esperado

La nueva llave de acceso aparece en la lista **Llaves de acceso** con su nombre y una línea con **Añadido**, la fecha y **Not used yet**. Tras el primer inicio de sesión, esa línea pasa a mostrar el **Último uso**. La etiqueta **Sincronizada** indica que tu gestor de contraseñas guarda una copia de la llave de acceso, así que puede estar disponible también en tus otros dispositivos.

También te enviamos un aviso con el título **A passkey was added to your account**. Si no la has añadido tú, elimínala enseguida y cambia tu contraseña.

## Pasos: iniciar sesión con una llave de acceso

- **En la web:** en la página de inicio de sesión, selecciona **Iniciar sesión con una llave de acceso** y acepta el aviso. No hace falta escribir antes tu correo.
- **En la aplicación de escritorio:** selecciona **Iniciar sesión con una llave de acceso**. Tu navegador abre una página titulada **Sign in to the dosya desktop app**. Selecciona allí **Iniciar sesión con una llave de acceso**. Tras el aviso, la página dice **You can return to the desktop app** y la aplicación termina de iniciar sesión.
- **En la aplicación móvil:** toca **Iniciar sesión con una llave de acceso** en la pantalla de inicio de sesión y acepta el aviso.

Al iniciar sesión con una llave de acceso se abre una sesión normal, que aparece junto a tus otros dispositivos en [sesiones activas](/account/sessions).

## Solución de problemas

- **Este dispositivo ya tiene una llave de acceso para tu cuenta.** Usa esa llave o elimina primero la antigua.
- **Password is incorrect** o **That code is not correct.** Comprueba el valor y vuelve a intentarlo. Tras cinco intentos fallidos, espera unos minutos.
- **That code has expired. Request a new one.** Los códigos duran 10 minutos. Selecciona **Reenviar código**.
- **You have reached the limit of 20 passkeys. Remove one to add another.** Elimina una antigua y vuelve a intentarlo.
- **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Puede que la llave de acceso se haya eliminado de tu cuenta o que pertenezca a otra cuenta. Inicia sesión con tu contraseña o con tu proveedor.
- **No se pudo usar una llave de acceso en este dispositivo. Inténtalo de nuevo o usa otro método para iniciar sesión.** El dispositivo no pudo completar el proceso. Prueba con otro dispositivo u otro método de inicio de sesión.
- **Este enlace está incompleto** en la página de escritorio significa que el navegador se abrió sin los datos de inicio de sesión. Vuelve a empezar desde la aplicación de escritorio.
- En un móvil, **Activa un gestor de contraseñas en este dispositivo para guardar una llave de acceso.** significa que todavía no hay ningún gestor de contraseñas que pueda guardarla. Activa uno en los ajustes del móvil.

Si cierras el aviso del dispositivo sin aceptarlo, no cambia nada y no aparece ningún error. Vuelve a intentarlo cuando quieras.

## Guías relacionadas

- [Activar la verificación en dos pasos](/account/two-factor)
- [Revisar la identidad de la cuenta y los métodos de inicio de sesión](/account/identity-and-sign-in)
- [Eliminar una llave de acceso o recuperar el acceso tras perder un dispositivo](/account/passkeys-remove-or-recover)
