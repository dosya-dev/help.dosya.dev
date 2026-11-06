---
{
  "articleId": "hc-share-require-named-recipients",
  "locale": "es",
  "revision": 1,
  "title": "Exige destinatarios concretos para archivos confidenciales",
  "summary": "Comparte archivos en privado con correos concretos, exige código de un solo uso y confirma que reenviar solo la URL no concede acceso.",
  "category": "sharing",
  "articleSlug": "share-require-named-recipients",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 2026-10-14 con apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx y apps/api/src/lib/share/recipients.ts. No se envió ningún enlace privado en producción.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "compartir en privado con destinatarios concretos",
    "enlace restringido de archivo",
    "verificación de correo de destinatario",
    "compartir archivos seguros"
  ],
  "sourceRevision": 5,
  "sourceHash": "3c0c2efb3325844dee5f1ba77223ae970b4dde527a5de29ed17ba6bcff2726bb"
}
---
Un enlace restringido de dosya exige la URL y demostrar el control de un buzón invitado. Úsalo si reenviar la dirección no debe dar acceso a otra persona. No exige cuenta, pero sí completar el código enviado por correo antes de servir bytes del archivo.

<figure class="help-screenshot"><a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp"><img src="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp" alt="Configuración privada: introducir correos, activar Solo estas personas y superar el control de código por correo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vincula una URL a su lista de correos invitados y exige que cada persona que lo abra demuestre el control del buzón. <a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas de destinatarios

El remitente con sesión necesita **Crear enlaces para compartir** dentro del ámbito del espacio de trabajo del destino. Admite hasta 50 correos únicos: recorta espacios, pasa a minúsculas, quita duplicados y rechaza direcciones mal formadas. Usuarios externos no pueden enviar a buzones gestionados por dosya en `dosya.dev`: devuelve **You can't send to dosya.dev email addresses**. El personal con cuenta propia verificada en ese dominio está exento para envío interno.

La restricción está en la vía por correo: la web usa **Por correo** y **Solo estas personas pueden abrirlo.**; el móvil usa **Enviar por correo** y **Solo estas personas pueden abrirlo.**. La pestaña de enlace simple crea uno público sin lista invitada.

## Pasos

1. Desde **Archivos**, abre **Compartir** de un archivo o carpeta. En la web, varios archivos también pueden crear un conjunto restringido.
2. Elige **Por correo** en la web o **Enviar por correo** en el móvil.
3. Añade todos los correos en **Destinatarios** o **Para**. La web admite pegar correos separados por comas e Intro; móvil, comas, punto y coma o espacios.
4. Activa **Solo estas personas pueden abrirlo.** La explicación debe decir que verifican con código de un solo uso y reenviar no da acceso.
5. Elige caducidad, contraseña y política de descarga necesarias. Con contraseña deben superar ambos controles: correo y contraseña.
6. Pulsa **Enviar** en la web o **Enviar a N personas** en el móvil.
7. Pide a un destinatario de prueba listado que abra el correo e introduzca la misma dirección y el código actual de seis dígitos.
8. En una ventana privada aparte, prueba una dirección no listada. La respuesta genérica nunca revela si está invitada ni debe mostrar el archivo.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Lista de enlaces compartidos con icono de personas y número de destinatarios invitados del enlace restringido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>En Compartido, icono de personas y número distinguen un enlace con destinatarios de una URL de acceso por posesión. <a href="/screenshots/share-links-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Entiende el resultado

Todos reciben la misma dirección, pero verifican por separado. **A private link needs at least one recipient email** impide crear una URL bloqueada sin ningún destinatario autorizado. Más de 50 da **A share link can have at most 50 recipients**. La web indica entrega parcial: **Se envió a X de N. No se pudo contactar con: ...**. Los destinatarios que recibieron el correo conservan el acceso; los de envíos fallidos siguen en la lista invitada.

Un invitado con cuenta de dosya verificada también ve el registro en **Compartido → Conmigo**. Esa lista exige verificar el correo de la cuenta y no sustituye el control de código de la página.

## Resultado esperado

Los destinatarios listados superan el código por correo y abren el elemento protegido. Quien solo recibe la URL reenviada no supera el control con un correo ajeno a la lista.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Añade una contraseña](/sharing/password-link)
