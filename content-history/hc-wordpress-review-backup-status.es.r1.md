---
{
  "articleId": "hc-wordpress-review-backup-status",
  "locale": "es",
  "revision": 1,
  "title": "Revisa el estado de las copias de seguridad de WordPress",
  "summary": "Consulta la última copia de seguridad de cada sitio conectado, sus bytes guardados, los avisos y el fin de protección. Distingue una subida de una verificación completada.",
  "category": "integrations",
  "articleSlug": "wordpress-review-backup-status",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión del código el 14/10/2026; no se inició ni cambió ninguna copia de seguridad en producción. Comprobado en apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/sites/[id]/backups.ts; apps/api/src/lib/wp/types.ts y apps/api/src/lib/plans.ts. Los diagramas son ilustraciones explicativas, no capturas de cuentas reales.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "revisar estado de copias de seguridad de WordPress",
    "Operaciones de copias de seguridad de WordPress",
    "Estado de copias de seguridad de WordPress",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "576a8656618e9be311ec194b3883f5de457837aaa12a7e71d35a06d4c40e1a06"
}
---
La integración de WordPress de dosya muestra a la cuenta que conectó un sitio el estado de todos sus sitios. Localiza copias antiguas, fallidas, sin verificar o protegidas antes de abrir wp-admin para recuperarlas.

<figure class="help-screenshot"><a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp" alt="Revisión de estado en las columnas Sitio, Última copia de seguridad, Guardado y Estado de la integración de WordPress de dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lee toda la fila del sitio: antigüedad, bytes y protección responden a preguntas distintas. Compruébalos juntos. <a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en dosya con la cuenta que autorizó la conexión de WordPress y abre **Integraciones → WordPress**.
2. En **Tus sitios de WordPress**, identifica la fila por el nombre y el host de **Sitio**. Se cargan hasta 20 sitios. Si hay más, indica **Se muestran 20 de _total_ sitios.**
3. Lee **Última copia de seguridad**. **Aún ninguna** indica que no se devolvió ninguna copia; **Subiendo…**, que la tarea más reciente sigue en curso; **Con error** incluye cuándo ocurrió. Una fila correcta muestra tiempo relativo y `completa, <size>` o `incremental, <size> nuevos`.
4. Compara **Guardado**. dosya muestra los bytes totales de la primera copia subida o verificada del historial devuelto. **Ninguno** indica que no se encontró ninguna; **Desconocido**, que falló la consulta de su historial.
5. Lee **Estado** aparte del tamaño. Puede indicar **Aún no hay copias de seguridad**, **No se pudo realizar la última copia de seguridad.**, **Copia detectada, comprueba el sitio**, **Protegida hasta el _día y hora_**, **Conectado** o **Desconocido**.
6. Comprueba la línea del plan sobre la tabla: **_cantidad_ de _límite_ en tu plan · _días_ días de conservación · _horas_ h de protección**. Los tamaños usan formato binario de bytes; el fin de protección se muestra con la fecha y hora locales exactas.
7. Si hay que investigar una fila, abre **dosya Backup → Backups** en el wp-admin de ese sitio. La vista web no inicia, restaura, descarga ni borra copias de seguridad.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vista general de la integración de WordPress de dosya para localizar la tabla de sitios conectados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La integración lleva a la tabla de sitios de la cuenta. Las operaciones con copias de seguridad se hacen en la administración de WordPress de cada sitio. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Puedes identificar el estado de la última copia de seguridad del sitio, los bytes de una copia guardada y si alguna copia conservada sigue protegida. El estado verde **Conectado** por sí solo no confirma que la última subida se haya verificado.

## Interpreta estados inusuales

- **Desconocido** en **Última copia de seguridad**, **Guardado** o **Estado** indica que dosya pudo listar el sitio, pero no cargar sus copias. Actualiza una vez; si sigue igual, revisa wp-admin y el registro del complemento.
- **Copia detectada, comprueba el sitio** tiene prioridad sobre el estado de la copia de seguridad. Revisa el aviso de clonación antes de permitir que la instalación copiada realice subidas con la identidad original.
- **Protegida hasta el _día_** usa el último fin de bloqueo de las copias devueltas. Durante ese plazo, la clave restringida del sitio no puede cambiar ni borrar la copia remota protegida.
- **No se pudo realizar la última copia de seguridad.** no borra una copia completada antes. Abre el registro de WordPress para localizar el fallo y verifica la fila anterior antes de reintentar.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad de WordPress](/integrations/wordpress-backups)
