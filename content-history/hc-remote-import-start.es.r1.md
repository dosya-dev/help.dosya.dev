---
{
  "articleId": "hc-remote-import-start",
  "locale": "es",
  "revision": 1,
  "title": "Iniciar una importación desde otra nube",
  "summary": "Conecta el origen, elige la carpeta de destino e inicia una copia que continúa aunque cierres la página.",
  "category": "integrations",
  "articleSlug": "remote-import-start",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se probó una cuenta externa ni se ejecutó una importación real. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "iniciar importación",
    "elegir destino",
    "probar conexión"
  ],
  "sourceRevision": 1,
  "sourceHash": "52b5fab64fbdfed80b7ba3449832e3a046ef4b203e6eb03eda2584bc5c939ef4"
}
---
Este asistente copia archivos en los servidores de dosya. No ejecuta la transferencia en tu ordenador como la [guía de rclone local](/integrations/rclone). Si el servicio muestra **Token**, completa primero la [autorización del token](/integrations/remote-import-tokens).

## Conecta el origen

1. Cambia al espacio de trabajo donde quieres recibir los archivos.
2. Abre **Integraciones → Importar desde otra nube**. En **Nueva importación**, busca el servicio de origen o filtra por categoría.
3. Selecciona el servicio y rellena los campos de conexión que aparecen. Completa los obligatorios, marcados con un asterisco. Para un almacenamiento compatible con S3, elige primero **Provider** para mostrar los campos adecuados.
4. En **Carpeta de origen**, escribe la ruta de origen si hace falta, por ejemplo un bucket y una carpeta. Déjala vacía para empezar en la raíz si el servicio lo permite.
5. Selecciona **Probar conexión**. Espera a que aparezcan los archivos y el mensaje **La conexión funciona**. Si falla, corrige las credenciales o la ruta.
6. Abre una carpeta de la lista para importar su contenido. Usa **Carpeta superior** para volver. Comprueba la ruta que aparece sobre la lista antes de continuar.

## Elige el destino e inicia la importación

1. Junto a **Importar en**, selecciona el botón de carpeta. El destino predeterminado es la **raíz del espacio**. Elige la carpeta adecuada. Si tu acceso está limitado a una carpeta, mantente dentro de ella.
2. Revisa de nuevo las rutas de origen y destino. Si quieres examinar los archivos antes de mezclarlos con los existentes, utiliza una carpeta de destino independiente.
3. Selecciona **Importar**. El botón se habilita cuando la prueba de conexión funciona y el plan permite otra importación.
4. Espera a ver **Importación iniciada** y una fila nueva en **Importaciones**. Ya puedes cerrar la página. Si sales antes de ver esa confirmación, el inicio de la copia no queda confirmado.

Se importa el contenido de la carpeta de origen elegida, incluidas sus subcarpetas. Los archivos terminados aparecen en el destino durante la importación. Abrir una carpeta para examinarla también cambia la carpeta que se importará. Revisa la ruta mostrada después de navegar.

Sigue [Supervisar o cancelar una importación](/integrations/remote-import-monitor) para comprobar si llegaron todos los archivos. Consulta [Resolver una importación fallida](/integrations/remote-import-troubleshoot) si se rechaza el inicio o fallan archivos.

## Resultado esperado

Aparece la confirmación y la tarea figura en **Importaciones** con el origen y el destino elegidos. Los archivos terminados comienzan a aparecer en ese destino.

## Guías relacionadas

- [Importar desde otra nube](/integrations/remote-import)
- [Supervisar o cancelar una importación](/integrations/remote-import-monitor)
- [Ejecutar rclone en tu ordenador](/integrations/rclone)
