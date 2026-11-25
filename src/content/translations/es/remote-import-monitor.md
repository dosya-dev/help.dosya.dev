---
{
  "articleId": "hc-remote-import-monitor",
  "locale": "es",
  "revision": 1,
  "title": "Supervisar o cancelar una importación",
  "summary": "Consulta el progreso y los errores parciales, abre la carpeta de destino o cancela una copia en curso.",
  "category": "integrations",
  "articleSlug": "remote-import-monitor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se probó una cuenta externa ni se ejecutó una importación real. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "progreso de importación",
    "cancelar importación",
    "archivos fallidos"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e831b4398810ae2cccb58e00021a8347c3d8d3f8a46f3851c294d69204af185"
}
---
La importación continúa en los servidores de dosya después de cerrar la página. Las indicaciones del terminal recogidas en las [guías de rclone local](/integrations/rclone) no sirven para seguir esta tarea.

## Sigue el progreso

1. Mientras haya una importación activa, busca el anillo de progreso junto a **Integraciones** en la barra lateral. Pasa el cursor por encima para ver las tareas activas. Si todavía no se conoce el total, puede aparecer un indicador giratorio en lugar de un porcentaje.
2. Abre **Integraciones → Importar desde otra nube** en el mismo espacio de trabajo y baja hasta **Importaciones**. La tabla muestra tus importaciones, su origen, estado, progreso y hora de inicio.
3. Comprueba la cantidad de archivos y el volumen transferido además del estado. El porcentaje por sí solo no demuestra que hayan llegado todos los archivos.

| Estado | Qué comprobar |
| --- | --- |
| En espera | La copia está en cola y aún no transfiere archivos. |
| Copiando | Los archivos están llegando. La barra puede no mostrar un porcentaje hasta que se conozca el total. |
| Listo | Abre el destino y revisa los archivos copiados. |
| Terminada con errores | Han fallado algunos archivos. Comprueba la cantidad y abre **Detalles** si está disponible. |
| Con error | Lee el motivo y abre **Detalles** antes de iniciar otra importación. Los archivos copiados antes del fallo pueden seguir en el destino. |
| Cancelada | La tarea se ha detenido. Revisa el destino por si llegaron archivos antes de la cancelación. |

En las tareas con estado **Listo** o **Terminada con errores**, aparece **Abrir carpeta** si se copiaron archivos. Úsalo para examinar el destino. Para los demás estados, abre el destino elegido desde **Archivos**.

## Cancela una copia

Selecciona **Cancelar** en la fila de una tarea en cola o en curso. Una tarea activa puede mostrar **Cancelando…** mientras se detiene. Espera al estado final antes de considerar terminada la operación.

Cancelar no deshace las copias terminadas ni quita los archivos recibidos. Tampoco elimina los originales. Revisa el destino antes de decidir si debes borrar algo.

## Si el resultado es parcial

Conserva los archivos copiados correctamente mientras investigas el error. Comprueba la ruta de origen, las credenciales y la cuota disponible. Sigue [Resolver una importación fallida](/integrations/remote-import-troubleshoot). No des por importado todo el origen si aparece **Terminada con errores**.

## Resultado esperado

La fila de la importación alcanza un estado final e indica qué se copió. Una tarea cancelada deja de copiar, pero los archivos que ya terminaron permanecen en el destino.

## Guías relacionadas

- [Iniciar una importación](/integrations/remote-import-start)
- [Resolver una importación fallida](/integrations/remote-import-troubleshoot)
- [Ejecutar rclone en tu ordenador](/integrations/rclone)
