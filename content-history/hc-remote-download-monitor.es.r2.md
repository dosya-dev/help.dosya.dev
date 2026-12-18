---
{
  "articleId": "hc-remote-download-monitor",
  "locale": "es",
  "revision": 2,
  "title": "Sigue el progreso de una descarga remota",
  "summary": "Lee estados, bytes, errores y frecuencia de actualización de descargas remotas. Cancela tareas activas o quita filas terminadas sin borrar sus archivos.",
  "category": "integrations",
  "articleSlug": "remote-download-monitor",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/integrations/remote-download.tsx, apps/web/src/stores/remote-downloads.ts, apps/web/src/components/layout/remote-download-indicator.tsx, apps/api/src/pages/api/remote-downloads/[id].ts y apps/api/src/lib/remote-download/durable-object.ts. No se inició ni canceló ninguna tarea de producción. Revisado el 2026-12-18 para los límites de descargas remotas según el plan, en apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "progreso de descarga remota",
    "estado de descarga en el servidor",
    "cancelar transferencia de archivo remoto",
    "errores de transferencia del almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "892f603d8948029a9ceee8187e06c9abbd1dd395c2a481eb1a2238e7fc425a36"
}
---
La tabla Descarga remota muestra las tareas del servidor en el espacio de trabajo activo. Las filas activas pasan por `queued`, `downloading` y `finalizing`. Las finales muestran **Completada**, **Con error** o **Cancelada**. El archivo solo se crea tras finalizar.

<figure class="help-screenshot"><a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp" alt="Sigue un archivo remoto: de queued a downloading y finalizing, hasta Completada, Con error o Cancelada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa estado y bytes transferidos juntos. La tarea puede seguir finalizando aunque marque el cien por cien, antes de registrar el archivo. <a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo leer cada estado

- `queued`: la fila existe y espera ejecución en el servidor.
- `downloading`: muestra `bytes done / bytes total` y un porcentaje redondeado hacia abajo. El progreso puede pausarse mientras dosya reintenta un error temporal de red u origen.
- `finalizing`: pueden estar todos los bytes mientras finalizan las comprobaciones de cuota y bloqueos del destino, el registro y la fila final del archivo. No confundas 100 % con **Completada**.
- **Completada**: muestra el tamaño final y guarda un ID de archivo. Solo este estado prueba su registro en Archivos de dosya.
- **Con error**: conserva una etiqueta de error y no registra un objeto incompleto como archivo.
- **Cancelada**: se detuvo el trabajo restante y no se registró ni mostró un archivo incompleto en Archivos. La limpieza de objetos temporales se intenta sin garantizar el resultado. La fila no prueba que cada llamada de limpieza del almacenamiento funcionara.

La página Descarga remota consulta cada **3 segundos** mientras haya filas activas. El indicador lateral se actualiza aparte cada **5 segundos**, agrupa tareas con tamaño, muestra hasta cuatro nombres y añade `+N más` para las demás. Ningún intervalo estima velocidad del origen ni tiempo de finalización.

## Pasos

1. Abre **Integraciones → Descarga remota** en el espacio de trabajo donde enviaste la tarea.
2. Compara **Archivo** con el nombre normalizado del archivo de origen. Pasa el cursor por el nombre recortado para ver la URL enviada.
3. Sigue **Estado**, **Progreso** e **Iniciada**. Compara bytes transferidos y totales sin depender solo del anillo de progreso.
4. Al llegar a **Completada**, abre la carpeta elegida en Archivos y verifica nombre final y tamaño en bytes. Una coincidencia de nombre puede añadir un sufijo como ` (2)` antes de la extensión.
5. Si pasa a **Con error**, anota el motivo mostrado antes de reintentar con origen o destino corregidos.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Tabla Descarga remota con Archivo, Estado, Progreso, Iniciada y controles para cancelar o quitar cada tarea del servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La tabla actualiza transferencias activas. Al finalizar, la X deja de cancelar y pasa a quitar la fila de la lista. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cancela o quita una fila

En una tarea activa, la X indica **Cancelar descarga**. Solo puede usarla quien la inició. Otro miembro recibe **Only the person who started this download can remove it**. Cancelar puede coincidir con la finalización. Si gana el registro final, la respuesta deja la tarea completada y conserva el archivo.

Para **Completada**, **Con error** o **Cancelada**, la X indica **Quitar de la lista**. Solo oculta la fila: no borra archivos completados ni el registro conservado, ni devuelve el inicio que ocupó en el recuento de descargas remotas de 24 horas. Borra un archivo no deseado aparte en Archivos con sus controles normales.

La lista devuelve las **50** tareas más recientes no ocultadas de ese espacio de trabajo. Quitar una fila es irreversible en la interfaz actual: no hay control para recuperar filas de transferencias ocultadas.

## Errores y recuperación

- **Dirección no permitida** o **No es un enlace directo a un archivo**: necesitas otro origen HTTPS público.
- **Tamaño de archivo desconocido**: el origen no facilitó un tamaño positivo utilizable.
- **Archivo demasiado grande**: se supera el máximo de la estrategia de transferencia elegida.
- **Almacenamiento insuficiente**: puede aparecer al iniciar o finalizar, pues se vuelve a comprobar la capacidad.
- **El archivo ha cambiado en el servidor de origen**: cambiaron el validador comprobado o el tamaño. Obtén una URL estable e inicia otra tarea.
- **No se pudo conectar con el origen.**: se agotaron los reintentos de red. **El origen devolvió HTTP N** conserva el código HTTP final del origen.
- **El destino es una copia de seguridad bloqueada**: necesitas otro destino activo. Reintentar no evita ese bloqueo.

Una fila fallida o cancelada no tiene archivo parcial registrado ni visible que reanudar. dosya intenta abortar la subida multiparte y borrar el objeto completado sin referencia, pero esas llamadas omiten deliberadamente errores de limpieza. Corrige la causa e inicia otra tarea. Una fila completada ya no depende del origen. Quitarla de la lista no afecta al almacenamiento en la nube.

## Resultado esperado

La tarea llega a **Completada** y crea un archivo completo en la carpeta registrada, o termina con un fallo o cancelación concreto y sin archivo incompleto. Quitar filas solo afecta al historial mostrado. Borrar archivos sigue siendo una acción aparte.

## Guías relacionadas

- [Descarga una URL remota](/integrations/remote-download)
- [Entiende los límites de almacenamiento](/uploading/storage-usage)
