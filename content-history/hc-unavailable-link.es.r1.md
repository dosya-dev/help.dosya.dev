---
{
  "articleId": "hc-unavailable-link",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un enlace para compartir no disponible",
  "summary": "Relaciona el mensaje público con caducidad, revocación, borrado, bloqueos, destinatarios, contraseña, controles de descarga, región o cuotas de transferencia.",
  "category": "sharing",
  "articleSlug": "unavailable-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con src/components/share/ShareShell.astro, src/lib/share-viewers/util.ts, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/unlock.ts y apps/api/src/pages/api/files/[id]/lock.ts. Se verificaron mensajes públicos, orden de controles, accesos de 30 minutos, límites de contraseña incorrecta, restauración solo al quitar/cambiar bloqueo completo, falta de efecto del desbloqueo personal de una hora, acciones distintas para revocados/caducados, revocación final, mensajes de límite de descargas, rechazo de solo lectura, cuota Free de 10 GB por día UTC y límites de ZIP. Las capturas caducada y revocada siguen válidas.",
  "related": [
    "hc-create-link",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-activity"
  ],
  "keywords": [
    "enlace para compartir no disponible",
    "enlace para compartir caducado",
    "enlace para compartir revocado",
    "error de contraseña de archivos compartidos",
    "verificación de destinatario privado",
    "límite de descargas alcanzado",
    "enlace de solo lectura"
  ],
  "sourceRevision": 2,
  "sourceHash": "1f65bbcfbf2128c8d0a97dd87d9707c6e553b06548aafb39c03920493ac3264d"
}
---
Abre la URL exacta en privado y usa el título o error de descarga para elegir cómo recuperarla. La página puede abrir aunque descargar esté bloqueado a propósito. Distingue «no abre el enlace» de «no puedo descargar».

## Pasos

### Primeras comprobaciones del destinatario

1. Copia de nuevo toda la URL. El correo o chat puede partir direcciones largas en varias líneas.
2. Abre en privado para que cookies antiguas de contraseña o destinatario no oculten el control actual.
3. Anota título, mensaje y hora sin publicar la URL privada.
4. Confirma remitente y archivo por un canal de confianza.

### Relaciona el mensaje con su causa

| Qué ves | Significado | Acción |
| --- | --- | --- |
| **Link expired** | Pasó su caducidad | El propietario abre el destino en **Archivos** y usa **Compartir** para otro enlace |
| **Link revoked** | Se cerró el token definitivamente | Pide otra URL |
| **File deleted** | Ya no existe como archivo actual | El propietario restaura o vuelve a compartir |
| **Region restricted** | La política de países del espacio de trabajo rechaza esa ubicación | El propietario revisa la lista de países permitidos o bloqueados |
| **This file was shared privately** | Solo acepta correos invitados | Introduce el correo invitado exacto y verifica su código |
| **This file is password protected** | Requiere contraseña de enlace aparte | Introduce la del remitente |
| **This content has been locked by its owner** | Se bloqueó completamente el destino o una carpeta superior tras compartir | El propietario autorizado quita o cambia **Contraseña** configurada |
| **Link unavailable** | Token, destino oculto u otro estado protegido no permite más detalle | Pide al propietario que lo revise en **Compartido → Míos** |

Un enlace restringido y con contraseña pide verificar primero el correo y después la contraseña. Cada acceso correcto vale 30 minutos en ese navegador. Otro navegador o la caducidad repiten el control correspondiente.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-revoked-2026-10-12.webp"><img src="/screenshots/share-link-revoked-2026-10-12.webp" alt="Página pública de dosya con Link revoked y mensaje de que el propietario revocó la URL." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Link revoked</strong> es final para esa URL. El remitente debe crear y distribuir otro enlace para recuperar acceso. <a href="/screenshots/share-link-revoked-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

### Comprobaciones del propietario en Compartido

