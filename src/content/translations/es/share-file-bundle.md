---
{
  "articleId": "hc-share-file-bundle",
  "locale": "es",
  "revision": 1,
  "title": "Comparte varios archivos con un enlace",
  "summary": "Elige hasta 100 archivos de un espacio de trabajo, crea una URL de conjunto en la web y comprueba que la página de destinatario muestre exactamente el conjunto previsto.",
  "category": "sharing",
  "articleSlug": "share-file-bundle",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código verificado localmente el 14/10/2026 con apps/web/src/pages/files.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/lock-gate.ts y apps/api/src/lib/share/access.bundle-lock.unit.test.ts. Estado de producción: no se creó ningún conjunto de archivos.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "compartir conjunto de archivos",
    "varios archivos un enlace",
    "conjunto de archivos de la nube",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "a17eef17d46eeb6b4b254b3293ec3c5b123282e8512534e5df7f0e1678cbc57a"
}
---
Un conjunto de archivos agrupa una selección bajo una URL y una política de acceso. Créalo en Archivos de la web si los enlaces separados resultan difíciles de gestionar. La pantalla móvil solo crea enlaces de un archivo o carpeta; los conjuntos de varios archivos se crean en la web.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" alt="Proceso web de conjunto de archivos: selección múltiple, diálogo Share y página de destinatario con los archivos elegidos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa toda la selección antes de generar la dirección única que expondrá juntos esos archivos. <a class="workflow-map-full" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas del conjunto de archivos

Un conjunto contiene de 1 a 100 archivos únicos y actuales del mismo espacio de trabajo. No mezcla archivos y carpetas ni incluye archivos fuera de la rama asignada al miembro. La barra de Archivos impide selecciones mixtas. La API rechaza espacios distintos con **All files must be in the same workspace** y archivos ausentes, duplicados, eliminados u ocultos con **Some files were not found**.

El remitente necesita **Crear enlaces para compartir**. Las políticas del espacio de trabajo pueden desactivar crear enlaces, exigir ocho caracteres de contraseña o acortar la caducidad. Un creador Free tiene hasta cinco enlaces activos y siete días de duración aunque elija más.

## Pasos

1. En la web, abre **Archivos** en el espacio de trabajo de todos los elementos.
2. Elige solo los archivos para entregar. Desmarca carpetas: usan su propio enlace.
3. Usa **Compartir** de la barra de acciones en lote. El diálogo debe indicar **N archivos · un enlace para todos**.
4. Elige **Mediante enlace** para entregar tú la URL o **Por correo** para hasta 50 destinatarios.
5. Fija **Caduca en** y contraseña opcional. Para acceso de personas concretas, marca **Solo estas personas pueden abrirlo.** en la pestaña de correo.
6. Revisa la cantidad antes de pulsar **Generar enlace** o **Enviar**.
7. Para enlace, copia la dirección de **Enlace para compartir creado**. Para correo, espera **Se ha compartido con N destinatarios.** o el aviso parcial.
8. Abre la URL del conjunto sin sesión y compara cada nombre con la selección del paso 2.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Actividad de enlace de varios archivos con aperturas y descargas totales y eventos de acceso al conjunto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El conjunto se registra como un elemento compartido: su actividad de enlace cubre toda la entrega combinada. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cambios posteriores

La pertenencia al conjunto se guarda al crear la URL; elegir archivos después no los añade. El registro conserva el primer archivo en el campo antiguo `file_id`. Si ese archivo queda totalmente bloqueado, el control rechaza todo el conjunto con **This content has been locked by its owner**. Un archivo posterior del conjunto totalmente bloqueado se omite de la lista; pedirlo directamente devuelve **File not found or has been deleted**. No cambia la dirección. Correos y notificaciones siguen describiendo la entrega original por el total de archivos.

Sin archivos, dosya devuelve **file_ids array is required**. Elegir 101 o más da **Maximum 100 files per share link**. Esos rechazos no crean el conjunto. Si todo el correo falla después de crearlo, la API indica **Could not send email**. El enlace puede existir ya: revisa **Compartido** antes de reintentar.

## Resultado esperado

Una URL activa abre el conjunto de archivos revisado con la caducidad, contraseña y política de destinatarios elegidas. Compartido registra un enlace de conjunto, no uno por archivo.

## Guías relacionadas

- [Crea un enlace](/sharing/create-link)
- [Lee la actividad del enlace](/sharing/link-activity)
