---
{
  "articleId": "hc-mobile-backup-device-storage-low",
  "locale": "es",
  "revision": 1,
  "title": "Libera almacenamiento del dispositivo si se pausa la copia de seguridad móvil",
  "summary": "Resuelve la copia de seguridad móvil pausada por poco almacenamiento local. Elimina originales confirmados en la nube con seguridad y reintenta la cola de subida pendiente.",
  "category": "files",
  "articleSlug": "mobile-backup-device-storage-low",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado el 14/10/2026 con las fuentes locales actuales de preparación, pausa, Liberar espacio y reintentos de la copia de seguridad móvil. Distingue el almacenamiento del dispositivo de la cuota en la nube del espacio de trabajo. Texto y elementos visuales revisados con las instrucciones existentes de esta guía y el tema de la captura. Migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "copia de seguridad móvil poco almacenamiento local",
    "liberar almacenamiento del móvil para copia de seguridad",
    "copia de seguridad almacenamiento en la nube",
    "copia de seguridad de fotos pausada",
    "copia de seguridad móvil dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "5a93d994ec81c5ebf6b06ea061e738e5ec7e3e71a0c0e38f1697626cd36b9626"
}
---
dosya puede pausar la copia de seguridad móvil con **No hay suficiente espacio libre en este dispositivo para preparar las siguientes fotos.** Se refiere al almacenamiento del teléfono, no al asignado a tu espacio de trabajo. En iPhone, las subidas con pantalla bloqueada usan una zona de preparación temporal antes de entregar los archivos al sistema operativo. dosya borra cada copia temporal tras confirmarse la subida, pero la siguiente tanda necesita suficiente espacio local para empezar.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp" alt="Liberación de almacenamiento al pausarse la copia de seguridad móvil: espera a que dosya compruebe el espacio de trabajo actual. La aplicación verifica cada candidato con el servidor, sin fiarse solo del historial local. Elimina los originales y aprueba la confirmación del sistema operativo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de la interfaz: identifica la pausa por almacenamiento local, abre Liberar espacio, revisa los originales confirmados y reintenta la copia de seguridad. <a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

1. Abre dosya y selecciona **Copia de seguridad**.
2. Lee el aviso bajo **elementos requieren atención**. La falta de espacio local menciona **este dispositivo**. Si falta cuota del espacio de trabajo, el mensaje menciona su límite de almacenamiento.
3. Consulta la barra de almacenamiento de la página de copia de seguridad. Si queda almacenamiento en la nube, libera espacio en el teléfono antes de cambiar el plan del espacio de trabajo.
4. Deja los elementos pendientes como están. Siguen siendo aptos para otra ejecución. No necesitas seleccionar de nuevo las fotos.

## Pasos: libera almacenamiento del dispositivo con seguridad

1. Abre **Ajustes** en el móvil y elige **Copia de seguridad**.
2. En **Almacenamiento de este dispositivo**, toca **Liberar espacio**.
3. Espera a que dosya compruebe el espacio de trabajo actual. La aplicación verifica cada candidato con el servidor, sin fiarse solo del historial local de copias de seguridad.
4. Revisa **Listos para eliminar**, el número estimado de fotos y vídeos y el espacio recuperable.
5. Consulta **Conservados en este dispositivo**. Esos elementos no se han podido confirmar en el espacio de trabajo y no se borrarán.
6. Toca **Eliminar N originales** y aprueba la confirmación del sistema operativo.

Los originales eliminados siguen en el almacenamiento en la nube de dosya. La aplicación móvil actual no permite devolverlos a la fototeca con un toque. Descarga los que necesites localmente antes de eliminarlos.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página de disponibilidad móvil de dosya: copia de seguridad automática de fotos a resolución completa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La copia de seguridad móvil guarda originales a resolución completa en tu espacio de trabajo. Liberar espacio solo ofrece los que ese espacio de trabajo confirma ahora. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

También puedes liberar espacio desde los ajustes de almacenamiento del teléfono. Evita borrar los datos de dosya o desinstalarlo con subidas pendientes: podrías perder el estado local de las transferencias.

## Reintenta la copia de seguridad

Vuelve a **Copia de seguridad** y toca el botón de copia de seguridad. El reintento manual quita la pausa automática guardada y vuelve a analizar la cola pendiente. Mantén dosya abierto hasta ver progreso de análisis o subida. En iPhone, déjalo en el selector de aplicaciones si está activado **Subir con la pantalla bloqueada**.

La recuperación está completa cuando desaparece el aviso de poco almacenamiento, bajan los pendientes y la última actividad muestra subidas. Si el aviso vuelve de inmediato, libera más espacio local y reintenta con el teléfono conectado al cargador.

## Solución de problemas

**El mensaje se refiere al almacenamiento del espacio de trabajo.**

Limpiar el dispositivo no resuelve un espacio de trabajo lleno. Cambia al espacio de trabajo previsto y revisa su barra de almacenamiento. En Papelera, elimina definitivamente solo lo que ya no necesites. La eliminación definitiva no se puede deshacer. También puedes aumentar la asignación de almacenamiento del espacio de trabajo. Vuelve a Copia de seguridad y toca el botón para reintentar.

## Resultado esperado

Desaparece el aviso de almacenamiento local, bajan los pendientes y la última actividad de copia de seguridad registra subidas en el espacio de trabajo previsto.

## Límites y detalles importantes

Liberar espacio solo ofrece contenido que el espacio de trabajo seleccionado confirma ahora. No devuelve los originales al teléfono ni resuelve un espacio de trabajo lleno.

## Guías relacionadas

- [Reintenta errores de copia de seguridad](/files/mobile-backup-retry-failed)
- [Ajusta la copia móvil](/files/mobile-backup-settings)
