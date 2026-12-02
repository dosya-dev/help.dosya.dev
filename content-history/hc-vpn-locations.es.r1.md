---
{
  "articleId": "hc-vpn-locations",
  "locale": "es",
  "revision": 1,
  "title": "Elige o cambia la ubicación de la VPN",
  "summary": "Elige una ubicación de dosya VPN, busca en la lista de 20 ciudades, descubre qué significan las etiquetas Ready y about 1–2 min y cambia de ciudad estando conectado.",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/locations.ts, apps/vpn-apple/App/Shared/LocationPickerView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw y apps/vpn-linux/ui/pages.slint. No se hizo ninguna prueba en dispositivos para esta guía.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "ubicación de la VPN",
    "cambiar de país",
    "ciudades de la VPN",
    "lista de servidores",
    "etiqueta Ready"
  ],
  "sourceRevision": 1,
  "sourceHash": "f2f41af833e094e14118f89b78515171e9199831e1eea281c1aeec281f2b348b"
}
---
dosya VPN tiene 20 ubicaciones en 19 países. La aplicación se conecta a la última que usaste. La primera vez es Fráncfort (Alemania).

## Pasos: elige una ubicación

1. En la pantalla de inicio, toca o haz clic en la tarjeta **Location**. En Mac y Linux la tarjeta tiene un botón **Change**.
2. Desplázate por la lista o escribe en el cuadro de búsqueda. Puedes buscar por país, ciudad o código de país de dos letras.
3. Selecciona una fila.

La lista se cierra y la aplicación se conecta a esa ubicación de inmediato. Si ya estabas conectado a otra, la aplicación se desconecta primero de la anterior y luego se conecta a la nueva. Durante unos segundos, entre una y otra, tu tráfico usa tu conexión normal, salvo que hayas activado [Bloquea el tráfico si se corta la VPN](/vpn/block-traffic-if-vpn-drops).

## Interpreta las etiquetas

Cada fila muestra una bandera, el país y la ciudad, y una etiqueta:

- **Ready** con un punto verde: hay un servidor en marcha. Te conectas en segundos.
- **about 1–2 min**: la ubicación está inactiva. Al seleccionarla arranca un servidor, lo que tarda más o menos eso.

Tu última ubicación aparece arriba, en **Recent**. Las demás están agrupadas por región.

## Ubicaciones disponibles

| Región | Ciudades |
| --- | --- |
| Europa | Londres, París, Fráncfort, Ámsterdam, Madrid, Estocolmo, Varsovia |
| América | Nueva Jersey, Los Ángeles, Toronto, Ciudad de México, São Paulo, Santiago |
| Asia-Pacífico | Bombay (Mumbai), Tokio, Seúl, Singapur, Sídney |
| Oriente Medio y África | Tel Aviv, Johannesburgo |

## ¿Qué ubicación elijo?

- **Para ir más rápido,** elige la ciudad más cercana a ti. La aplicación no elige automáticamente la ubicación más rápida.
- **Para usar un servicio de un país concreto,** elige una ciudad de ese país. No podemos prometer que todos los servicios de streaming o de banca acepten conexiones por VPN.
- **Para esperar lo menos posible,** elige una fila marcada como **Ready**.

## Límites al arrancar ubicaciones

Arrancar una ubicación inactiva requiere un servidor nuevo. Para que el reparto sea justo, cada cuenta solo puede arrancar unos pocos servidores nuevos por hora. Si cambias rápido entre muchas ubicaciones inactivas, la aplicación muestra **You've started a lot of locations recently. Please try again in a while.** Las ubicaciones marcadas como **Ready** no se ven afectadas, así que puedes seguir conectándote a ellas.

## Resultado esperado

Después de seleccionar una ciudad, la pantalla de inicio muestra **Connected** y **Traffic leaves from** indica la nueva ciudad. En un sitio de consulta de IP, el país coincide con tu elección.

## Guías relacionadas

- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Por qué una ubicación tarda uno o dos minutos en arrancar](/vpn/first-connection-wait)
- [Cómo funciona dosya VPN](/vpn/how-it-works)
