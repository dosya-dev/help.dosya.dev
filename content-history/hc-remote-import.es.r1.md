---
{
  "articleId": "hc-remote-import",
  "locale": "es",
  "revision": 1,
  "title": "Importar desde otra nube",
  "summary": "Copia archivos desde otra nube a un espacio de trabajo de dosya y compara esta importación en los servidores con rclone local.",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se probó una cuenta externa ni se ejecutó una importación real. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "importación desde otra nube",
    "copia en servidores",
    "rclone local"
  ],
  "sourceRevision": 1,
  "sourceHash": "dc01dbb6eff4ed29edb0b4cf3fb72f0919b5d6d3890e45127cba67fc64b60c95"
}
---
**Importar desde otra nube** copia archivos de un servicio compatible a una carpeta de tu espacio de trabajo de dosya. La copia se ejecuta en los servidores de dosya. Tras iniciarla, puedes cerrar la página y apagar el ordenador. Los archivos aparecen conforme llegan.

## Elige cómo importar

Usa [Importar desde otra nube](https://app.dosya.dev/integrations/remote-rclone) si los archivos ya están en otro servicio o en un servidor accesible. No necesitas instalar una aplicación para ejecutar la copia. Algunos servicios requieren [autorizar un token una vez](/integrations/remote-import-tokens) con rclone en tu ordenador.

Usa [rclone en tu ordenador](/integrations/rclone) si quieres ejecutar tu propia copia, descarga o tarea programada desde ese equipo. En ese caso, el ordenador debe ejecutar rclone y permanecer disponible durante la transferencia. Es un proceso distinto de la importación en los servidores.

La importación copia archivos. No crea una copia de seguridad programada ni una sincronización continua en ambos sentidos. Tampoco elimina los archivos de origen.

## Quién puede usar esta función

La importación está disponible con planes de pago y con una cuota pequeña durante la prueba. Cuenta el plan del propietario del espacio de trabajo de destino, aunque otro miembro inicie la importación. Tu rol debe permitir añadir archivos y usar S3. Si se rechaza alguno de esos permisos, consulta a un administrador del espacio de trabajo.

Si la página indica que la función aún no está disponible para tu cuenta, no podrás iniciar una importación. Si pide cambiar de plan o actualizar el pago, resuélvelo primero. Consulta [planes y cuotas](/integrations/remote-import-plans).

## Cómo empezar

1. Consulta los [servicios compatibles](/integrations/remote-import-services) y prepara las credenciales del origen.
2. Sigue [Iniciar una importación](/integrations/remote-import-start) para probar la conexión y elegir las carpetas de origen y destino.
3. Consulta [Supervisar o cancelar una importación](/integrations/remote-import-monitor) para comprobar el resultado. Si fallan archivos, sigue [Resolver una importación fallida](/integrations/remote-import-troubleshoot).

## Resultado esperado

La importación iniciada aparece en la lista de importaciones y continúa en los servidores de dosya. Comprueba el estado final y la carpeta de destino antes de dar por completada la copia.

## Guías relacionadas

- [Iniciar una importación](/integrations/remote-import-start)
- [Elegir un servicio de importación compatible](/integrations/remote-import-services)
- [Consultar planes y cuotas de importación](/integrations/remote-import-plans)
