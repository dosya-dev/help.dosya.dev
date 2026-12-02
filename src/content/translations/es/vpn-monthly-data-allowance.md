---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "es",
  "revision": 1,
  "title": "Tu cuota mensual de datos de la VPN",
  "summary": "Comprueba cuántos datos de dosya VPN has usado este mes, qué cuenta para la cuota de uso razonable de 500 GB y qué ocurre si la agotas.",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/constants.ts, apps/api/migrations/0518_vpn.sql, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw y apps/web/src/i18n/messages/en.json. No se alcanzó el límite en una cuenta de prueba para esta guía.",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "límite de datos de VPN",
    "uso razonable",
    "500 GB",
    "uso de la VPN",
    "tarjeta This month"
  ],
  "sourceRevision": 1,
  "sourceHash": "376aa2ba7bd0725e6317de1666575bf726e7fb714d035ab9bc14604a5c2b12a8"
}
---
dosya VPN incluye una cuota de uso razonable de 500 GB de tráfico por mes natural. La mayoría de la gente usa solo una pequeña parte. La cuota existe para que unas pocas conexiones muy intensivas no ralenticen los servidores compartidos a los demás.

## Pasos: comprueba tu uso

- **En una aplicación:** la pantalla de inicio muestra una tarjeta o fila **This month**, por ejemplo **12.4 / 500 GB**.
- **En la web:** abre **VPN** en la aplicación web. La tarjeta **This month** muestra la cantidad usada y la fecha en que se reinicia.

La cifra puede ir unos minutos por detrás de tu uso real, porque los servidores comunican los totales a intervalos.

## Resultado esperado

Ves una única cifra para toda la cuenta. En la web, la tarjeta también indica la fecha en que la cifra vuelve a cero.

## Qué cuenta

- Cuentan los dos sentidos: lo que descargas y lo que subes a través de la VPN.
- Todos los dispositivos de tu cuenta se suman en un único total.
- Los dispositivos conectados detrás de un router que usa tu perfil también cuentan.
- El tráfico con la VPN desactivada no cuenta.

Como orientación, una hora de vídeo en HD son unos 3 GB y una hora de vídeo en 4K, unos 7 GB. Navegar, el correo y la mensajería consumen mucho menos.

## Cuándo se reinicia la cuota

El uso vuelve a cero al comienzo del día 1 de cada mes, en UTC. Según tu zona horaria, eso puede ser la noche del último día del mes o la mañana del día 1.

Los datos sin usar no se acumulan para el mes siguiente.

## Si agotas la cuota

La VPN deja de funcionar el resto del mes y la aplicación muestra:

> «You've used this month's fair-use allowance. The VPN is back on the 1st.»

Un dispositivo que esté conectado en ese momento se desconecta en unos minutos. Tu cuenta, tus archivos, tu plan y tus dispositivos no se ven afectados, y no se cobra nada adicional. La VPN vuelve a funcionar automáticamente después del reinicio.

No hay forma de comprar más datos de VPN para el mes en curso. Si tu trabajo necesita habitualmente más de lo que da la cuota, [contacta con soporte](/troubleshooting/contact-support) y cuéntanos para qué la usas.

## Reduce tu uso

- Desconéctate mientras descargas archivos grandes que no necesitan la VPN, como actualizaciones de juegos.
- Baja la calidad de vídeo en las aplicaciones de streaming.
- Revisa si hay aplicaciones de copia de seguridad o sincronización que suban datos en segundo plano mientras estás conectado.
- Quita los dispositivos de la VPN que no reconozcas. Consulta [Añade, revisa y quita dispositivos de la VPN](/vpn/manage-devices).

## Qué no contamos

Guardamos un único total por cuenta y mes. No registramos a qué sitios o servicios van los datos ni los desglosamos por aplicación. En [Qué registra dosya VPN sobre ti](/vpn/what-we-record) está todo lo que guardamos.

## Guías relacionadas

- [Qué registra dosya VPN sobre ti](/vpn/what-we-record)
- [Quién puede usar dosya VPN y cómo conseguirla](/vpn/plans-and-subscriptions)
- [Conecta y desconecta dosya VPN](/vpn/connect-and-disconnect)
