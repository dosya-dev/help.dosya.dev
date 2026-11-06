---
{
  "articleId": "hc-desktop-sync-conflicts",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve conflictos de sincronización y conserva ambas copias",
  "summary": "Reconoce una copia en conflicto automática, usa Conservar ambas si un conflicto sigue pendiente y comprueba las dos versiones antes de decidir qué guardar.",
  "category": "desktop",
  "articleSlug": "sync-conflicts",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisó el código actual de conciliación SQLite, seguridad del historial adoptado, nombres y resolución de conflictos el 2026-10-11. Pruebas nativas reales en macOS con API/D1/R2 aislados verificaron un error real de resolución por falta de permisos, Conservar ambas manual con éxito y Conservar ambas automático tras reiniciar. Las muestras manuales de 36/46 bytes y automáticas de 41/56 bytes coincidieron en local y al descargarlas de la nube: una sola copia conservada por original y tres ciclos solicitados sin problemas tras cada recuperación. No se probaron manualmente decisiones destructivas, reintentos durante transferencias activas, otros modos, Windows, Linux ni producción. Las correcciones de escritorio correspondientes deben distribuirse antes de publicar estas instrucciones.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-version-history"
  ],
  "keywords": [
    "conflicto de sincronización",
    "conservar ambas",
    "copia en conflicto",
    "conservar copia local",
    "conservar copia remota",
    "sincronización completa",
    "dos versiones"
  ],
  "sourceRevision": 1,
  "sourceHash": "0f38f79dba3f89e24141b0d178a1b6bbe7856f1a312dda43500cc8e7c537de6e"
}
---
Con **Conservar ambas copias**, la aplicación suele conservar las dos versiones automáticamente y avisar en **Sincronización → Problemas**. Renombra la versión local como **copia en conflicto** con fecha; la versión de la nube vuelve al nombre original en un ciclo posterior. Si queda una tarjeta pendiente, selecciona **Conservar ambas**, deja que finalice la sincronización y comprueba ambos archivos antes de borrar ninguno.

## Antes de empezar

- Selecciona el espacio de trabajo y el emparejamiento del archivo afectado. Comprueba la carpeta en la nube, la ruta local y el **Modo** en **Sincronización → Resumen**.
- Estos pasos usan **Completa**, que transfiere cambios en ambos sentidos. Los [modos de un solo sentido](/desktop/sync-modes) tienen otras reglas de transferencia; no cambies el modo como primera respuesta a un conflicto.
- Cierra el archivo en las aplicaciones que puedan seguir guardándolo mientras resuelves el conflicto. Pide a los colaboradores que terminen de editar antes de elegir una versión final.
- Guarda copias aparte de las versiones importantes antes de elegir una acción que pueda reemplazarlas o eliminarlas. Si no sabes cuál guardar, conserva ambas.
- Deja abierta la aplicación de escritorio, con la unidad conectada y una red operativa, para subir la copia renombrada y descargar el original.

## Por qué se produce un conflicto

Puede haber un conflicto si el mismo archivo cambia en este ordenador y en la nube antes de que ninguno reciba el cambio del otro. También si la misma ruta ya existe en ambos sitios sin un historial de sincronización compartido.

En un emparejamiento nuevo de sincronización Completa, el asistente elige **Conservar ambas copias** en **Resolución de conflictos**. Los existentes conservan su regla guardada. **Prevalece el último cambio** puede elegir una actualización por la fecha de modificación; no siempre crea una segunda copia. Una fecha posterior no demuestra qué versión contiene el trabajo que quieres.

## Pasos: busca una copia en conflicto automática

