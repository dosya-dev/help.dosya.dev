---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "es",
  "revision": 1,
  "title": "Sin internet con dosya VPN conectada",
  "summary": "Averigua por qué los sitios web dejan de cargar o van lentos con dosya VPN conectada, y arréglalo cambiando de ubicación o de red, o modificando el ajuste de bloqueo.",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/api/src/pages/api/vpn/index.ts y apps/vpn-node/README.md. Los síntomas no se reprodujeron en un dispositivo para esta guía.",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN sin internet",
    "VPN lenta",
    "los sitios web no cargan con VPN",
    "estado Reconnecting",
    "no se envía el correo con VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "bf4883459eddf8af9b624ce2180e3442c9d8aa1a6005ad0c1179f1ccc2b14805"
}
---
La aplicación indica **Connected**, pero las páginas no cargan o todo va lento. Sigue estas comprobaciones en orden.

## Pasos: encuentra la causa

### 1. Desconéctate y prueba sin la VPN

Pulsa **Disconnect** y carga un sitio web. Si sigue fallando, el problema está en tu Wi-Fi o en tu conexión móvil, no en la VPN.

Si sigues sin internet incluso después de desconectarte, puede que el ajuste de bloqueo esté reteniendo el tráfico. En Android, desactiva **Block connections without VPN** (Bloquear conexiones sin VPN) en los ajustes de VPN del sistema. En iPhone, iPad y Mac, desactiva **Block traffic if the VPN drops** en **Settings**, dentro de la aplicación.

### 2. Espera a que acabe una reconexión

Si la línea de estado indica **Reconnecting**, el servidor de tu ubicación se ha sustituido y la aplicación te está pasando al nuevo. Suele tardar menos de un minuto. Con el ajuste de bloqueo activado, tus aplicaciones se quedan sin conexión durante ese tiempo. Es lo previsto.

La aplicación comprueba la conexión cada 20 segundos aproximadamente. Si no recibe respuesta del servidor durante unos minutos, intenta recuperar la conexión por su cuenta y sigue probando varios minutos antes de desistir y desactivar la VPN.

### 3. Vuelve a conectarte o cambia de ubicación

1. Desconéctate, espera cinco segundos y vuelve a conectarte.
2. Si no sirve, elige otra ubicación, preferiblemente una marcada como **Ready**.

Si una ubicación falla una y otra vez mientras las demás funcionan, indica a soporte cuál es.

### 4. Después de cambiar de red

Pasar de Wi-Fi a datos móviles o al revés, o reactivar un portátil en reposo, puede dejar el túnel bloqueado un momento. Suele recuperarse solo en menos de un minuto. Desconectarte y volver a conectarte es más rápido.

### 5. Falla un sitio o una aplicación y el resto funciona

- **Los sitios de streaming, banca y compras** rechazan a veces las conexiones desde servidores VPN. Prueba otra ubicación o desconéctate para usarlos.
- **No se puede enviar correo desde una aplicación de correo.** Nuestros servidores bloquean el correo saliente por el puerto 25 para evitar el spam. Configura tu aplicación de correo para que use el puerto 587 o el 465, que admiten la mayoría de los proveedores, o usa el correo web.
- **Las impresoras, el envío a pantallas y otros dispositivos locales** pueden quedar inaccesibles mientras todas las conexiones pasan por el túnel. Desconéctate para usarlos.
- **Un sistema del trabajo o del centro de estudios** puede aceptar solo conexiones desde direcciones que conoce.

### 6. Todo funciona, pero va lento

Una VPN añade un rodeo, así que es normal cierta lentitud. Para reducirla:

- Elige la ubicación más cercana a ti. La distancia influye más que cualquier otra cosa.
- Prueba primero tu velocidad sin la VPN. La VPN no puede ser más rápida que la conexión sobre la que funciona.
- Vuelve a probar a otra hora. Cada ubicación es un único servidor compartido y puede estar ocupado.
- Con Wi-Fi, acércate al router o prueba con un cable.

### 7. Comprueba si hay otra VPN o un filtro

Otra VPN, un agente de seguridad corporativo o una aplicación de filtrado DNS pueden entrar en conflicto con el túnel. Desactívalos y vuelve a conectarte.

## Resultado esperado

Los sitios web vuelven a cargar con **Connected** en la aplicación, y un sitio de consulta de IP sigue mostrando la dirección del servidor de dosya.

## Si sigues sin solución

[Contacta con soporte](/troubleshooting/contact-support) e indica tu plataforma, la versión de la aplicación, la ubicación, el tipo de red que usas y qué ocurre cuando te desconectas. Con eso nos basta para revisar el servidor en cuestión.

## Guías relacionadas

- [Soluciona una conexión de dosya VPN que no arranca](/vpn/cannot-connect)
- [Bloquea el tráfico si se corta la VPN](/vpn/block-traffic-if-vpn-drops)
- [Resuelve una subida o descarga lenta](/troubleshooting/slow-transfer)
