---
{
  "articleId": "hc-vpn-devices",
  "locale": "es",
  "revision": 1,
  "title": "Añade, revisa y quita dispositivos de la VPN",
  "summary": "Consulta qué dispositivos usan dosya VPN con tu cuenta, no superes el límite de 5 dispositivos, quita un móvil u ordenador que ya no uses y vuelve a añadirlo más adelante.",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/api/src/lib/vpn/devices.ts, apps/api/src/pages/api/vpn/devices/index.ts, apps/api/src/lib/vpn/peer-cache.ts, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs, apps/web/src/pages/vpn.tsx y apps/web/src/i18n/messages/en.json. No se añadió ni se quitó ningún dispositivo para esta guía.",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "dispositivos de la VPN",
    "límite de dispositivos",
    "quitar dispositivo",
    "móvil perdido VPN",
    "5 dispositivos"
  ],
  "sourceRevision": 1,
  "sourceHash": "347964e490f9d4f7072181009921f66955c14157aaf45c84be9892a4e902200e"
}
---
Cada móvil, tableta u ordenador que conectas pasa a ser un dispositivo de la VPN en tu cuenta. Puedes tener hasta 5. Un dispositivo se añade automáticamente la primera vez que te conectas desde una aplicación de dosya VPN.

## Dónde ver tus dispositivos

- **En una aplicación:** abre **Settings** y desplázate hasta **Devices**. El encabezado muestra cuántos tienes, por ejemplo **Devices · 2 of 5**.
- **En la web:** inicia sesión en [app.dosya.dev](https://app.dosya.dev), abre **VPN** en la barra lateral y busca **Your devices**.

Cada fila muestra el nombre del dispositivo y cuándo se conectó por última vez: **Active now**, un tiempo como **3 hours ago** o **Not connected yet**. La aplicación indica cuál es el dispositivo que tienes en la mano.

## Pasos: quita el dispositivo que estás usando

1. Abre **Settings** en la aplicación dosya VPN.
2. Selecciona **Remove this device**.
3. En el aviso **Are you sure?**, selecciona **Remove**.

La VPN se desconecta y este dispositivo deja de contar para tu límite. Tu sesión sigue iniciada, y si más adelante pulsas **Connect** se añade de nuevo con una clave nueva.

## Pasos: quita un dispositivo que ya no tienes

Sirve para un móvil perdido o un ordenador antiguo.

1. Inicia sesión en la aplicación web y abre **VPN**.
2. En **Your devices**, selecciona **Remove** junto al dispositivo.
3. Confirma en el aviso **Are you sure?**.

El dispositivo deja de conectarse en un plazo de 2 minutos, aunque esté conectado en ese momento. Si se configuró con perfiles de WireGuard, esos perfiles dejan de funcionar definitivamente.

Si has perdido el dispositivo o te lo han robado, cierra también su sesión. Sigue la [guía de sesiones](/account/sessions) para cerrar la sesión de tu cuenta de dosya en ese dispositivo.

## Resultado esperado

El dispositivo que has quitado desaparece de la lista y el recuento del encabezado **Devices** baja en uno.

## Cuando llegas al límite

Si intentas añadir un sexto dispositivo, aparece el error **You can have up to 5 devices. Remove one to add another.** Quita uno que ya no uses y vuelve a conectarte en el dispositivo nuevo.

El límite cuenta los dispositivos de la cuenta, no las conexiones en uso. Puedes tener configurados cinco móviles y ordenadores, y los cinco pueden estar conectados a la vez.

## Desinstalar, cerrar sesión y borrar la aplicación

- Desinstalar dosya VPN en Windows quita ese PC de tu lista.
- Cerrar sesión no quita el dispositivo. Sigue en la lista hasta que lo quites.
- Borrar la aplicación de un móvil tampoco quita el dispositivo. Quítalo después en la web.

## Si no puedes añadir un dispositivo

**You've added a lot of devices recently. Please try again later.** aparece cuando se han añadido y quitado dispositivos muchas veces en un mes. Así se evita que una cuenta se comparta entre muchas personas. Espera unos días o [contacta con soporte](/troubleshooting/contact-support) si lo necesitas de verdad, por ejemplo para sustituir varios dispositivos a la vez.

## Guías relacionadas

- [Usa dosya VPN con la aplicación WireGuard o un router](/vpn/wireguard-profiles)
- [Revisa las sesiones activas](/account/sessions)
- [Tu cuota mensual de datos de la VPN](/vpn/monthly-data-allowance)
