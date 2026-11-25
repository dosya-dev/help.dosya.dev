---
{
  "articleId": "hc-google-takeout-import",
  "locale": "es",
  "revision": 1,
  "title": "Importar archivos de Google Takeout",
  "summary": "Prepara las partes ZIP de Google Takeout, importa fotos y Drive y comprueba álbumes, fechas, lugares y reanudación.",
  "category": "integrations",
  "articleSlug": "google-takeout-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se ejecutó una importación real ni se probaron estas funciones en un dispositivo físico. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-storage-usage",
    "hc-media-preview"
  ],
  "keywords": [
    "Google Takeout",
    "importar fotos",
    "álbumes",
    "reanudar importación"
  ],
  "sourceRevision": 1,
  "sourceHash": "700d90827e27a7658d5fec1c24aaf1d63e7ee0cb9309f8e85d0b95615593842d"
}
---
El importador de Google Takeout lee archivos ZIP del ordenador y sube su contenido a dosya. Los álbumes de Google Photos se convierten en carpetas. Las fotos pueden conservar las fechas y los lugares que proporciona Google.

## Prepara la exportación

1. Abre Google Takeout y elige Google Photos, Google Drive o ambos.
2. Elige **.zip** como formato. La página de importación de dosya recomienda partes de **50 GB** para reducir la cantidad de archivos.
3. Descarga todas las partes al ordenador. Mantén intactos los archivos ZIP y las notas que Google incluye junto a las fotos.
4. Comprueba que el espacio de trabajo de destino tenga [almacenamiento disponible](/uploading/storage-usage) y que puedas subir archivos.

Selecciona todas las partes a la vez. Una foto y sus notas de fecha o ubicación pueden estar en partes distintas. El aviso sobre partes ausentes detecta huecos entre números, pero no sabe si falta la última parte. Compara los archivos elegidos con la exportación completa que descargaste.

## Elige los archivos e inicia la importación

1. Selecciona el espacio de trabajo de destino y abre **Integraciones → Google Takeout**.
2. Selecciona **Elegir archivos** o arrastra todos los ZIP a **Suelta aquí tus archivos de Takeout**.
3. Espera a que se lean los archivos. Revisa **Contenido** y la estimación de almacenamiento **Necesita**. Usa **Añadir más** si falta una parte o **Quitar archivo** junto a una parte incorrecta.
4. Deja activada **Usar la fecha de captura de cada foto** para importar fechas y lugares disponibles de las notas de Google.
5. Deja activada **Guardar fotos de álbum una vez** para omitir una copia coincidente de la carpeta del año cuando la foto también esté en un álbum. Desactívala si quieres conservar ambas copias.
6. Selecciona **Destino: Google Takeout** para elegir otra carpeta principal si lo necesitas. El importador crea dentro una carpeta **Google Takeout**.
7. Selecciona **Importar** y mantén abierta la pestaña mientras termina.

Las carpetas de los archivos se conservan dentro de **Google Takeout**, incluidas las de Drive y los nombres de álbumes. La deduplicación se aplica a copias coincidentes entre álbumes y carpetas de año **Photos from**. No elimina necesariamente todos los duplicados de tu biblioteca ni de distintos álbumes.

## Fechas y lugares

La opción de fecha también controla la importación de lugares desde las notas de Google. Las fotos sin notas utilizables pueden subirse, pero quizá no conserven la fecha o el lugar originales. Las notas de Google Photos no se suben como archivos independientes.

Después, [abre la vista previa de algunas fotos](/files/media-preview-controls) cuyas fechas y lugares conozcas. Que un archivo se haya subido no demuestra que se hayan aplicado todos sus metadatos.

## Pausa o reanuda

Selecciona **Pausar** para detener la importación cuando terminen las transferencias en curso. Selecciona **Reanudar** para reanudarla.

Si cierras la pestaña o se interrumpe el proceso, vuelve al mismo navegador, selecciona los mismos ZIP y el mismo espacio de trabajo y carpeta principal. Inicia la importación de nuevo para omitir los archivos registrados como terminados en la ejecución interrumpida. Si borras los datos del navegador, usas otro navegador o cambias el destino, quizá no puedas reutilizar ese progreso.

El registro de reanudación se borra cuando la importación termina. Volver a seleccionar una exportación ya terminada inicia una importación nueva. Comprueba el destino antes de repetirla.

## Comprueba el resultado

En **Importación terminada**, revisa la cantidad de archivos importados, las fechas aplicadas y los duplicados omitidos. Si fallaron archivos, selecciona **Ver lista** para conocer sus nombres y motivos. Selecciona **Abrir carpeta** para revisar el resultado o **Importar más** para elegir otra exportación.

Si una parte está dañada o incompleta, descárgala otra vez. Si la importación se detiene por falta de almacenamiento, permisos o pérdida de sesión, resuelve el problema indicado antes de seleccionar **Reanudar**.

## Resultado esperado

La carpeta de destino de Google Takeout contiene el contenido elegido. La pantalla final muestra los archivos importados, las fechas aplicadas, los duplicados omitidos y los fallos que debes revisar.

## Guías relacionadas

- [Uso y cuota de almacenamiento](/uploading/storage-usage)
- [Controles de vista previa de fotos y vídeos](/files/media-preview-controls)
