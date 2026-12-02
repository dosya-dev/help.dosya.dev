---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "es",
  "revision": 1,
  "title": "Configura dosya VPN en un Mac",
  "summary": "Instala dosya VPN en macOS desde el Mac App Store o por descarga directa, acepta los avisos del sistema y conéctate desde la ventana o la barra de menús.",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Comprobado en local el 2026-11-27 con el código de apps/vpn-apple/project.yml, apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift, apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift, apps/vpn-apple/scripts/direct-dmg.sh, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/SignInView.swift y apps/vpn-apple/App/Shared/AppModel.swift. La aprobación de la extensión del sistema no se ha probado en un Mac para esta guía.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN para Mac",
    "VPN macOS",
    "extensión del sistema",
    "ajuste Network Extensions",
    "VPN en la barra de menús"
  ],
  "sourceRevision": 1,
  "sourceHash": "3671c7020788f3db086acbf13655fdaab1a1ee295980ba4113db6cf73f77ba3a"
}
---
dosya VPN funciona en macOS 13 o posterior, en los Mac con chip de Apple y con Intel. Hay dos versiones que se conectan igual, pero se diferencian en cómo se instalan y en cómo se pagan.

| | Mac App Store | Descarga directa |
| --- | --- | --- |
| Dónde conseguirla | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/), como `.dmg` |
| Inicio de sesión | Google, Apple, GitHub o correo | Google, GitHub o correo |
| Suscripción en la aplicación | Sí | No, usa un plan de pago de dosya |
| Aprobación adicional | Ninguna | Permitir una extensión del sistema una vez |

## Pasos: versión del Mac App Store

1. Instala **dosya VPN** desde el Mac App Store y ábrela.
2. Inicia sesión con tu cuenta de dosya.
3. En **One permission, then you're set**, haz clic en **Continue**.
4. Cuando macOS pida añadir configuraciones de VPN, haz clic en **Allow** (permitir) e introduce la contraseña de tu Mac.
5. Haz clic en **Connect**.

## Pasos: versión de descarga directa

1. Descarga el `.dmg` desde la página de dosya VPN, ábrelo y arrastra **dosya VPN** a **Applications** (Aplicaciones). La descarga está certificada por Apple (notarización).
2. Abre la aplicación desde **Applications**. Si la abres desde otro sitio, te ofrece **Move to Applications**. macOS solo activa una VPN para las aplicaciones que están en esa carpeta.
3. Inicia sesión, haz clic en **Continue** en la pantalla del permiso y luego en **Connect**.
4. macOS abre **System Settings** (Ajustes del Sistema) para que permitas la extensión de dosya VPN:
   - **macOS 15 o posterior:** ve a **General → Login Items & Extensions → Network Extensions** y activa **dosya VPN**.
   - **macOS 13 o 14:** ve a **Privacy & Security** y haz clic en **Allow** junto a dosya VPN.
5. Vuelve a la aplicación. Cuando aparezca el aviso de la VPN, haz clic en **Allow**. Si la aplicación no continúa sola, haz clic otra vez en **Connect**.

La extensión solo se aprueba una vez. Las siguientes conexiones se saltan ese paso.

## Usa la barra de menús

Mientras la aplicación está abierta hay un icono de encendido en la barra de menús, que aparece relleno cuando estás conectado. Haz clic en él para ver un panel pequeño con un botón de conexión, el estado actual, la dirección que ven los sitios web y el uso de este mes. **Open dosya VPN** recupera la ventana principal y **Quit** cierra la aplicación.

## Resultado esperado

La ventana muestra **You're protected** y **Connected** con un cronómetro, y el panel de la barra de menús indica **Connected** seguido del país.

## Ten en cuenta

- Cerrar sesión en la versión de descarga directa también borra su configuración de VPN, así que macOS te pedirá que la permitas de nuevo la próxima vez.
- Si no pasa nada después de aprobar la extensión, reinicia el Mac y vuelve a conectarte.
- Para desinstalarla, cierra la aplicación y muévela de **Applications** a la Papelera.

## Guías relacionadas

- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
- [Bloquea el tráfico si se corta la VPN](/vpn/block-traffic-if-vpn-drops)
- [Soluciona una conexión de dosya VPN que no arranca](/vpn/cannot-connect)
