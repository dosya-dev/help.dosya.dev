---
{
  "articleId": "hc-revoke-link",
  "locale": "es",
  "revision": 1,
  "title": "Revoca un enlace para compartir",
  "summary": "Busca un enlace en Compartido, revócalo y comprueba que los destinatarios ya no puedan usar la URL antigua.",
  "category": "sharing",
  "articleSlug": "revoke-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revocación verificada en la web real contra una API local aislada el 10/10/2026: se completó la confirmación y Compartido mostró Revocado. Las capturas muestran confirmación y estado resultante. Reglas de acceso y permiso comprobadas con el comportamiento actual; sin probar el proceso en producción.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-password-link"
  ],
  "keywords": [
    "revocar",
    "compartir",
    "enlace",
    "dejar de compartir",
    "quitar acceso",
    "compartido"
  ],
  "sourceRevision": 1,
  "sourceHash": "0d793c3ddda2615806f5ca62d4c5ca749d74ae6ebe7e327cc866a513493059a5"
}
---
Abre **Compartido**, busca el enlace en **Míos** y pulsa **Revocar enlace para compartir**. Confirma con **Revocar**. El enlace queda revocado y la URL ya no da nuevos accesos a destinatarios.

## Antes de empezar

- Inicia sesión en [la aplicación de dosya](https://app.dosya.dev) y elige el espacio de trabajo del enlace.
- Necesitas permiso para gestionarlo. Un rol que ve solo lo propio puede revocar enlaces que creó; uno que ve todo puede gestionar los demás del espacio, sujeto a su acceso a carpetas.
- Identifica el enlace exacto. Un archivo o carpeta puede tener varios: revocar uno no revoca los demás.
- No se puede deshacer. Para compartir de nuevo después, crea otro enlace y envía su URL a los destinatarios.

## Pasos

1. Abre **Compartido** en la navegación principal o ve a [Compartido](https://app.dosya.dev/shared). Es la página de gestión de enlaces. El filtro **Compartido** de Archivos es otra vista de tus archivos.
2. Elige **Míos**. **Conmigo** lista lo recibido de otros y no ofrece la acción Revocar del remitente.
3. Filtra con **Activo** o **A punto de caducar**, o busca con **Filtrar por nombre o persona…**. Elige **Todos** si dudas del estado.
4. Revisa nombre de archivo o carpeta, estado y caducidad. Si hay varios enlaces para el mismo elemento, identifica el de la URL enviada. **Copiar enlace para compartir** de una fila activa permite compararla antes de revocar.
5. Pasa el puntero por la fila o enfoca sus acciones con el teclado. A la derecha, pulsa el botón con una X con etiqueta accesible **Revocar enlace para compartir**. Pulsar el nombre abre los detalles.
6. En **Revocar enlace para compartir**, confirma el nombre. Elige **Revocar** para confirmar o **Cancelar** para dejar el enlace activo.
7. Espera **Enlace revocado**. Usa **Revocado** para buscar la fila y confirmar su estado.
8. Abre la URL antigua en una ventana privada nueva y confirma que no esté disponible. Para dejar de compartir por completo, revisa y revoca también sus demás enlaces activos.

<figure class="help-screenshot">
  <a href="/screenshots/revoke-confirm-2026-10-10.webp">
    <img src="/screenshots/revoke-confirm-2026-10-10.webp" alt="Confirmación Revoke share link de project-notes.txt; la marca 1 señala Revoke junto a Cancel." width="439" height="222" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Revisa el nombre y elige Revocar para desactivar este enlace. <a href="/screenshots/revoke-confirm-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/revoked-links-2026-10-10.webp">
    <img src="/screenshots/revoked-links-2026-10-10.webp" alt="Página Shared tras revocar; la marca 1 señala el filtro Revoked y la 2, el estado Revoked de project-notes.txt." width="1160" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Elige el filtro Revocado. <strong>2.</strong> Confirma que el estado sea Revocado. <a href="/screenshots/revoked-links-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El enlace elegido queda en **Revocado** y su URL antigua ya no da acceso nuevo. El archivo o carpeta original sigue en tu espacio de trabajo. Puedes crear otro enlace si tu rol y la política del espacio de trabajo lo permiten.

Revocar afecta al acceso por ese enlace concreto. No quita pertenencia al espacio de trabajo ni recupera copias que el destinatario descargara, guardara o capturara.

## Limitaciones

- No hay acción de deshacer ni reactivar. Cambiar ajustes o reenviar la URL antigua no restaura el enlace.
- Revocar aparece en filas activas o próximas a caducar. Las caducadas y revocadas ya están inaccesibles y no lo ofrecen aquí.
- No puedes revocar el enlace de otra persona en **Conmigo**. Contacta con el propietario para cambiar ese acceso.
- Revocar no garantiza que se interrumpan las descargas activas ni que se eliminen las páginas o copias que ya estén en el dispositivo del destinatario. Verifica con una solicitud nueva.

## Solución de problemas

**No encuentro el enlace.** Revisa el espacio de trabajo, elige **Míos**, vacía la búsqueda y usa **Todos**. Tu rol puede mostrar solo lo propio. Si solo lo recibiste, contacta con el remitente.

**Falta Revocar.** Pasa el puntero por la fila o enfoca sus controles; las acciones aparecen a la derecha. Revisa el estado: caducados y revocados no ofrecen Revocar aquí. Pregunta al propietario del espacio de trabajo si cambiaron tus permisos o acceso a carpetas.

**La aplicación indica No se pudo revocar.** Actualiza Compartido y comprueba el estado antes de reintentar. Otra persona autorizada pudo revocarlo ya o el recurso puede no estar disponible. Si sigue activo y falla, contacta con [soporte privado](https://app.dosya.dev/support) indicando espacio de trabajo, hora y error. Comparte URL confidenciales solo por soporte privado cuando haga falta.

## Preguntas frecuentes

### ¿Revocar un enlace borra el archivo original?

No. Solo cambia el acceso de ese enlace. El archivo o carpeta sigue en el espacio de trabajo.

### ¿Puedo reactivar la misma URL?

No. Crea [otro enlace para compartir](/sharing/create-link) con los ajustes previstos y envía la nueva URL.

### ¿Por qué alguien accede al archivo tras revocar un enlace?

Puede tener una copia descargada, otro enlace activo o acceso directo al espacio de trabajo. Prueba la URL antigua exacta en privado y revisa las demás vías de acceso de esa persona.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Comparte una carpeta con enlace](/sharing/folder-link)
- [Añade contraseña a un enlace](/sharing/password-link)
- [Ve el tutorial de carpeta compartida, incluida su revocación](https://dosya.dev/tutorials/share-a-folder-with-a-link/)
