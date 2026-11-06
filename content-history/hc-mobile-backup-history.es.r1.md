---
{
  "articleId": "hc-mobile-backup-history",
  "locale": "es",
  "revision": 1,
  "title": "Revisa el historial de copias de seguridad móviles",
  "summary": "Interpreta el historial local de copias de seguridad: copias nuevas, ya existentes, errores y ejecuciones sin novedades. Conoce la conservación y qué ocurre al cerrar sesión.",
  "category": "files",
  "articleSlug": "mobile-backup-history",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/src/backup/history.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx, apps/mobile/src/backup/orchestrator.ts y apps/mobile/app/(tabs)/backup.tsx. No se probó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "historial de copia de seguridad móvil",
    "Estado y widgets de la copia de seguridad móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "a2f06799bb6da3ddd18ad2f94a64fe420446422b3d53e8c4a31a8cc73116536e"
}
---
**Actividad** resume las copias de seguridad recientes y se guarda en este dispositivo. Úsala para encontrar una ejecución. Verifica los archivos importantes en **Archivos** en la nube. La fila no es un comprobante de los bytes copiados.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp" alt="Flujo oscuro de cuatro pasos: actividad de la copia de seguridad móvil, recuentos de la última ejecución, verificación y actualización." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Las tarjetas muestran cómo abrir la copia de seguridad móvil, revisar la última ejecución, comparar elementos transferidos, omitidos y con errores y volver a abrir la actividad. <a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué muestra cada fila del historial**

Cada fila empieza con la hora de ejecución formateada y el nombre del espacio de trabajo. La segunda línea empieza con **_N_ en la copia de seguridad** y añade **_N_ ya estaban incluidos** y **_N_ fallidos** si no son cero. Si los tres son cero, indica **Nada nuevo**. El recuento guardado de omitidos por tamaño no se muestra aquí.

## Pasos

1. Abre **Copia de seguridad** y baja a **Actividad**. La actividad en curso puede mostrar **Analizando la fototeca…**, porcentajes de cada subida, el recuento en cola y hasta cinco errores actuales seguidos de **Han fallado _N_ elementos más.**
2. Busca la fila más reciente del espacio de trabajo previsto. El historial va de más reciente a más antiguo, en páginas de seis ejecuciones.
3. Compara los recuentos con el estado actual y **Elementos con errores**. Una ejecución puede señalar errores. Los elementos demasiado grandes siguen en una categoría aparte por tamaño.
4. Abre **Archivos** y verifica varios archivos esperados en la nube: carpeta de destino, tamaño y contenido legible.
5. Si aparece **Aún no hay copias de seguridad.**, confirma que una ejecución haya hecho trabajo. Una ejecución manual sin trabajo puede actualizar el estado de la última ejecución sin añadir una fila vacía al historial.


**Conservación y privacidad**

La tabla SQLite local conserva las 100 ejecuciones más recientes y elimina las anteriores. Se guarda en este dispositivo, sin sincronizarse como historial de la cuenta. Cerrar sesión vacía la tabla, ya que las filas no están separadas por cuenta. Así, otra cuenta puede reutilizar la misma instalación con seguridad.

Eliminar una fila por conservación o al cerrar sesión no borra los archivos subidos a la nube. A su vez, el recuento no demuestra que un cambio posterior de nombre, ubicación, bloqueo o eliminación no haya alterado el archivo desde esa ejecución.

## Resultado esperado

Actividad explica la copia de seguridad reciente con recuentos locales. La paginación muestra ejecuciones anteriores conservadas. Archivos en la nube verifica los resultados importantes por separado.

## Guías relacionadas

- [Supervisa la copia de seguridad](/files/mobile-backup-progress)
- [Resuelve pausas en segundo plano](/troubleshooting/mobile-background-backup)
