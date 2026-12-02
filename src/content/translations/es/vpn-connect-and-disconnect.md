---
{
  "articleId": "hc-vpn-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta y desconecta dosya VPN",
  "summary": "Activa y desactiva dosya VPN, interpreta los estados Connected, Starting y Reconnecting y comprueba que tu tráfico pasa por la VPN.",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/vpn-apple/App/Shared/HomeView.swift, apps/vpn-apple/App/Shared/Components.swift, apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw y apps/vpn-linux/src/display.rs. No se hizo ninguna prueba en dispositivos para esta guía.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "conectar VPN",
    "desconectar VPN",
    "mensaje You're protected",
    "estado Reconnecting",
    "comprobar que la VPN funciona"
  ],
  "sourceRevision": 1,
  "sourceHash": "0233890b0f5f6d706e713be16e3b8af1fd543c8d8b82002cc5925b2c36f6e287"
}
---
La pantalla de inicio sigue la misma idea en todas las plataformas: un botón grande y una línea de estado encima. Esta guía explica qué significa cada estado.

## Pasos: conéctate

1. Abre dosya VPN.
2. Mira la tarjeta **Location**. Muestra el país y la ciudad a los que te vas a conectar. Tócala o haz clic en ella para elegir otra ubicación.
3. Pulsa **Connect**.

Si la ubicación ya está en marcha, te conectas en unos segundos. Si está inactiva, la aplicación arranca primero un servidor y muestra el progreso.

## Qué significa cada estado

| Línea de estado | Titular | Qué ocurre |
| --- | --- | --- |
| **Not connected** | **Your connection is open** | El tráfico sale por tu propio proveedor de internet, como siempre. |
| **Starting** | **Starting your server** | Está arrancando un servidor en tu ubicación. El botón muestra un cronómetro. Púlsalo otra vez para cancelar. |
| **Connected** | **You're protected** | Todo lo que hace el dispositivo pasa por el túnel. El cronómetro cuenta cuánto tiempo llevas conectado. |
| **Reconnecting** | **Moving you to a new server** | El servidor de tu ubicación se ha reiniciado. La aplicación te pasa al nuevo, normalmente en menos de un minuto, sin que tengas que hacer nada. |

## Pasos: desconéctate

Pulsa otra vez el botón grande. Mientras estás conectado indica **Disconnect**. En Windows y Linux también puedes hacer clic con el botón derecho en el icono de la bandeja y elegir **Disconnect**.

Puedes cerrar la aplicación mientras estás conectado. El túnel sigue activo hasta que te desconectes, cierres sesión o desactives la VPN en los ajustes del sistema.

## Resultado esperado

Después de conectarte, la línea de estado indica **Connected** con un cronómetro y el titular dice **You're protected**. Después de desconectarte, vuelve a **Not connected**.

## Qué muestra la tarjeta cuando estás conectado

- **Websites see:** la dirección pública del servidor de dosya. Es la que registran los sitios en lugar de tu propia dirección.
- **Traffic leaves from:** la ciudad y el país de ese servidor.
- **This month:** los datos que has usado de tu cuota mensual. Consulta [Tu cuota mensual de datos de la VPN](/vpn/monthly-data-allowance).

## Comprueba que funciona

1. Antes de conectarte, busca en la web «cuál es mi IP» y anota la dirección.
2. Conéctate, recarga la página y compara.

La nueva dirección debería coincidir con la que muestra **Websites see** en la aplicación. Algunos sitios muestran una dirección IPv6, que será distinta de la dirección IPv4 de la aplicación pero también pertenece al servidor de dosya.

## Cuándo se apaga sola la VPN

- Se ha quitado tu dispositivo de la cuenta desde otro dispositivo o desde la aplicación web.
- Tu plan o tu suscripción de VPN ha terminado.
- Se ha activado otra aplicación de VPN o se ha desactivado la VPN en los ajustes del sistema. La aplicación lo respeta y no se reconecta sola.
- La aplicación no ha conseguido llegar a un servidor operativo tras cerca de una docena de intentos a lo largo de varios minutos.

En todos los casos la pantalla de inicio vuelve a **Not connected**, normalmente con un mensaje breve que explica el motivo.

## Guías relacionadas

- [Elige o cambia la ubicación de la VPN](/vpn/choose-location)
- [Por qué una ubicación tarda uno o dos minutos en arrancar](/vpn/first-connection-wait)
- [Soluciona una conexión de dosya VPN que no arranca](/vpn/cannot-connect)
