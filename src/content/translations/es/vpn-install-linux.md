---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "es",
  "revision": 1,
  "title": "Configura dosya VPN en Linux",
  "summary": "Instala dosya VPN en Linux desde un paquete deb, rpm, AppImage o snap, concede al snap el permiso de red, inicia sesión y conéctate mediante NetworkManager.",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/vpn-linux/Cargo.toml, apps/vpn-linux/build/package.sh, apps/vpn-linux/snap/snapcraft.yaml, apps/vpn-linux/src/tunnel/nm.rs, apps/vpn-linux/src/display.rs, apps/vpn-linux/src/tray.rs, apps/vpn-linux/src/store.rs y apps/vpn-linux/ui/auth.slint. Los paquetes no se instalaron en un ordenador con Linux para esta guía.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "VPN para Linux",
    "NetworkManager con WireGuard",
    "comando snap connect",
    "paquetes deb, rpm y AppImage",
    "VPN Ubuntu"
  ],
  "sourceRevision": 1,
  "sourceHash": "896338d13b86f03e58de47ed313f999be303a209f1c18cd72bc37ecf1316f4d7"
}
---
La aplicación de Linux es una pequeña ventana nativa que pide a NetworkManager que gestione el túnel de WireGuard. No necesitas la contraseña de root para conectarte.

## Requisitos

- Ubuntu 22.04, Debian 12, Fedora 38 o una versión posterior de una distribución similar.
- Un ordenador x64 o Arm64.
- **NetworkManager** compatible con WireGuard. La mayoría de las distribuciones de escritorio ya lo usan. Los sistemas que gestionan la red de otra forma pueden usar en su lugar [perfiles de WireGuard](/vpn/wireguard-profiles).
- Un plan de pago de dosya o una suscripción de VPN en tu cuenta. La aplicación de Linux no tiene pantalla de compra.

## Pasos: instala un paquete

Descarga el archivo para tu sistema desde la [página de dosya VPN](https://dosya.dev/vpn/).

- **Debian, Ubuntu, Mint:** instala el `.deb` con tu instalador de software, o ejecuta `sudo apt install ./` seguido del nombre del archivo.
- **Fedora, openSUSE:** instala el `.rpm` con tu instalador de software, o ejecuta `sudo dnf install ./` seguido del nombre del archivo.
- **Cualquier distribución:** descarga el AppImage, hazlo ejecutable con `chmod +x` y ábrelo.

## Pasos: instala el snap

1. Ejecuta `sudo snap install dosya-vpn`.
2. Da permiso al snap para gestionar conexiones de red:

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

El paso 2 solo hace falta una vez. Sin él, la conexión falla con un mensaje que repite este comando.

## Pasos: inicia sesión y conéctate

1. Abre **dosya VPN** desde el menú de aplicaciones.
2. Elige **I already have an account** y luego **Continue with Google**, **Continue with GitHub** o **Sign in with email**.
3. Haz clic en **Connect**. Si antes quieres elegir otra ciudad, usa **Change** en la tarjeta **Location**.

## Resultado esperado

La ventana indica **You're protected** y **Connected** con un cronómetro. En el menú de red de tu escritorio aparece activa una conexión llamada **dosya VPN**.

## Ten en cuenta

- El túnel solo existe mientras estás conectado. Tu clave se guarda en tu propia carpeta de configuración (`~/.config/dosya-vpn`), que solo tú puedes leer, y nunca se escribe en los ajustes de red del sistema.
- Si tu escritorio tiene bandeja del sistema, la VPN sigue activa al cerrar la ventana. El menú de la bandeja ofrece **Open dosya VPN**, **Disconnect** y **Quit dosya VPN**. Sin bandeja, cerrar la ventana cierra la aplicación.
- La aplicación de Linux no tiene ningún ajuste para bloquear el tráfico si se corta la VPN, y no se conecta sola al iniciar sesión.

## Si falla la conexión

- **dosya VPN needs NetworkManager with WireGuard support:** falta NetworkManager, está detenido o es anterior a la versión 1.20. Instálalo o inícialo.
- **Your system didn't let dosya VPN add a network connection:** probablemente estás conectado por SSH u otra sesión remota. Conéctate desde una sesión iniciada directamente en el ordenador.

## Guías relacionadas

- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Elige o cambia la ubicación de la VPN](/vpn/choose-location)
- [Usa dosya VPN con la aplicación WireGuard o un router](/vpn/wireguard-profiles)
