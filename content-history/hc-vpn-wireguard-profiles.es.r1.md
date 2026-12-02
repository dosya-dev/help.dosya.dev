---
{
  "articleId": "hc-vpn-wireguard-profiles",
  "locale": "es",
  "revision": 1,
  "title": "Usa dosya VPN con la aplicación WireGuard o un router",
  "summary": "Crea perfiles de WireGuard para dosya VPN en la aplicación web, escanea el código QR o descarga los archivos, arranca una ubicación y activa el túnel.",
  "category": "vpn",
  "articleSlug": "wireguard-profiles",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/web/src/pages/vpn.tsx, apps/web/src/components/vpn/vpn-profiles.tsx, apps/web/src/components/vpn/vpn-dialogs.tsx, apps/web/src/lib/vpn-config.ts, apps/web/src/lib/vpn-guide.ts, apps/web/src/i18n/messages/en.json y apps/api/src/pages/api/vpn/index.ts. No se importó ningún perfil en un cliente de WireGuard ni en un router para esta guía.",
  "related": [
    "hc-vpn-devices",
    "hc-vpn-server-start",
    "hc-vpn-install-linux"
  ],
  "keywords": [
    "perfil de WireGuard",
    "archivo conf",
    "código QR",
    "VPN en el router",
    "aplicación WireGuard"
  ],
  "sourceRevision": 1,
  "sourceHash": "3d9518b5e1d6c70f0af84a8c99d8b56d2bddccdd343e1839978d86302774c6c6"
}
---
No tienes por qué usar nuestras aplicaciones. Cualquier cliente de WireGuard puede conectarse a dosya VPN con un perfil creado en la aplicación web. Es útil para routers, para dispositivos para los que no tenemos aplicación y para quien ya usa WireGuard.

La diferencia con nuestras aplicaciones: un cliente de WireGuard no puede arrancar un servidor por sí solo. Primero arrancas la ubicación en la web y después activas el túnel.

## Pasos: crea un dispositivo y sus perfiles

1. Inicia sesión en [app.dosya.dev](https://app.dosya.dev) y abre **VPN** en la barra lateral.
2. Selecciona **Add a device**.
3. Escribe un **Device name** que reconozcas, elige qué tipo de dispositivo es y selecciona **Create**.
4. Pasa los perfiles al dispositivo:
   - **Móvil o tableta:** abre la aplicación WireGuard, toca **+**, elige **Scan from QR code** y escanea el código de la pantalla. Usa **Profile for** para cambiar el código a otra ubicación.
   - **Ordenador o router:** selecciona **Download all 20 locations**. Se descarga `dosya-vpn-profiles.zip`, con un archivo `.conf` por ubicación, con nombres como `dosya-de.conf`.
5. Selecciona **I've scanned it** cuando acabes.

Guarda el zip descargado en un lugar seguro. La clave de este dispositivo se crea en tu navegador y nunca se nos envía, así que no podemos volver a mostrar estos perfiles.

## Pasos: conéctate

1. En la página **VPN**, busca la ubicación en la lista **Locations** y selecciona **Start**. Su etiqueta cambia a **Starting** con un cronómetro y después a **Ready**. Una ubicación que ya está en **Ready** muestra **Connect** y no necesita espera.
2. Cuando la página indique **Ready: turn the tunnel on in the WireGuard app**, activa en tu cliente de WireGuard el perfil de esa misma ubicación.
3. Observa la página. Cambia a **Connected** con el nombre de tu dispositivo en cuanto el servidor ve tu dispositivo.

Si la página muestra **Not connecting?**, desactiva el túnel, espera unos segundos y vuelve a activarlo.

## Resultado esperado

La página **VPN** muestra **Connected** con el nombre de tu dispositivo. Tu cliente de WireGuard muestra un «handshake» reciente y datos en ambos sentidos.

## Añade más ubicaciones a un dispositivo existente

1. En **Your devices**, selecciona **Get profiles** junto al dispositivo.
2. Elige uno de los archivos `.conf` que ya tiene ese dispositivo. El archivo se lee en tu navegador y no se sube.
3. Descarga o escanea los perfiles de las demás ubicaciones.

Un archivo de otro dispositivo se rechaza con el mensaje **This file belongs to a different device.**

## Routers y conexiones permanentes

Importa el archivo `.conf` de una ubicación en los ajustes del cliente de WireGuard de tu router. Ten en cuenta dos cosas:

- Un servidor sigue encendido mientras haya un dispositivo conectado a él, así que un router que mantiene el túnel activo mantiene su ubicación en marcha.
- Si el router pierde el túnel el tiempo suficiente para que la ubicación se apague, tendrás que arrancar de nuevo la ubicación en la página **VPN** para que el router pueda reconectarse.

Los dispositivos conectados tras el router cuentan como uno de tus 5 dispositivos y comparten la misma cuota mensual de datos.

## Detalles de los perfiles

Los perfiles envían todo el tráfico IPv4 e IPv6 por el túnel, usan el puerto UDP 51820 y establecen 9.9.9.9 y 149.112.112.112 como servidores DNS. Si editas **AllowedIPs** para enrutar solo parte del tráfico, el resto usa tu conexión normal.

## Guías relacionadas

- [Añade, revisa y quita dispositivos de la VPN](/vpn/manage-devices)
- [Por qué una ubicación tarda uno o dos minutos en arrancar](/vpn/first-connection-wait)
- [Configura dosya VPN en Linux](/vpn/install-linux)