1. Abre **Compartido**, elige **Míos** y el filtro **Todos** para ver también los cerrados.
2. Busca el elemento y abre detalles. Compara URL con la usada por el destinatario.
3. Lee **Estado**, **Caduca**, **Acceso**, **Contraseña** y **Descargas**. Puede haber varios enlaces independientes al mismo archivo o carpeta.
4. Abre el destino en **Archivos**. Debe existir, ser visible al creador y no estar tras bloqueo completo.
5. En enlaces restringidos, revisa los invitados: debe usar un correo listado. Reenviar la URL no añade a nadie.
6. Usa **Copiar enlace** solo en filas activas. Un revocado ofrece **Crear un enlace nuevo**. Un caducado no tiene editor de caducidad ni botón de sustitución: busca el destino en **Archivos**, usa **Compartir** y prueba la URL nueva en privado antes de enviar.

Quitar o cambiar el bloqueo completo **Contraseña** configurado en el destino o una carpeta superior, o dejar de ocultarlo, puede revivir un enlace aún activo: se revisa el acceso en cada solicitud. Desbloquear como miembro da una hora para esa cuenta, sin cambiar el bloqueo ni restaurar acceso público anónimo. Revocar no se deshace. El detalle revocado ofrece **Crear un enlace nuevo**; uno caducado exige crear desde el destino en **Archivos**.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Página pública de dosya con Link expired y mensaje de que la URL ya no está disponible." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Una URL caducada rechaza solicitudes nuevas. El archivo del espacio de trabajo sigue guardado salvo borrado aparte del propietario. <a href="/screenshots/share-link-expired-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## La página abre, pero falla la descarga

**`This file is view-only. Downloads are not allowed.`** El remitente activó solo lectura. El contenido compatible puede abrirse en el navegador, pero se retiene el adjunto original. Pide un enlace con descargas si necesitas copia local.

**`This folder is view-only. Downloads are not allowed.`** Se puede explorar la carpeta, pero su archivo comprimido ZIP está desactivado por el control del remitente.

**`This link has reached the number of downloads its sender allowed.`** Se agotaron las descargas del enlace. El recuento es atómico. El propietario debe crear o cambiar el acceso, no pedir reintentos.

**`This link's owner has reached their free plan's daily share-transfer allowance.`** Los propietarios del plan Free comparten una cuota de transferencia de salida de 10 GB por día UTC entre todos sus enlaces públicos. Reinténtalo tras el reinicio o pide al propietario que mejore el plan para compartir sin medición.

**`Too many files to archive at once (max 10000)` o `Archive too large (max 5 GiB)`.** La carpeta abre, pero un ZIP no admite todo el árbol expandido. Pide al propietario carpetas más pequeñas para compartir o empaquetar.

Poder ver no garantiza descargar. Contraseña, destinatario y estado activo autorizan la página. Solo lectura, límite del enlace y cuota diaria deciden si se descargan bytes.

## Recupera contraseña y verificación de destinatario

- Una contraseña errónea devuelve **Incorrect password**. Hay cinco intentos por token/IP cada 15 minutos y bloqueo del enlace por fallos consecutivos. No adivines: pide la actual al remitente.
- La verificación del correo y la de la contraseña son independientes. Una no sustituye a la otra.
- El correo debe coincidir con un invitado. El código prueba control del buzón, sin exigir cuenta de dosya.
- El acceso de destinatario o contraseña caduca a los 30 minutos. Puede pedirlo otra vez durante una sesión larga sin estar revocado.

## Resultado esperado

El destinatario recupera el acceso previsto con una URL activa probada o recibe el motivo exacto que solo el propietario corrige. Este sabe si puede revivir la original o debe distribuir otra.

## Qué no deshace la recuperación

Caducar o revocar no borra el origen; cerrar un enlace no cierra otros al mismo destino. No recupera copias descargadas, exportadas o capturadas. Usa actividad y soporte privado para investigar accesos inesperados. Cambia o revoca credenciales cuanto antes si la URL llegó a personas ajenas a sus destinatarios previstos.

## Guías relacionadas

- [Crea un enlace seguro para compartir](/sharing/create-link)
- [Fija caducidad del enlace](/sharing/link-expiry)
- [Revoca una URL compartida](/sharing/revoke-link)
- [Comparte con destinatarios concretos](/sharing/named-recipients)
- [Desactiva descargas del enlace](/sharing/share-disable-downloads)
- [Revisa actividad del enlace](/sharing/link-activity)
- [Cambia la contraseña de un enlace](/sharing/share-change-password)
