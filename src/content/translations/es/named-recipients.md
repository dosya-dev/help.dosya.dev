---
{
  "articleId": "hc-named-recipients",
  "locale": "es",
  "revision": 1,
  "title": "Comparte con destinatarios de correo concretos",
  "summary": "Envía un enlace privado a correos concretos, prueba el código de un solo uso y comprende qué pasa al reenviar la URL.",
  "category": "sharing",
  "articleSlug": "named-recipients",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron diálogo inglés Por correo, control público de código, Compartido, estadísticas, código web/API y pruebas de destinatarios el 2026-10-12. Capturas con datos locales aislados y correos ficticios. Se confirmó un enlace restringido de hasta 50 direcciones únicas en minúsculas, respuestas genéricas, código de 15 minutos, cinco fallos por código, diez intentos de solicitud por intervalo de IP, cookies de destinatario, contraseña independiente opcional y reenvío. No se enviaron correos en producción.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-link-expiry",
    "hc-link-activity"
  ],
  "keywords": [
    "enlace para compartir privado",
    "destinatarios concretos",
    "compartir por correo",
    "código de un solo uso",
    "verificación de correo",
    "enlace reenviado",
    "restricción de destinatarios"
  ],
  "sourceRevision": 1,
  "sourceHash": "4781740d7ee364206259c2825880c64f3cf8d6633dea9a6b155ddf10b185bb58"
}
---
Usa **Compartir → Por correo** y mantén activada **Solo estas personas pueden abrirlo.**. dosya crea un enlace restringido para los correos listados. Cada persona introduce un correo invitado y verifica un código de seis dígitos antes de recibir el archivo.

Enviar una URL pública por correo no la restringe. La casilla cambia el acceso de público a destinatarios concretos.

## Antes de empezar

- Completa la subida del archivo y confirma que tienes permiso para crear enlaces.
- Reúne correos exactos: admite hasta 50 direcciones distintas.
- Prueba con correos ficticios o desechables. No publiques la URL final ni la lista.
- Decide si añadir contraseña independiente. Un enlace restringido y con contraseña exige ambos controles.

## Pasos: envía un enlace privado

1. Abre **Compartir** del archivo.
2. Elige **Por correo**.
3. Escribe el correo y pulsa **Intro**, coma o espacio. Puedes pegar varios separados por coma, punto y coma, espacios o saltos de línea.
4. Revisa cada dirección. Se ignoran duplicados tras pasar a minúsculas.
5. Mantén **Solo estas personas pueden abrirlo.**. Explica que se usa código de un solo uso y reenviar la URL no da acceso a otras personas.
6. Elige **Caduca en** y Opciones avanzadas necesarias. Añade un mensaje opcional para dar contexto.
7. Pulsa **Enviar**. Lee el resultado, sobre todo si fallaron algunas entregas.

<figure class="help-screenshot">
  <a href="/screenshots/share-named-recipients-2026-10-12.webp"><img src="/screenshots/share-named-recipients-2026-10-12.webp" alt="Diálogo Share en By email con dos correos ficticios y Only these people can open it seleccionado." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Los correos introducidos definen quién puede verificar. Mantén la restricción si reenviar no debe dar acceso. <a href="/screenshots/share-named-recipients-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Al quitar la restricción, dosya sigue enviando a la lista, pero crea un enlace público. Quien reciba la URL o la obtenga reenviada puede abrir según los demás ajustes.

## Verificación de destinatario

1. Abre la URL del correo. Indica **This file was shared privately** sin revelar el archivo.
2. Introduce el mismo correo invitado y pulsa **Send code**.
3. La respuesta siempre es neutra: evita probar qué direcciones están invitadas.
4. Busca los seis dígitos en ese buzón, vuelve a la misma página e introdúcelos en 15 minutos.
5. Pulsa **Verify**. Verificar da acceso de destinatario a ese navegador y recarga el enlace.
6. Si hay contraseña, aparece después de verificar el correo.

<figure class="help-screenshot">
  <a href="/screenshots/share-recipient-code-2026-10-12.webp"><img src="/screenshots/share-recipient-code-2026-10-12.webp" alt="Página privada de dosya en Check your email con seis dígitos y botón Verify." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La confirmación usa expresamente «If» al hablar de si la dirección estaba invitada. Introduce el código en el mismo navegador antes de su caducidad a los 15 minutos. <a href="/screenshots/share-recipient-code-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Límites y enlaces reenviados

La URL reenviada abre el mismo control privado. Un correo no listado puede pedir código, sin saber si está en la lista y sin recibir uno utilizable. Poseer solo la URL no basta.

Un invitado puede compartir material tras acceder legítimamente: descargar si se permite o capturar pantalla. La restricción controla el acceso al enlace de dosya, no es gestión de derechos digitales.

## Resultado esperado

Un correo invitado verifica y abre. Uno no listado o quien solo recibió la URL reenviada no supera el control. **Compartido** lo identifica como restringido y las estadísticas muestran invitados y verificados sin atribuir eventos individuales a personas.

## Solución de problemas

**No recibió código.** Confirma el correo exacto, revisa spam y filtros y espera un poco antes de reintentar. La respuesta neutra es igual para todos: revisa la lista del remitente sin tomar el mensaje como prueba de entrega.

**El código caducó.** Pide otro. Cada código vale 15 minutos y sustituye al pendiente anterior de ese destinatario.

**Se rechaza repetidamente.** Revisa los seis dígitos y usa el mensaje más reciente. Cinco fallos lo agotan; pide otro. Los puntos de conexión de solicitud y verificación también limitan la frecuencia por IP.

**Otro abrió el enlace reenviado.** Comprueba si se quitó **Solo estas personas pueden abrirlo.** al enviar o el navegador ya tenía acceso de un invitado. Usa una ventana privada nueva para probar la primera visita.

**Supera correo y después pide contraseña.** El remitente activó ambos controles: también necesita la contraseña enviada aparte.

## Preguntas frecuentes

### ¿Qué pasa si se reenvía un enlace privado?

La otra persona aún debe verificar un buzón invitado. La URL sola no da acceso.

### ¿Por qué no recibe el código de verificación?

El correo puede no coincidir, filtrarse el mensaje o fallar su entrega. Confirma la lista en los detalles del remitente y pide otro código tras revisar el buzón.

### ¿Enviar por correo siempre crea un enlace privado?

No. Mantén **Solo estas personas pueden abrirlo.**. Quitarla envía un enlace público a esos correos.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Añade contraseña a un enlace](/sharing/password-link)
- [Fija y comprueba la caducidad real](/sharing/link-expiry)
- [Lee accesos y descargas del enlace](/sharing/link-activity)
