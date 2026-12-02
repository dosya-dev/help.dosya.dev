---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona una conexión de dosya VPN que no arranca",
  "summary": "Haz estas comprobaciones cuando dosya VPN se quede en Starting o muestre un error: tu plan, la ubicación, los permisos del sistema y tu propia red.",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Client/Display.cs, apps/vpn-linux/src/display.rs, apps/api/src/lib/vpn/entitlement.ts y apps/api/src/pages/api/vpn/devices/index.ts. Los estados de error se leyeron en el código y no se reprodujeron en un dispositivo.",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "la VPN no conecta",
    "error de VPN",
    "se queda en Starting",
    "no se pudo activar la VPN",
    "VPN no disponible"
  ],
  "sourceRevision": 1,
  "sourceHash": "4309a384e35ca00921c12be39d914bae8979876b6aca966a05e1c248b3aaede8"
}
---
Empieza por el mensaje que muestra la aplicación. Cada uno apunta a una causa distinta.

## La aplicación dice que la VPN no forma parte de tu plan

| Mensaje | Qué hacer |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | La cuenta tiene el plan gratuito. Mejora el plan o suscríbete en la aplicación de iPhone, iPad, Mac o Android. Consulta [Quién puede usar dosya VPN](/vpn/plans-and-subscriptions). |
| **Your last payment didn't go through.** | Actualiza tus datos de pago en **Facturación**, en la aplicación web, y luego selecciona **I've upgraded, check again**. En iPhone, iPad y Mac, el botón se llama **Check again**. |
| **You've used this month's fair-use allowance.** | La VPN vuelve el día 1. Consulta [Tu cuota mensual de datos de la VPN](/vpn/monthly-data-allowance). |
| **The VPN isn't available on your account yet.** | Comprueba que has iniciado sesión con la cuenta que tiene el plan. Si es la correcta, contacta con soporte. |
| **We can't check your plan right now.** | Es un problema temporal por nuestra parte. Vuelve a intentarlo dentro de un minuto. |

Si acabas de pagar, espera unos segundos y usa el botón para volver a comprobar. Cerrar sesión y volver a iniciarla también actualiza el plan.

## Pasos: cuando se queda en Starting

Una ubicación inactiva necesita alrededor de 1–2 minutos. Espera tres minutos antes de dar por hecho que algo va mal.

1. Pulsa el botón para cancelar y conéctate a una ubicación marcada como **Ready**. Si funciona, es que la primera ubicación simplemente tardaba en arrancar.
2. Si ves **We couldn't start** seguido de un país, pulsa **Connect** otra vez. La aplicación hace un nuevo intento.
3. Si aparece **All of our VPN servers are busy right now**, espera unos minutos o elige una ubicación **Ready**.

## Mensaje: We couldn't turn on the VPN on this device

El servidor está bien, pero tu dispositivo se negó a abrir el túnel.

- **iPhone, iPad, Mac:** puede que hayas rechazado la configuración de VPN. Pulsa **Connect** y elige **Allow**. En la descarga directa para Mac, comprueba también que la extensión de dosya VPN está permitida en **System Settings** y, si sigue fallando, reinicia el Mac. Consulta [Configura dosya VPN en un Mac](/vpn/install-mac).
- **Android:** acepta la **Connection request**. Si otra aplicación de VPN tiene activado **Always-on VPN** (VPN siempre activada), Android bloquea la nuestra hasta que lo desactives.
- **Windows:** si aparece **The dosya VPN service isn't running**, reinicia el PC. Si vuelve a aparecer el mensaje, reinstala la aplicación.
- **Linux:** sigue las indicaciones del mensaje. El snap necesita `sudo snap connect dosya-vpn:network-manager`, y los demás paquetes necesitan que NetworkManager esté en marcha.

## Mensaje: We couldn't reach dosya

La aplicación no logra contactar en absoluto con nuestro servicio.

1. Comprueba que internet funciona sin la VPN abriendo un sitio web.
2. En una Wi-Fi con página de acceso, como la de un hotel o un aeropuerto, completa primero el acceso.
3. Desactiva otras aplicaciones de VPN, proxy o filtrado y vuelve a intentarlo.

## La red bloquea las VPN

Algunas redes de trabajo, de centros educativos y públicas bloquean WireGuard, que usa el puerto UDP 51820. La aplicación llega a **Securing the connection** y después falla o se reconecta sin parar. Prueba con datos móviles u otra red para confirmarlo. No podemos cambiar el puerto, así que en una red así la VPN no funcionará.

## Se ha quitado este dispositivo

**This device was removed from your dosya VPN devices** significa que se ha quitado desde otro dispositivo o desde la aplicación web. Pulsa **Connect** para añadirlo de nuevo. Si has llegado al límite de 5 dispositivos, quita antes otro.

## Resultado esperado

La línea de estado cambia a **Connected** y el titular indica **You're protected**.

## Si sigue sin funcionar

[Contacta con soporte](/troubleshooting/contact-support) e indica tu plataforma, la versión de la aplicación que aparece al final de **Settings**, la ubicación que has probado y el mensaje exacto. No envíes archivos de perfil ni claves.

## Guías relacionadas

- [Por qué una ubicación tarda uno o dos minutos en arrancar](/vpn/first-connection-wait)
- [Sin internet con dosya VPN conectada](/vpn/no-internet-while-connected)
- [Contacta con soporte y aporta información útil](/troubleshooting/contact-support)
