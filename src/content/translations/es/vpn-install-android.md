---
{
  "articleId": "hc-vpn-install-android",
  "locale": "es",
  "revision": 1,
  "title": "Configura dosya VPN en Android",
  "summary": "Instala dosya VPN desde Google Play en Android 8.0 o posterior, inicia sesión, acepta la solicitud de conexión y conéctate a tu primera ubicación.",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Comprobado en local el 2026-11-27 con el código de apps/vpn-android/app/build.gradle.kts, apps/vpn-android/app/src/main/AndroidManifest.xml, apps/vpn-android/app/src/main/res/values/strings.xml, y Auth.kt, Home.kt, MainActivity.kt y MonitorService.kt en apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn. No se ha hecho ninguna prueba en un dispositivo físico para esta guía.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "VPN para Android",
    "VPN Google Play",
    "solicitud de conexión",
    "notificación de VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "a52584b2991b3213c4397cadc1b3af1544d37f073ee49ec169903ba6d275c43a"
}
---
La aplicación de Android funciona en móviles y tabletas con Android 8.0 o posterior. Instálala desde Google Play, inicia sesión y acepta un aviso del sistema.

## Antes de empezar

- Necesitas una cuenta de dosya. Si no la tienes, créala en la aplicación con Google o GitHub.
- La VPN necesita un plan de pago de dosya o una suscripción de VPN, que puedes comprar en la aplicación.
- En Android solo puede haber una aplicación de VPN activa a la vez. Desactiva antes cualquier otra VPN.

## Pasos: instala e inicia sesión

1. Abre Google Play, busca **dosya VPN** y toca **Install** (instalar). También puedes seguir el enlace a Google Play de la [página de dosya VPN](https://dosya.dev/vpn/).
2. Abre la aplicación y recorre la introducción, o toca **Skip** (omitir).
3. Toca **I already have an account**. Elige **Continue with Google** o **Continue with GitHub**, que abren el navegador, o toca **Sign in with email** e introduce tu correo y tu contraseña.
4. Introduce el código de 6 dígitos de tu aplicación de autenticación si la aplicación lo pide.

Si tu cuenta no incluye la VPN, verás la pantalla **Get dosya VPN**. Elige una duración y toca **Subscribe** para pagar con Google Play, o mejora tu plan de dosya en un navegador y toca **I've upgraded, check again**.

## Pasos: acepta la solicitud de conexión

1. La aplicación explica el permiso en una pantalla titulada **One permission, then you're set**. Toca **Continue**.
2. Android muestra el aviso **Connection request** (solicitud de conexión), que dice que dosya VPN quiere configurar una conexión VPN. Toca **OK**. Android muestra este mismo aviso con todas las aplicaciones de VPN.
3. En Android 13 o posterior, la aplicación también puede pedir permiso para enviar notificaciones. Concédelo si quieres ver el estado de la conexión en el panel de notificaciones. La VPN se conecta elijas lo que elijas.
4. Toca **Connect**.

## Resultado esperado

La pantalla de inicio indica **You're protected**. Aparece un icono de llave en la barra de estado, y una notificación titulada **dosya VPN** dice **Connected through** seguido del código de la ubicación, por ejemplo DE. Toca la notificación para volver a la aplicación.

## Mientras estás conectado

La notificación permanece mientras la VPN esté activa. Gracias a ella, Android mantiene la conexión cuando la aplicación está cerrada. Si el servidor en el que estás se reinicia, la aplicación te pasa al nuevo y la notificación cambia a **Reconnecting**.

La VPN no se inicia sola después de reiniciar el móvil. Para que Android la inicie automáticamente, activa **Always-on VPN** (VPN siempre activada) como se describe en [Bloquea el tráfico si se corta la VPN](/vpn/block-traffic-if-vpn-drops).

## Si has tocado Cancel

Toca **Connect** otra vez y elige **OK** en la solicitud. Si entretanto otra aplicación de VPN ha tomado el control, Android volverá a preguntar la próxima vez que te conectes con dosya VPN.

## Guías relacionadas

- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Bloquea el tráfico si se corta la VPN](/vpn/block-traffic-if-vpn-drops)
- [Quién puede usar dosya VPN y cómo conseguirla](/vpn/plans-and-subscriptions)
