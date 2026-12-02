---
{
  "articleId": "hc-vpn-privacy",
  "locale": "es",
  "revision": 1,
  "title": "Qué registra dosya VPN sobre ti",
  "summary": "Consulta qué almacena exactamente dosya VPN cuando te conectas, qué no ve ni guarda nunca, dónde está tu clave y qué servidor DNS usa la VPN.",
  "category": "vpn",
  "articleSlug": "what-we-record",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/pages/api/internal/vpn/node/sync.ts, apps/api/src/lib/audit/non-audited.ts, apps/api/src/pages/api/vpn/index.ts, apps/vpn-node/image/setup.sh y apps/vpn-node/README.md. Esta guía describe el servicio tal como estaba construido en esa fecha. No es asesoramiento jurídico ni sustituye a la política de privacidad.",
  "related": [
    "hc-vpn-overview",
    "hc-vpn-fair-use",
    "hc-sessions"
  ],
  "keywords": [
    "registros de VPN",
    "sin registros",
    "privacidad de la VPN",
    "qué datos guarda la VPN",
    "DNS"
  ],
  "sourceRevision": 1,
  "sourceHash": "fc58820727c9686a9ab7fbd9e4c804dc69d432c40a57155896c94f3e7a098746"
}
---
Hemos creado dosya VPN para que guarde lo mínimo necesario para prestar el servicio y aplicar sus límites. Esta guía detalla qué significa eso en la práctica.

## Lo que nunca registramos

- **Los sitios web y servicios que usas.** Los servidores no registran destinos, y no se envía nada sobre ellos a nuestros sistemas.
- **El contenido de tu tráfico.**
- **La dirección desde la que te conectas.** Los servidores VPN nos comunican el uso solo por clave de dispositivo. Nuestros sistemas rechazan cualquier informe que incluya una dirección de cliente.
- **Tu clave privada.** Se crea en tu dispositivo, o en tu navegador en el caso de los perfiles de WireGuard, y nunca sale de él.

## Lo que sí guardamos

| Qué | Por qué | Detalle |
| --- | --- | --- |
| Datos usados al mes | Para aplicar la cuota de uso razonable | Un total por cuenta para cada mes, subida más descarga. Sin desglose por sitio, aplicación ni ubicación. |
| Tus dispositivos de la VPN | Para que los servidores puedan reconocerlos | El nombre y el tipo que indicaste, la clave pública, cuándo se añadió y cuándo se quitó. |
| Cuándo se conectó cada dispositivo por última vez | Para mostrarlo en tu lista de dispositivos | Una marca de tiempo por dispositivo, que se actualiza mientras está conectado. |
| Quién arrancó un servidor | Para limitar cuántos servidores arranca una cuenta | Cuando al pulsar **Connect** arrancas una ubicación inactiva, registramos que tu cuenta la arrancó y cuándo. Conectarte a una ubicación que ya está en marcha no deja ese registro. |

No guardamos un historial de tus conexiones. Aparte de los dos registros anteriores, la hora de la última conexión de cada dispositivo y los arranques de servidores, no hay ninguna lista de sesiones, horas ni duraciones.

## Pasos: consulta lo que tenemos de tu cuenta

1. Inicia sesión en la aplicación web y abre **VPN** en la barra lateral.
2. Mira **Your devices**. Cada fila es un dispositivo almacenado con la hora de su última conexión.
3. Mira **This month**. Esa cifra es el total almacenado del mes en curso.

## Resultado esperado

Una lista de dispositivos y un total mensual son los datos de la VPN vinculados a tu cuenta que puedes revisar tú mismo. Si quitas un dispositivo ahí, deja de conectarse en un plazo de 2 minutos.

## Qué sabe un servidor VPN mientras estás conectado

Para enrutar el tráfico, un servidor en marcha tiene necesariamente en memoria la dirección actual y la clave pública de tu dispositivo. Nuestros servidores están configurados para que los registros del sistema se guarden solo en memoria, no en disco. Cuando un servidor se elimina tras quedar inactiva su ubicación, esa memoria desaparece.

## Consultas DNS

Mientras estás conectado, tu dispositivo envía las consultas DNS por el túnel a Quad9 (9.9.9.9 y 149.112.112.112), un servidor DNS público e independiente. Quad9 ve que las consultas llegan desde el servidor de dosya, no desde tu dirección. Nosotros no gestionamos ni registramos estas consultas.

## Tu cuenta de dosya va aparte

Iniciar sesión en una aplicación de la VPN es un inicio de sesión normal de dosya. Como cualquier otra sesión, aparece en la lista de sesiones de tu cuenta con su dispositivo y su ubicación aproximada. Ese registro se refiere al inicio de sesión, no a lo que haces a través de la VPN. Consulta la [guía de sesiones](/account/sessions).

Los pagos de un plan o de una suscripción de VPN los gestionan nuestro proveedor de pagos, Apple o Google, y se registran como compras.

## Lo que otros pueden seguir viendo

- **Tu proveedor de internet** ve que envías tráfico cifrado a un servidor de dosya VPN, y cuánto.
- **Los sitios web** ven la dirección del servidor de dosya y pueden seguir identificándote por tus cuentas, las cookies o la identificación por huella del navegador.
- **La empresa que aloja nuestros servidores** puede ver el tráfico que sale del servidor hacia los sitios web, como ocurre con cualquier VPN.

Una VPN mejora la privacidad en redes que no son de confianza y oculta tu dirección a los sitios. No te hace anónimo.

## Guías relacionadas

- [Cómo funciona dosya VPN](/vpn/how-it-works)
- [Tu cuota mensual de datos de la VPN](/vpn/monthly-data-allowance)
- [Revisa las sesiones activas](/account/sessions)
