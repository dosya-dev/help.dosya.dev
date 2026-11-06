---
{
  "articleId": "hc-desktop-sync-control",
  "locale": "es",
  "revision": 1,
  "title": "Pausa, reanuda o detén la sincronización de escritorio",
  "summary": "Pausa una carpeta o todas las transferencias, reanúdalas, solicita otro ciclo o quita un emparejamiento sin borrar sus archivos locales ni en la nube.",
  "category": "desktop",
  "articleSlug": "pause-resume-sync",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificó la aplicación nativa actual de macOS con un emparejamiento guardado aislado el 12/10/2026: al pausarlo, pasó a En pausa y ofreció Reanudar; el menú de fila mostró Abrir carpeta y Quitar. Los controles globales, de espacio de trabajo y de bandeja/menú, y la conservación al quitar, se revisaron en código y pruebas. No se ejecutó Quitar sobre datos de producción. Diseño y texto repetido revisados con las instrucciones y la captura de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. No se cambiaron el comportamiento ni las imágenes.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-desktop-one-off-upload"
  ],
  "keywords": [
    "pausar sincronización",
    "reanudar sincronización",
    "detener sincronización de escritorio",
    "quitar carpeta de sincronización",
    "sincronizar ahora",
    "salir de la aplicación de escritorio"
  ],
  "sourceRevision": 2,
  "sourceHash": "9efb78f321b62ea613c9d175d01f7a8c60e0c6198c0febfdee04b5a8f45fe904"
}
---
Usa los controles de **Sincronización → Resumen** para pausar un emparejamiento o los del espacio de trabajo, reanudarlos o solicitar **Sincronizar**. Para dejar de sincronizar una carpeta, abre su menú de tres puntos y elige **Quitar**. Los archivos locales y en la nube existentes se conservan.

## Antes de empezar

- Identifica el emparejamiento por su carpeta en la nube, ruta local y modo.
- Revisa **Actividad** para ver el trabajo en curso y deja que se completen las transferencias importantes si puedes.
- Guarda copias aparte de los archivos importantes antes de permitir que ambos lados difieran durante una pausa.
- Anota modo y exclusiones antes de quitar un emparejamiento: al recrearlo, se comparará todo de nuevo.

## Elige la acción que necesitas

| Objetivo | Acción |
| --- | --- |
| Detener una carpeta temporalmente | Pulsa su control **Pausar** |
| Detener todos los emparejamientos mostrados del espacio de trabajo | Pulsa **Pausar todo** arriba en Sincronización |
| Detener un rato todos los emparejamientos de la aplicación | Usa **Pausar** en bandeja o menú, o la pausa temporizada de ajustes/menú de Sincronización, si se ofrece |
| Reiniciar un emparejamiento pausado | Pulsa **Reanudar** en su fila |
| Pedir otra comparación | Pulsa **Sincronizar** tras corregir la causa |
| Desvincular dos carpetas | Abre el menú de fila y pulsa **Quitar** |

## Pasos: pausa y reanuda una carpeta

1. Abre **Sincronización** y quédate en **Resumen**.
2. Identifica el emparejamiento por carpeta en la nube, ruta local y modo.
3. Pulsa el icono de pausa de esa fila. Espera a que **Estado** indique **En pausa**.
4. Haz cambios seguros en local o en la nube solo si entiendes qué hará el modo elegido al reanudar.
5. Pulsa **Reanudar** en la fila. Revisa **Actividad** y verifica el destino previsto al completarse el ciclo.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">
    <img src="/screenshots/desktop-sync-pause-remove-2026-10-12.webp" alt="Resumen de sincronización con un emparejamiento En pausa, Reanudar todo arriba y el menú de fila con Abrir carpeta y Quitar." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>El estado de fila confirma <strong>En pausa</strong>. La fila ofrece Reanudar; <strong>Reanudar todo</strong> se aplica a la vista del espacio de trabajo, y el menú de tres puntos incluye <strong>Quitar</strong>. <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pausa o reanuda varias carpetas

**Pausar todo** o **Reanudar todo** arriba se aplica a los emparejamientos mostrados del espacio de trabajo activo. La bandeja y el menú Sincronización permiten pausar y reanudar toda la aplicación. Con la pausa temporizada **Pausar durante 1 h** o el control de duración, la sincronización se reanuda sola.

Revisa el aviso y cada fila tras usar un control general. Una carpeta puede necesitar permiso, estar sin conexión o tener un error propio; reanudar todo no lo soluciona.

