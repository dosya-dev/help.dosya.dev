---
{
  "articleId": "hc-vpn-kill-switch",
  "locale": "es",
  "revision": 1,
  "title": "Bloquea el tráfico si se corta la VPN",
  "summary": "Impide que tus aplicaciones salgan a internet sin la VPN mientras dosya VPN se reconecta, con el interruptor de corte en iPhone, iPad, Mac y Windows o con Always-on VPN en Android.",
  "category": "vpn",
  "articleSlug": "block-traffic-if-vpn-drops",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/TunnelController.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/DpapiVault.cs y apps/vpn-linux/ui/pages.slint. El ajuste no se probó en un dispositivo para esta guía.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-no-internet",
    "hc-vpn-install-android"
  ],
  "keywords": [
    "interruptor de corte (kill switch)",
    "Always-on VPN (VPN siempre activada)",
    "bloquear conexiones sin VPN",
    "la VPN se corta",
    "protección contra fugas"
  ],
  "sourceRevision": 1,
  "sourceHash": "597cf83f762235c60f32dcd42498226457cb1ae3575427c9d26f38fa55c19a4c"
}
---
Si la conexión VPN se corta un momento, por ejemplo mientras se reinicia un servidor, lo normal es que tus aplicaciones pasen a tu conexión habitual. El ajuste **Block traffic if the VPN drops** (bloquear el tráfico si se corta la VPN) lo impide: nada sale del dispositivo hasta que vuelve la VPN. Suele llamarse «kill switch» o interruptor de corte. Viene desactivado.

## Pasos: iPhone, iPad y Mac

1. Abre dosya VPN y ve a **Settings**.
2. En **Connection**, activa **Block traffic if the VPN drops**.
3. Desconéctate y vuelve a conectarte. El ajuste se aplica a partir de la siguiente conexión.

Mientras la VPN se reconecta, tus aplicaciones no pueden acceder a internet. Vuelven a funcionar cuando se recupera la conexión.

## Pasos: Windows

1. Abre dosya VPN y ve a **Settings**.
2. En **Connection**, activa **Block traffic if the VPN drops**.

Mientras la VPN está activa, nada sale del PC si no es a través de dosya VPN, ni siquiera mientras se reinicia un servidor. Al desactivar la VPN se levanta el bloqueo, así que nunca te quedas sin conexión después de desconectarte.

## Pasos: Android

Android incluye esta protección, así que la fila de la aplicación abre los ajustes del sistema en vez de actuar como interruptor.

1. En dosya VPN, abre **Settings** y toca **Block traffic if the VPN drops**. Se abren los ajustes de VPN de Android.
2. Toca el engranaje junto a **dosya VPN**.
3. Activa **Always-on VPN** (VPN siempre activada) y luego **Block connections without VPN** (Bloquear conexiones sin VPN).

Con los dos activados, Android inicia la VPN después de un reinicio y bloquea todo el tráfico siempre que la VPN no esté conectada. Los nombres exactos de estos interruptores varían un poco según el fabricante del móvil.

Ten en cuenta que esto también bloquea el tráfico cuando te desconectas a propósito. Para usar internet sin la VPN, vuelve a desactivar **Block connections without VPN**.

## En Linux

La aplicación de Linux no tiene este ajuste. Si lo necesitas en Linux, lo habitual es una regla de cortafuegos que solo permita el tráfico por la interfaz de la VPN, y eso queda fuera de lo que gestiona la aplicación.

## Resultado esperado

Con el ajuste activado, una página que se está cargando cuando se corta la VPN simplemente se queda en pausa. Continúa cuando la línea de estado vuelve a **Connected**, y entretanto nunca se carga por tu conexión habitual.

## Lo que el ajuste no cubre

- **Cambiar de ubicación.** La aplicación se desconecta de la ciudad anterior antes de conectarse a la nueva. En iPhone, iPad y Mac el bloqueo solo se aplica mientras una conexión está activa o reconectándose, así que puede haber un breve intervalo sin bloqueo.
- **Antes de la primera conexión.** Salvo con Always-on VPN de Android, el tráfico no se bloquea hasta que pulsas **Connect**.
- **Dispositivos locales.** Con el bloqueo activado, algunos dispositivos de tu propia red, como impresoras o dispositivos a los que envías contenido, pueden quedar inaccesibles mientras estás conectado.

## Si internet deja de funcionar

Con este ajuste activado, una VPN que no consigue reconectarse te deja sin conexión, y así está previsto. En iPhone, iPad, Mac y Windows, abre la aplicación y pulsa **Disconnect**, o desactiva el ajuste. En Android, no se levanta el bloqueo cuando te desconectas: desactiva **Block connections without VPN** en los ajustes de VPN del sistema. En [Sin internet con dosya VPN conectada](/vpn/no-internet-while-connected) encontrarás más comprobaciones.

## Guías relacionadas

- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Sin internet con dosya VPN conectada](/vpn/no-internet-while-connected)
- [Configura dosya VPN en Android](/vpn/install-android)
