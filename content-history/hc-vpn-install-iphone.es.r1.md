---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "es",
  "revision": 1,
  "title": "Configura dosya VPN en un iPhone o iPad",
  "summary": "Instala dosya VPN en un iPhone o iPad, inicia sesión con tu cuenta de dosya, permite la configuración de VPN y establece tu primera conexión.",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Comprobado en local el 2026-11-27 con el código de apps/vpn-apple/project.yml, apps/vpn-apple/App/Shared/OnboardingView.swift, apps/vpn-apple/App/Shared/SignInView.swift, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/HomeView.swift y apps/vpn-apple/App/Shared/NoPlanView.swift. No se ha hecho ninguna prueba en un dispositivo físico para esta guía.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "VPN para iPhone",
    "VPN para iPad",
    "VPN iOS",
    "añadir configuraciones de VPN",
    "instalar VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "f154d3532fcb280b6f2a2eede379faf5e4424d95922a4a28a3d19c6a656ca66a"
}
---
La aplicación para iPhone y iPad necesita iOS o iPadOS 16 o posterior. Configurarla lleva unos dos minutos, más una espera corta la primera vez que te conectas a una ubicación inactiva.

## Antes de empezar

- Necesitas una cuenta de dosya. Puedes crearla en la aplicación.
- La VPN funciona con un plan de pago de dosya o con una suscripción de VPN. Puedes suscribirte en la aplicación durante la configuración.
- Si tu cuenta usa la verificación en dos pasos, ten a mano tu aplicación de autenticación.

## Pasos: instala e inicia sesión

1. Abre el App Store, busca **dosya VPN** e instálala. La [página de dosya VPN](https://dosya.dev/vpn/) enlaza a su ficha.
2. Abre la aplicación. Pasa las tres páginas de introducción o toca **Skip** (omitir).
3. Toca **I already have an account** y elige **Continue with Google**, **Continue with Apple**, **Continue with GitHub** o **Sign in with email**. Usa el método con el que entras normalmente en dosya.
4. Si la aplicación lo pide, escribe el código de 6 dígitos de tu aplicación de autenticación y toca **Continue**.

Si la aplicación muestra **Get dosya VPN** después de iniciar sesión, tu cuenta aún no incluye la VPN. Elige una duración y toca **Subscribe**, o mejora tu plan de dosya en la web y toca **Check again**.

## Pasos: permite la VPN y conéctate

1. En la pantalla titulada **One permission, then you're set**, toca **Continue**.
2. iOS pregunta si «dosya VPN» puede añadir configuraciones de VPN. Toca **Allow** (permitir) y confirma con Face ID, Touch ID o tu código. Todas las aplicaciones de VPN lo necesitan, y el texto del aviso es el mismo para todas.
3. En la pantalla de inicio, mira la tarjeta **Location**. Tócala para elegir otra ciudad.
4. Toca **Connect**.

Mientras arranca el servidor, la aplicación muestra tres pasos y un cronómetro: el país elegido, **Starting your server** y **Securing the connection**. Una ubicación marcada como **Ready** se conecta en segundos. Una marcada como **about 1–2 min** tarda más o menos eso.

## Resultado esperado

La pantalla indica **You're protected**, con **Connected** y un cronómetro en marcha encima. La tarjeta de abajo muestra la dirección que ven ahora los sitios web y la ciudad por la que sale tu tráfico. También aparece un indicador **VPN** en la barra de estado de iOS o en el Centro de control.

## Si has tocado Don't Allow

La aplicación no puede conectarse sin la configuración de VPN y muestra **We couldn't turn on the VPN on this device. Please try again.** Toca **Connect** otra vez y elige **Allow** cuando iOS te lo pregunte.

Para quitar la configuración más adelante, abre la aplicación **Settings** (Ajustes) de iOS, ve a **General → VPN & Device Management → VPN** y elimina **dosya VPN**. Cerrar sesión en la aplicación no la elimina.

## Guías relacionadas

- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Quién puede usar dosya VPN y cómo conseguirla](/vpn/plans-and-subscriptions)
- [Recuperar el acceso si no puedes completar el segundo paso](/account/two-factor-recovery)
