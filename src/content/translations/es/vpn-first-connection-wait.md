---
{
  "articleId": "hc-vpn-server-start",
  "locale": "es",
  "revision": 1,
  "title": "Por qué una ubicación tarda uno o dos minutos en arrancar",
  "summary": "Descubre por qué una ubicación inactiva de dosya VPN necesita alrededor de 1–2 minutos para arrancar, cuándo se apagan los servidores y cómo evitar la espera.",
  "category": "vpn",
  "articleSlug": "first-connection-wait",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/sweep.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/pages/api/vpn/locations/[code]/start.ts, apps/vpn-node/README.md, apps/web/src/pages/vpn.tsx y apps/vpn-android/app/src/main/res/values/strings.xml. Los tiempos de arranque proceden de nuestras propias mediciones del 2026-11-24 y el 2026-11-25. No se hizo ninguna prueba de tiempos nueva para esta guía.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-connect",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "mensaje Starting your server",
    "VPN lenta al conectar",
    "entre 1 y 2 minutos",
    "servidor bajo demanda",
    "servidores ocupados"
  ],
  "sourceRevision": 1,
  "sourceHash": "5e357ef0fb8ca57b5b8330668b0c3e85de7ce6fd484df4da3bd5c387342559e2"
}
---
Cuando te conectas a una ubicación que nadie está usando, dosya VPN crea allí un servidor nuevo para ti. Eso lleva alrededor de 1–2 minutos. Una vez que el servidor está en marcha, tú y todas las personas que elijan esa ubicación os conectáis en segundos.

## Qué ves mientras arranca

El botón muestra un cronómetro y la aplicación indica tres pasos:

1. El país que has elegido.
2. **Starting your server in** y la ciudad. Es el paso que más tarda.
3. **Securing the connection**, que lleva uno o dos segundos.

Puedes dejar la aplicación abierta o ponerla en segundo plano. Para dejar de esperar, pulsa otra vez el botón y cancela. Cancelar no cuesta nada.

En nuestras pruebas, un servidor nuevo tardó aproximadamente entre 70 y 90 segundos en estar listo. Si un servidor no ha arrancado después de 10 minutos, lo damos por perdido y la aplicación muestra **We couldn't start** con el nombre del país. Al pulsar **Connect** otra vez empieza un nuevo intento.

## Cuándo se apagan los servidores

Un servidor sigue encendido mientras haya algún dispositivo conectado a él. Cuando se desconecta el último, lo mantenemos en marcha un rato por si alguien vuelve y después lo eliminamos. En la práctica, eso ocurre entre 30 y 90 minutos después de que la ubicación se quede inactiva.

Así, si te desconectas para comer y vuelves a conectarte, la ubicación suele seguir en **Ready**. Si te conectas de nuevo a la mañana siguiente, cuenta otra vez con la espera corta, salvo que otras personas estén usando esa ciudad.

## Pasos: evita la espera

- Elige en la lista una ubicación marcada como **Ready**.
- Sigue conectado. Una conexión activa mantiene el servidor en marcha.
- Abre la aplicación un minuto antes de necesitarla y pulsa **Connect** en ese momento.

## Resultado esperado

Una ubicación inactiva llega a **Connected** alrededor de 1–2 minutos después de pulsar **Connect**. Una que está en **Ready** llega en segundos.

## Por qué lo hemos hecho así

Mantener un servidor en 20 ciudades día y noche cuesta lo mismo haya o no alguien conectado. Arrancarlos bajo demanda nos permite incluir la VPN en todos los planes de pago en lugar de cobrar más por ella. Además, cada servidor es nuevo: sus registros solo están en memoria y desaparecen cuando el servidor se elimina.

## Mensajes que puedes ver

- **All of our VPN servers are busy right now. Please try again in a few minutes.** Limitamos cuántos servidores funcionan a la vez. Prueba con una ubicación marcada como **Ready** o espera unos minutos.
- **New VPN connections are paused for the rest of the month. Locations that are already running still work.** Hemos alcanzado nuestro límite mensual de arranque de servidores nuevos. Elige una ubicación **Ready**.
- **You've started a lot of locations recently. Please try again in a while.** Una cuenta puede arrancar un número limitado de servidores nuevos por hora. Espera o usa una ubicación **Ready**.

## Si un servidor se reinicia mientras estás conectado

A veces sustituimos un servidor mientras hay gente conectada. La aplicación lo detecta, muestra **Reconnecting** y te pasa al servidor nuevo, normalmente en menos de un minuto. No hace falta que pulses nada.

## Guías relacionadas

- [Elige o cambia la ubicación de la VPN](/vpn/choose-location)
- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Soluciona una conexión de dosya VPN que no arranca](/vpn/cannot-connect)
