---
{
  "articleId": "hc-share-revoke-after-delivery",
  "locale": "es",
  "revision": 1,
  "title": "Revoca un enlace para compartir tras la entrega",
  "summary": "Revisa el historial de acceso de un enlace entregado, revócalo desde Compartido y entiende el cierre permanente al destinatario y el registro conservado.",
  "category": "sharing",
  "articleSlug": "share-revoke-after-delivery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 2026-10-14 con apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/mobile/app/shares/[id].tsx y apps/api/src/pages/api/shares/[id]/revoke.ts. No se revocó ninguna URL en producción. Revisión concreta el 2026-10-23 con apps/api/src/pages/api/shares/[id]/revoke.ts y apps/web/src/pages/share-analytics.tsx: la revocación se confirma en el repositorio antes de responder; un fallo de solicitud en el cliente no prueba que no se escribiera. Se distinguió rechazo explícito de respuesta incierta y se exigió verificar de nuevo URL exacta y estado. Se conserva fecha de revisión completa original; no se revocó ninguna URL real.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "revocar enlace para compartir",
    "detener uso compartido de archivos",
    "desactivar enlace entregado",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4aeec7ecc6e714ddce83cdb60713c92af152190612be784bab1d7afaabcce7c3"
}
---
Revoca el enlace al acabar la entrega, si llegó a otras personas o debe cerrarse antes de su caducidad. Es un cambio definitivo: no se recupera la misma URL, aunque los miembros autorizados del espacio de trabajo conservan acceso al historial.

<figure class="help-screenshot"><a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp" alt="Secuencia de cierre: revisar acceso, confirmar Revocar y comprobar que la URL anterior devuelve Gone." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Revisa primero la actividad y usa el control irreversible solo en el enlace cuya entrega deba finalizar. <a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas de permisos y ámbito

El creador puede revocar su enlace con **Ver enlaces compartidos propios**. Un rol con **Ver todos los enlaces compartidos** puede cerrar el de un compañero. La pertenencia al espacio de trabajo no basta. Un miembro limitado a una rama de carpetas no gestiona destinos externos a ella. Un destino oculto puede aparecer como **Share link not found** para no revelar su existencia.

Se puede revocar desde la lista web **Compartido**, las estadísticas web del enlace y los detalles del enlace en el móvil. Los diálogos web usan **Revocar** o **Revocar enlace**; móvil pregunta **¿Revocar este enlace?**.

## Pasos

1. Abre **Compartido** y usa **Míos**, filtros de estado y nombre de archivo para localizar la URL entregada.
2. Selecciona la fila para decidir con estadísticas si terminó la entrega. Revisa **Registro de accesos**, **Aperturas** y **Descargas**; el registro va de más reciente a más antiguo.
3. Confirma nombre y estado del enlace. No revoques otra entrega activa con nombre parecido.
4. En la lista web, pulsa **Revocar enlace para compartir** de la fila; en estadísticas, **Revocar enlace**. En los detalles del móvil, toca **Revocar**.
5. Lee el aviso: todos pierden acceso al instante y no se puede deshacer.
6. Confirma **Revocar** y espera **Enlace revocado — El enlace para compartir ya no funciona.** en web o **Revocado** en móvil.
7. Abre la URL antigua sin sesión. El punto de conexión devuelve `410 Gone`; otro enlace creado después tendrá distinta dirección.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Vista Compartido de dosya con estados activo y revocado y control por fila para revocar un enlace entregado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Comprueba estado y nombre del destino antes de usar la acción destructiva de la fila. <a href="/screenshots/share-links-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Después de revocar

El destinatario pierde vistas previas y descargas al instante, aunque quedara tiempo o descargas disponibles. Las estadísticas siguen visibles, el gráfico puede marcar fecha de revocación y se conserva el registro de accesos. Así se mantiene la prueba: revoca en vez de borrar evidencias tras entregar.

**Already revoked** con estado 409 significa que otra sesión ya lo hizo. **You don't have permission to revoke this share link** indica que el rol carece de permiso para enlaces propios o todos. **Associated resource not found** indica que se eliminó el destino necesario para autorizar. Un rechazo explícito no cambia el enlace con esa solicitud. Si se pierde la respuesta o es incierta, puede haberse revocado: abre la URL exacta en ventana nueva sin sesión y actualiza su estado en Compartido antes de reintentar.

## Resultado esperado

El registro de Compartido muestra **Revocado**, la URL anterior devuelve `410 Gone` y los miembros que aún tienen permiso para ver estadísticas pueden leer aperturas y descargas previas.

## Guías relacionadas

- [Crea un enlace para compartir](/sharing/create-link)
- [Añade una contraseña](/sharing/password-link)
