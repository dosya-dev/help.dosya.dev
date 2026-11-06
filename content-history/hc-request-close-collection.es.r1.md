---
{
  "articleId": "hc-request-close-collection",
  "locale": "es",
  "revision": 1,
  "title": "Cierra una solicitud de archivos tras recibir los archivos",
  "summary": "Revisa los envíos recibidos y pendientes, revoca el enlace de solicitud de archivos y confirma que se detengan las subidas nuevas conservando las anteriores.",
  "category": "sharing",
  "articleSlug": "request-close-collection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron lista web Solicitudes de archivos, detalles, Revocar, notificaciones y API pública de subida con código local y pruebas el 2026-10-14. Revocar devuelve la solicitud pública como no disponible y conserva archivos recibidos. La captura usa datos aislados.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-review-uploads"
  ],
  "keywords": [
    "cerrar solicitud de archivos",
    "detener subidas de archivos de clientes",
    "revocar enlace de solicitud de subida",
    "plazo de recogida de archivos",
    "conservar archivos recibidos"
  ],
  "sourceRevision": 2,
  "sourceHash": "93635d9a5a1a44ce60c3261be47b73368ddaf8bd5e23cc12847a1cc4bb79c46b"
}
---
Cierra una solicitud cuando recibas lo previsto o su URL ya no deba aceptar archivos. En la web actual se usa **Revocar**. Revocar detiene subidas nuevas al instante y conserva los archivos ya recibidos.

## Antes de empezar

1. Abre **Compartido** y después **Solicitudes de archivos**.
2. Confirma el espacio de trabajo activo y la solicitud exacta. Títulos parecidos pueden apuntar a carpetas o destinatarios distintos.
3. Revisa estado, número de archivos y caducidad en los detalles.
4. Amplía **Destinatarios** si se envió por correo. Compara **Personas con subidas** y **Pendientes** y contacta con quienes aún deban enviar.
5. Revisa nombres, tamaños, remitentes y horas de recepción. Descarga o previsualiza una muestra inocua si necesitas verificar contenido.
6. Confirma los archivos en la carpeta de destino. Revocar no los mueve a otra carpeta.

Si debe seguir abierta con otro plazo, contraseña, mensaje o límite de subida, usa **Editar**. Usa **Revocar** solo para cerrar el canal público.

## Pasos: cierra la solicitud

1. En los detalles de la solicitud de archivos activa, elige **Revocar**.
2. Espera a que recargue y muestre **Revocado**.
3. Confirma que ya no ofrece **Editar** ni **Revocar**. Los miembros autorizados del espacio de trabajo siguen viendo archivos.
4. Si hay destinatarios concretos, dosya les avisa del cierre. Contacta directamente con los destinatarios clave si necesitas confirmar la entrega.
5. Abre la URL antigua en privado. Debe indicar revocación y no ofrecer controles de subida.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp"><img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Detalles de solicitud de archivos de dosya en Revoked con los archivos recibidos aún listados." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La vista del propietario cambia a <strong>Revocado</strong>. Los archivos recibidos siguen disponibles; la URL pública antigua deja de aceptar subidas nuevas. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La solicitud muestra **Revocado**. Su URL pública indica que está revocada y rechaza subidas. Los archivos recibidos antes siguen en los detalles y en la carpeta de destino.

## Límites y detalles importantes

- La URL rechaza subidas simples y reanudables.
- Desbloquearla con la contraseña o usar una invitación personalizada no la reabre.
- Los archivos recibidos siguen como archivos normales sujetos a permisos, bloqueos, conservación y papelera del espacio de trabajo.
- No se puede deshacer la revocación desde la web actual. Crea otra solicitud y envía la nueva URL para reanudar la recogida.
- Una solicitud caducada ya está cerrada porque venció su plazo. Los detalles actuales no ofrecen **Revocar** tras la caducidad.

## Solución de problemas

**Falta Revocar.** Revisa el estado. Revocadas y caducadas ya están cerradas. Si está activa, confirma que la creaste o tienes permiso para gestionar solicitudes de archivos en el espacio de trabajo.

**El destinatario conserva la página abierta.** Pídele que actualice y pruebe una subida inocua. Una página abierta antes de revocar no completa subidas nuevas si el servidor rechaza la solicitud.

**Llegó un archivo cerca del momento de la revocación.** Revisa la hora de recepción, el nombre y el tamaño en los detalles. Una subida completada antes puede permanecer; una transferencia incompleta no se reanuda después.

**Cerraste otra solicitud por error.** No se revierte. Conserva los archivos recibidos, crea otra con el destino y los ajustes correctos y envía la URL nueva solo a los destinatarios previstos.

**Faltan archivos recibidos.** Confirma espacio de trabajo y solicitud, quita filtros y revisa destino. Contacta con soporte en privado e indica el ID y las horas, sin secretos si no coinciden recuento y carpeta.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Cambia o cierra una solicitud](/sharing/manage-file-request)
- [Revisa archivos enviados a solicitud](/sharing/request-review-uploads)