## Usa Sincronizar

**Sincronizar** pide otro ciclo para una fila. Úsalo tras recuperar un disco, conexión o permiso, o para comparar cambios sin esperar a la consulta periódica. No anula pausas, exclusiones, decisiones sobre conflictos, permisos del espacio de trabajo ni límites de almacenamiento.

Evita pulsar Sincronizar repetidamente durante un ciclo activo. Sigue el progreso en **Actividad** y revisa **Problemas** o el aviso de archivos fallidos si no termina bien.

## Quita un emparejamiento

1. Espera a que finalicen las transferencias o pausa el emparejamiento y revisa Actividad.
2. Anota carpeta en la nube, ruta local, modo y exclusiones por si necesitas recrearlo.
3. Guarda aparte una copia del trabajo importante y comprueba ambos lados.
4. Abre el menú de tres puntos de la fila y pulsa **Quitar**.
5. Confirma que desaparece la fila y comprueba que se conservan la carpeta local y los archivos en la nube existentes.

Quitar borra el emparejamiento de sincronización guardado y su estado local. No envía una eliminación de todos los archivos de ningún lado. Si vuelves a añadir las carpetas, se crean otro emparejamiento y otra comparación: revisa antes el modo.

## Cierra la ventana o sal de la aplicación

Cerrar la ventana principal no pausa la sincronización. La aplicación puede seguir activa en la barra de menús o en la bandeja del sistema. Usa **Salir** para detener el proceso. Al abrirla de nuevo, revisa Sincronización sin dar por hecho que conserva un estado temporal previo.

El ordenador suspendido o apagado y la aplicación cerrada no transfieren. Reanuda con la aplicación abierta, la ruta local disponible y conexión de red.

## Resultado esperado

Un emparejamiento pausado indica **En pausa** y deja de iniciar tareas de sincronización hasta reanudarlo. Al reanudar, vuelve a su ciclo normal. Al quitarlo, desaparece de Resumen y los archivos locales y en la nube existentes siguen en sus ubicaciones.

## Limitaciones y límites importantes

- Pausar no revierte transferencias ya completadas.
- Los archivos cambiados durante la pausa se comparan al reanudar, según modo y estrategia de conflictos.
- Quitar un emparejamiento no es borrar archivos. Las eliminaciones desde Archivos o el sistema operativo pueden propagarse en modos que las transmiten.
- Reanudar todo no concede un permiso de carpeta de macOS que falte ni reconecta un disco inaccesible.
- **Sincronizar** pide ejecutar un ciclo; no prueba que todo se haya sincronizado. Revisa Problemas y el destino.

## Resolución de problemas

**La fila sigue En pausa tras Reanudar.** Busca un aviso de pausa global y usa **Reanudar todo** global. Si sigue en pausa, reinicia la aplicación y revisa Problemas.

**Cerrar la ventana no detuvo las transferencias.** La aplicación puede seguir activa en la bandeja o barra de menús. Pausa la sincronización o sal expresamente.

**Un emparejamiento quitado ha vuelto.** Confirma que se completó la retirada y que otro dispositivo u otro emparejamiento no apunta a la misma carpeta en la nube. Reinicia la aplicación y revisa Resumen.

**Los cambios durante la pausa causaron un conflicto.** Conserva ambas versiones y sigue la guía de conflictos. Durante la pausa ambos lados pudieron diferir; reanudar no eligió qué cambio descartar.

**Se reanuda, pero falta un archivo.** Revisa modo, exclusiones, Problemas, archivos fallidos y almacenamiento disponible. Reanudar solo libera el estado de pausa.

## Preguntas frecuentes

### ¿Quitar elimina mis archivos?

No. Quita el emparejamiento y su estado guardado. Conserva los archivos locales y en la nube.

### ¿Basta con cerrar la ventana para pausar la sincronización?

No. Puede seguir activa en bandeja o barra de menús. Usa un control de pausa o Salir.

### ¿Puedo pausar solo un espacio de trabajo?

Usa **Pausar todo** en Sincronización del espacio de trabajo activo para los emparejamientos mostrados. El control de fila limita más la pausa.

## Guías relacionadas

- [Configura la sincronización de escritorio](/desktop/sync-folder)
- [Diagnostica con Problemas y Actividad](/desktop/sync-issues)
- [Elige un modo de sincronización de escritorio](/desktop/sync-modes)
- [Resuelve conflictos de sincronización](/desktop/sync-conflicts)
