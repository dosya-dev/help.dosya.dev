---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "es",
  "revision": 1,
  "title": "Configura dosya VPN en Windows",
  "summary": "Instala dosya VPN en Windows 10 u 11 con el instalador MSI, inicia sesión desde el navegador, conéctate y controla la VPN desde el icono de la bandeja.",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Comprobado en local el 2026-11-27 con el código de apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/installer/Package.wxs, apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj, apps/vpn-windows/src/DosyaVpn.App/Tray.cs y apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs. El instalador no se ha ejecutado en un PC con Windows para esta guía.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN para Windows",
    "VPN Windows 11",
    "instalador MSI",
    "icono de la bandeja",
    "PC con Arm64"
  ],
  "sourceRevision": 1,
  "sourceHash": "f1bed708b3826aed1f9be8256a239c065506c00c39b6453736cba3bf2cba69ab"
}
---
dosya VPN para Windows funciona en Windows 10 versión 1809 o posterior y en Windows 11. Hay instaladores para PC x64 y Arm64.

## Antes de empezar

- Necesitas permisos de administrador en el PC. El instalador añade un servicio en segundo plano que mantiene el túnel.
- En la aplicación de Windows se inicia sesión con **Google** o **GitHub**. No tiene formulario de correo y contraseña. Si entras en dosya con correo y contraseña, usa en su lugar la aplicación WireGuard, como se describe en [Usa dosya VPN con la aplicación WireGuard o un router](/vpn/wireguard-profiles).
- La aplicación de Windows no tiene pantalla de compra. Tu cuenta necesita un plan de pago de dosya o una suscripción de VPN comprada en un móvil o un Mac.

## Pasos: instala la aplicación

1. Abre la [página de dosya VPN](https://dosya.dev/vpn/) y descarga el `.msi` de Windows para tu PC. Elige **x64** para la mayoría de los PC y **Arm64** para los equipos con Snapdragon.
2. Ejecuta el archivo y acepta el aviso de administrador de Windows. Si Windows advierte sobre el editor, comprueba que el archivo procede de dosya.dev antes de continuar.
3. Abre **dosya VPN** desde el menú Inicio.

La aplicación se instala en Program Files para todos los usuarios del PC y se abre en la bandeja al iniciar Windows.

## Pasos: inicia sesión y conéctate

1. Lee u omite la introducción y elige **I already have an account**.
2. Selecciona **Continue with Google** o **Continue with GitHub**. Se abre el navegador. Completa allí el inicio de sesión y la ventana de la aplicación se actualiza sola.
3. Escribe el código de 6 dígitos de tu aplicación de autenticación si la aplicación lo pide.
4. Mira la tarjeta **Location** y haz clic en **Connect**. El botón muestra un cronómetro y **Click to cancel** mientras arranca el servidor.

## Resultado esperado

La ventana indica **You're protected**, con **Connected** y un cronómetro. También muestra la dirección que ven los sitios web, por dónde sale tu tráfico y el uso de este mes. El punto del icono de la bandeja se pone verde.

## Usa el icono de la bandeja

Cerrar la ventana no te desconecta. La aplicación sigue en la bandeja del sistema, junto al reloj. Haz clic con el botón derecho en el icono para ver **Open dosya VPN**, **Connect** o **Disconnect**, y **Quit dosya VPN**.

## PC compartidos

Solo una persona a la vez puede usar el túnel. Si otra persona con sesión iniciada en el mismo PC está conectada, verás **Someone else signed in to this computer is using dosya VPN right now**. Podrás conectarte cuando se desconecte.

## Desinstalación

Abre **Settings → Apps → Installed apps**, busca **dosya VPN** y elige **Uninstall** (desinstalar). Esto detiene y elimina el servicio, borra del PC los datos de la aplicación y quita este PC de tu lista de dispositivos de la VPN.

## Guías relacionadas

- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Bloquea el tráfico si se corta la VPN](/vpn/block-traffic-if-vpn-drops)
- [Soluciona una conexión de dosya VPN que no arranca](/vpn/cannot-connect)
