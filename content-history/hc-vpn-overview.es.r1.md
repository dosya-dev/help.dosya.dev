---
{
  "articleId": "hc-vpn-overview",
  "locale": "es",
  "revision": 1,
  "title": "Cómo funciona dosya VPN",
  "summary": "Descubre qué hace dosya VPN, en qué dispositivos funciona, cómo arrancan las ubicaciones bajo demanda y qué puede proteger la VPN y qué no.",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Comprobado en local el 2026-11-27 con el código de apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/locations.ts, apps/api/migrations/0518_vpn.sql, apps/api/src/pages/api/vpn/index.ts, apps/vpn-android/app/src/main/res/values/strings.xml y apps/vpn-apple/App/Shared/OnboardingView.swift. No se ha hecho ninguna prueba en dispositivos para esta guía.",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "dosya VPN",
    "WireGuard",
    "ubicaciones de VPN",
    "qué hace una VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec8fb970bdf01758bb519d2cfed6ad508ffdeac670b0f88cd7bf92886e518506"
}
---
dosya VPN envía todo lo que tu dispositivo hace en internet por un túnel cifrado hasta un servidor de dosya en la ciudad que elijas. Así, los sitios web ven la dirección de ese servidor en lugar de la de tu casa o tu móvil, y tu proveedor de internet solo ve tráfico cifrado que va hacia dosya.

## Qué incluye

- **Aplicaciones para seis plataformas.** iPhone, iPad, Mac, Android, Windows y Linux. También puedes usar la aplicación oficial de WireGuard o un router con perfiles de la aplicación web.
- **20 ubicaciones en 19 países.** Europa, América, Asia-Pacífico, Oriente Medio y África. Estados Unidos tiene dos: Nueva Jersey y Los Ángeles.
- **Hasta 5 dispositivos** por cuenta.
- **500 GB de tráfico al mes** con uso razonable.
- **WireGuard**, un protocolo de VPN moderno y abierto. Todo el tráfico del dispositivo pasa por el túnel, con IPv4 e IPv6.

La VPN forma parte de todos los planes de pago de dosya, y también puedes comprarla por separado en las aplicaciones de móvil y de Mac. Consulta [Quién puede usar dosya VPN](/vpn/plans-and-subscriptions).

## Los servidores arrancan cuando los necesitas

La mayoría de los servicios de VPN tienen todos sus servidores encendidos todo el día. Nosotros arrancamos un servidor en una ubicación en cuanto alguien lo pide y lo apagamos cuando lleva un rato sin usarse. Por eso cada ubicación muestra en la aplicación una de estas dos etiquetas:

- **Ready** (lista) significa que allí ya hay un servidor en marcha. Conectarse lleva unos segundos.
- **about 1–2 min** significa que la ubicación está inactiva. La aplicación arranca un servidor y se conecta en cuanto está listo.

Todas las personas conectadas a la misma ubicación comparten ese servidor. [Por qué una ubicación tarda uno o dos minutos en arrancar](/vpn/first-connection-wait) explica la espera con más detalle.

## Qué es tu clave y dónde se guarda

Cada dispositivo crea su propia clave de WireGuard la primera vez que te conectas. La mitad privada se queda en ese dispositivo. Nosotros solo recibimos la mitad pública, que es la que permite al servidor reconocer el dispositivo. Nadie en dosya puede reconstruir tu clave ni conectarse en tu nombre.

## Qué no hace una VPN

- No te hace anónimo. Los sitios web pueden seguir reconociéndote por las cuentas en las que inicias sesión, las cookies y la huella del navegador.
- No cambia el cifrado de tus archivos de dosya. Las transferencias de archivos ya van cifradas en tránsito, con o sin la VPN.
- No bloquea anuncios, rastreadores ni malware.
- No sirve para enviar correo masivo. El correo saliente por el puerto 25 está bloqueado en nuestros servidores.

## Pasos: empieza a usarla

1. Comprueba que tu cuenta incluye la VPN. En [Quién puede usar dosya VPN](/vpn/plans-and-subscriptions) están las opciones.
2. Abre la guía de instalación de tu dispositivo: [iPhone y iPad](/vpn/install-iphone-ipad), [Mac](/vpn/install-mac), [Android](/vpn/install-android), [Windows](/vpn/install-windows) o [Linux](/vpn/install-linux).
3. Inicia sesión, elige una ubicación y pulsa **Connect**.

## Resultado esperado

Cuando la aplicación muestra **You're protected** (estás protegido), todas las aplicaciones del dispositivo salen a internet por la ubicación que has elegido. Para saber qué registramos mientras estás conectado, lee [Qué registra dosya VPN sobre ti](/vpn/what-we-record).

## Guías relacionadas

- [Quién puede usar dosya VPN y cómo conseguirla](/vpn/plans-and-subscriptions)
- [Por qué una ubicación tarda uno o dos minutos en arrancar](/vpn/first-connection-wait)
- [Qué registra dosya VPN sobre ti](/vpn/what-we-record)