1. **Abre Sincronización → Problemas.** Busca el aviso de la carpeta afectada. Si indica que se han conservado ambas versiones, la aplicación ha resuelto el conflicto sin esperar una decisión manual. Puede aparecer sin tarjeta de resolución.
2. **Selecciona Mostrar ambas versiones.** Se abre la carpeta local de sincronización. También puedes abrirla en **Resumen → menú de tres puntos de la fila → Abrir carpeta**. Busca junto al original un nombre con **conflict copy**, fecha, hora y nombre del dispositivo.
3. **Deja que termine el siguiente ciclo.** La versión local se ha renombrado, así que el nombre original puede faltar temporalmente. En sincronización Completa, la versión de la nube vuelve a esa ruta en un ciclo posterior. Comprueba **Actividad** o usa **Sincronizar** en la fila si hace falta un ciclo nuevo. Busca archivos fallidos en Resumen si alguna transferencia no ha terminado.
4. **Comprueba ambas versiones.** Abre tus archivos y verifica qué cambios contiene cada uno. La copia en conflicto es la versión local al renombrarla; el nombre original recibe la versión de la nube. Confirma que ambos archivos aparezcan también en la carpeta en la nube prevista antes de confiar en ese destino como copia.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp" alt="Flujo de conflictos de sincronización de escritorio con el archivo original y una copia en conflicto con otro nombre." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>La lista de ejemplo de Archivos muestra el <strong>nombre original y su copia en conflicto con fecha</strong>. Comprueba ambas versiones y los Problemas pendientes antes de borrar ninguna. <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp" alt="Problemas de escritorio con el aviso Mostrar ambas versiones tras conservarlas automáticamente, sin tarjeta de conflicto pendiente." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Tras conservarlas automáticamente, <strong>Mostrar ambas versiones</strong> abre la carpeta local. El aviso puede seguir tras resolver el conflicto; comprueba también Resumen y las copias de destino. <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: usa Conservar ambas en un conflicto pendiente

1. **Busca la tarjeta en Problemas.** Comprueba que su nombre de archivo y ruta local correspondan al emparejamiento. Incluye datos de **Local** y **Remoto** y tres botones: **Conservar la copia local**, **Conservar la copia remota** y **Conservar ambas**. Local es este ordenador; Remoto, la copia en la nube.
2. **Comprueba que la carpeta local esté disponible.** Conecta su unidad y resuelve los errores de acceso. Si no se pudo crear la copia automática, corrige la causa antes de reintentar. Los tamaños y fechas ayudan a identificar las versiones; no demuestran cuál debe prevalecer.
3. **Selecciona Conservar ambas.** Conserva la versión local con un nombre de copia en conflicto y la sube. En sincronización Completa, deja que un ciclo posterior descargue la versión de la nube con el nombre original. No elijas Conservar la copia local ni Conservar la copia remota solo para quitar la tarjeta.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp" alt="Conflicto de sincronización pendiente: datos de Local y Remoto y botones Conservar la copia local, Conservar la copia remota y Conservar ambas." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>En un conflicto pendiente, <strong>Conservar ambas</strong> guarda una copia aparte en lugar de elegir una versión que reemplace a la otra. Comprueba los archivos resultantes. <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

4. **Confirma el resultado.** Vuelve a Resumen y Actividad, deja finalizar las transferencias y comprueba las carpetas local y en la nube. La tarjeta debería desaparecer tras resolver con éxito. Verifica que estén ambas versiones con los cambios previstos. El aviso **Conflicto resuelto** por sí solo no basta como prueba.

## Resultado esperado

Al estabilizarse la sincronización Completa, la carpeta contiene la versión de la nube con su nombre original y la local con un nombre como `notes (conflict copy 2026-10-11 09-30-00 from My Computer).txt`. La fecha, hora y dispositivo reales varían. Se conserva la extensión; un sufijo numérico puede distinguir copias creadas al mismo tiempo.

Ambas versiones deberían estar en los destinos previstos, sin conflictos pendientes ni entradas de archivos fallidos de sus transferencias. El aviso informativo de copia en conflicto puede seguir aunque ya no haya tarjeta. Abre y comprueba tus copias antes de dar por terminada la recuperación.

## Elige una versión final tras conservar ambas

Para comparar o combinar las versiones, pausa el emparejamiento en Resumen mientras trabajas con tus copias. Guarda una copia de seguridad aparte de ambos originales y crea la versión que quieras con la aplicación adecuada. Reanuda cuando quieras transferir los cambios resultantes y comprueba de nuevo la copia en la nube.

Borrar una copia en conflicto es opcional. En sincronización Completa, borrar un archivo local puede borrar su copia en la nube, y borrarlo en la nube puede eliminar la copia local. Conserva ambos hasta comprobar la versión final y no necesitar la otra.

## Qué hacen los otros botones

**Conservar la copia local** envía la versión local actual para reemplazar la de la nube. Úsalo solo tras confirmar que este ordenador contiene la versión que quieres. No conserva automáticamente una copia en conflicto aparte.

**Conservar la copia remota** elige la versión de la nube. Puede eliminar el archivo local registrado antes de descargarla. Primero intenta usar la papelera del sistema, pero puede eliminar el archivo local permanentemente si esta no está disponible. Guarda una copia local aparte antes de seleccionarlo si esa versión te importa.

