---
{
  "articleId": "hc-desktop-first-sync",
  "locale": "es",
  "revision": 1,
  "title": "Revisa el plan de la primera sincronización",
  "summary": "Elige carpetas, dirección y reglas de conflictos y exclusiones antes de sincronizar por primera vez. Verifica la comparación inmediata sin sobrescrituras silenciosas.",
  "category": "desktop",
  "articleSlug": "desktop-first-sync",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Asistente y primera comparación de sincronización revisados en `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/sync/index.ts`, `first-sync.test.ts`, `planner.ts` y `deletion-guard.ts` el 14/10/2026. No se probó en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "primera sincronización de escritorio",
    "sincronización de escritorio avanzada",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "cad48088c3b78f5f242ab7bc2114496e6008e96e33b24e2c4f72af26b0ea4c99"
}
---
El asistente permite revisar carpetas, dirección, conflictos y exclusiones antes de empezar. **No** muestra una vista previa de operaciones por archivo. Pulsar **Sincronizar** crea un emparejamiento activado e inicia la comparación de inmediato.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" alt="Primera sincronización: elige carpetas locales y en la nube, revisa el modo y las exclusiones e inicia la comparación." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Las opciones del asistente son el plan inicial: la operación empieza en cuanto pulsas Sincronizar. <a class="workflow-map-full" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- Guarda una copia independiente de los archivos importantes y prueba primero con carpetas pequeñas.
- Compara el contenido actual en local y en la nube. Un mismo nombre con bytes distintos puede generar conflictos; un nombre y tamaño iguales pueden adoptarse como el mismo elemento al crear el estado inicial.
- Confirma que el miembro del espacio de trabajo con sesión iniciada pueda acceder al destino y realizar las subidas, descargas o eliminaciones que requiera el modo.
- Decide qué deben hacer las eliminaciones. **Completa** las aplica en ambos sentidos; **Subir a la nube**, de local a nube; **Descargar de la nube**, de nube a local. **Proteger y subir** conserva copias en la nube y **Guardar en el equipo**, copias locales.

## Pasos

1. Abre **Sincronización → Añadir carpeta para sincronizar**. En **Carpetas**, elige **Carpeta en la nube** o **Raíz (todo el espacio de trabajo)** y configura **Carpeta local** con **Examinar**. Pueden aparecer los accesos rápidos Escritorio, Documentos, Imágenes y Descargas si los ofrece el sistema operativo.
2. Pulsa **Continuar** y elige uno de los cinco modos. El inicial es **Proteger y subir**: sube cambios locales y nunca borra una copia de la nube porque desaparezca su origen local.
3. Si eliges **Completa**, selecciona **Conservar ambas copias** o **Prevalece el último cambio** en **Resolución de conflictos**. Conservar ambas copias es la opción inicial y conserva el contenido en conflicto por separado; elegir el último cambio puede sustituir la versión del otro lado.
4. Continúa a **Avanzado** y revisa los patrones de exclusión. Los sistemas de archivos virtuales `/proc`, `/sys`, `/dev` y `/run` siempre se omiten, aunque cambies la lista visible.
5. Lee la estimación de tamaño. A partir de **50.000 archivos** o si se trunca el recuento, se avisa: **Esta carpeta contiene unos … archivos.** o **Esta carpeta contiene más de … archivos.** También indica que las carpetas grandes pueden tardar muchas horas y consumir mucha memoria y ancho de banda. Marca **Sincronizar aun así** para habilitar el botón final.
6. Revisa ambos destinos y el modo, y pulsa **Sincronizar** una vez. Si se crea, aparece **Carpeta añadida**. Un error muestra su mensaje o, en su defecto, **Par de sincronización no añadido.**.
7. Observa Resumen y Actividad. La primera sincronización Completa puede pasar por **Conectando con el servidor…**, **Comparando con el servidor…**, **Analizando archivos locales…** y **Buscando cambios…** antes de mostrar transferencias. No consideres bloqueada la comparación salvo que Actividad indique que no avanza.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Actividad de Sincronización de escritorio con mensajes para seguir la comparación inicial de carpetas." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Actividad registra las fases de comparación inicial y transferencia. Comprueba el destino cuando el emparejamiento quede inactivo. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

En la primera comparación sin estado previo, los modos que permiten descargar reciben el contenido que solo está en la nube, y los que permiten subir envían el que solo está en local. Las pruebas fijan que el contenido previo de un solo lado no se borra sin avisar y que bytes distintos en una misma ruta generan un conflicto, no una sobrescritura automática.

## Resultado esperado

La fila nueva muestra la carpeta en la nube, la ruta local y el **Modo** elegido. Los archivos aptos llegan a los destinos que permite el modo; exclusiones y conflictos quedan visibles para revisarlos. El intervalo inicial de consulta es de 30 segundos, pero la primera comparación empieza al crear, sin esperar ese intervalo.

En modos de subida con eliminación, una protección pausa una desaparición local sospechosa: más de 5 archivos y más de la mitad de un emparejamiento con más de 10 archivos registrados. Elige **Conservar las copias en la nube** para no cambiar el servidor o autoriza el borrado en la nube mostrado, que envía los elementos a su papelera. El borrado local originado en la nube prueba primero la papelera del sistema; si no está disponible, puede borrar definitivamente.

## Solución de problemas

**Sincronizar está desactivado.** Elige ambas carpetas y un modo, completa los pasos previos y marca **Sincronizar aun así** si aparece el aviso de carpeta grande.

**La fila sigue comparando.** Mira el recuento en Actividad. La inactividad debe superar 30 segundos y se evalúa en el siguiente ciclo de recuperación de 30 segundos. Por eso, la primera entrada **Still working:** suele aparecer unos 30–60 segundos tras el último avance. Mantén la aplicación activa y conectada: los árboles grandes pueden tardar horas.

**Aparece una colisión.** Compara ambas copias antes de resolverla. Conservar ambas copias guarda el contenido para revisarlo a mano; elegir el último cambio puede no conservar la versión que querías.

**El destino es erróneo.** Pausa la fila de inmediato. **Quitar** detiene la relación sin borrar archivos locales ni en la nube, pero recrearla inicia otra comparación y no deshace las transferencias completadas.

## Guías relacionadas

- [Diagnostica la sincronización](/desktop/sync-issues)
- [Elige el modo](/desktop/sync-modes)