Estas opciones no combinan ediciones. Si ya se reemplazó una versión, busca una anterior disponible en el [Historial de versiones](/files/version-history). Se aplican sus límites de disponibilidad y conservación; no des por hecho que todas las versiones reemplazadas sean recuperables.

## Limitaciones

Conservar ambas sirve para preservar archivos, no para decidir qué versión es correcta. Las copias necesitan suficiente almacenamiento en la nube, espacio en disco local y los permisos adecuados para transferirse. Si la copia o la subida falla, el conflicto puede seguir o volver.

Los tamaños y tiempos relativos de la tarjeta ayudan a identificar versiones. Los relojes, el tratamiento de las fechas y el último registro de sincronización pueden afectar a esos tiempos. No los uses como único motivo para descartar una versión.

La descarga con el nombre original descrita aquí corresponde a sincronización Completa. Los modos de solo subida o descarga se comportan de otra forma: Conservar ambas no convierte un emparejamiento de un sentido en un espejo de dos. Esta guía trata la sincronización de carpetas normal, no Vault.

## Solución de problemas

**Veo Mostrar ambas versiones, pero no Conservar ambas.** La regla predeterminada puede resolver el conflicto automáticamente. Usa el aviso para abrir la carpeta y comprobar las copias resultantes.

**Falta el nombre original tras Conservar ambas.** La versión local se ha renombrado. Deja la aplicación abierta para el siguiente ciclo de sincronización Completa, comprueba Actividad y busca archivos fallidos en Resumen. No borres la copia renombrada mientras esperas.

**El conflicto vuelve tras un aviso de éxito.** Comprueba los archivos y la lista de fallidos. Si ya existe una copia en conflicto con fecha, consérvala y verifica su transferencia antes de elegir Conservar ambas otra vez. La copia puede crearse antes de que falle su subida; repetir la acción puede afectar a otro archivo que ahora ocupe la ruta original. Recupera el acceso a la carpeta, la conexión o el almacenamiento disponible y usa los controles de recuperación de archivos fallidos para finalizar la transferencia de la copia conservada. Si no se creó ninguna copia y la versión local original sigue ahí, reintenta el conflicto pendiente tras corregir la causa. Nuevas ediciones en cualquiera de los dos sitios también pueden crear otro conflicto.

**No encuentro la copia en conflicto.** Abre la ruta local exacta del emparejamiento, no otra carpeta con el mismo nombre. Busca **conflict copy** en el nombre del archivo y comprueba la carpeta en la nube prevista. Usa [Problemas y Actividad](/desktop/sync-issues) para diagnosticar una transferencia incompleta.

**Siguen apareciendo más copias en conflicto.** Deja de editar en ambos sitios a la vez mientras resuelves las versiones. Coordínate con los colaboradores, pausa el emparejamiento al combinar tus copias y reanuda cuando la versión final esté lista. Si aparecen copias nuevas sin más ediciones, pausa el emparejamiento y usa **Ayuda → Informar de un problema…** para informar del nombre, modo y mensajes relevantes de Problemas/Actividad antes de borrar copias.

**Se reemplazó una actualización sin crear una copia.** El emparejamiento puede usar Prevalece el último cambio. Comprueba el Historial de versiones disponible y conserva la versión actual antes de restaurar una anterior. No recrees el emparejamiento para deshacer.

## Preguntas frecuentes

### ¿La versión local conserva el nombre original?

Con Conservar ambas, el motor actual renombra la versión local como copia en conflicto. En sincronización Completa, la versión de la nube vuelve al nombre original en un ciclo posterior.

### ¿Conservar ambas combina los cambios?

No. Conserva archivos separados para que compares o combines tus versiones en la aplicación adecuada.

### ¿Debo borrar la copia adicional?

No. Puedes conservar ambas. Si luego borras una, revisa cómo elimina archivos tu modo y guarda una copia de seguridad aparte si aún necesitas esa versión.

### ¿Todos los conflictos tienen una tarjeta con tres botones?

No. Conservar ambas copias suele resolver el conflicto automáticamente y dejar un aviso. Si sigue pendiente, una tarjeta ofrece las opciones manuales.

## Guías relacionadas

- [Diagnostica la sincronización de escritorio con Problemas y Actividad](/desktop/sync-issues)
- [Elige un modo de sincronización de escritorio](/desktop/sync-modes)
- [Usa el historial de versiones y restaura una versión anterior](/files/version-history)
