---
{
  "articleId": "hc-slow-transfer",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve una subida o descarga lenta",
  "summary": "Compara una transferencia pequeña, revisa el estado y la cola, reduce tareas simultáneas y distingue retrasos de red de rechazos por políticas o almacenamiento.",
  "category": "troubleshooting",
  "articleSlug": "slow-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados el 12/10/2026 los estados web en inglés, controles de subida, estado público, documentación regional y código web/API actuales. Las capturas aisladas muestran etiquetas de cola y progreso reales. Código y documentación confirman ubicación fija del almacenamiento del espacio de trabajo, enrutamiento por servidor perimetral cercano, subidas multiparte, concurrencia y descargas remotas entre servidores. Sin pruebas de ancho de banda en producción ni velocidad garantizada. La limitación de red, rutas VPN e incidencias varían según usuario y momento.",
  "related": [
    "hc-upload-states",
    "hc-large-upload",
    "hc-download-files",
    "hc-failed-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "subida lenta",
    "descarga lenta",
    "velocidad de transferencia",
    "problema de red",
    "incidencia del servicio",
    "región del espacio de trabajo",
    "subida en cola",
    "ancho de banda"
  ],
  "sourceRevision": 1,
  "sourceHash": "eaf7d3a697be39434bfe1c7cf772456c385324adda0e7e0b602508b1c510d7b5"
}
---
Identifica primero el estado y compara una transferencia pequeña en el mismo dispositivo y conexión. Una subida **En cola** está esperando; **Error** indica rechazo o fallo. Si está activa y los bytes avanzan despacio, es un problema de velocidad.

Consulta el [estado del servicio dosya](https://status.dosya.dev/) si fallan varias acciones o dispositivos a la vez. Si el servicio está bien y solo falla una conexión, prueba la red local, el navegador y el tráfico simultáneo antes de cambiar el flujo.

## Antes de empezar

- Conserva el original de la subida y cualquier descarga local incompleta.
- Anota el nombre y el tamaño aproximado del archivo, la hora de inicio y la zona horaria, el espacio de trabajo, el cliente y el estado o error visible.
- Evita iniciar una y otra vez la misma transferencia grande. Los duplicados compiten por ancho de banda y dificultan interpretar las pruebas.
- Si se rechaza, revisa el [uso de almacenamiento](/uploading/storage-usage), los permisos del rol y la política de archivos. Un error de cuota o permiso no es lentitud.
- Compara con un archivo pequeño e inocuo. No subas datos confidenciales solo para medir velocidad.

## Pasos para identificar qué va lento

1. Abre **Subidas** si subes, o el indicador de descargas del navegador si descargas.
2. Lee el estado: **En cola** espera un hueco; **Subiendo** avanza; **Error** indica la causa; **Interrumpido** requiere recuperación; **Cancelado** se detuvo.
3. Observa los bytes transferidos un breve intervalo. Si avanzan, la transferencia está activa, aunque sea lenta. El porcentaje puede detenerse mientras termina una parte o el servicio finaliza el archivo.
4. Compara un archivo pequeño en el mismo espacio de trabajo y con la misma dirección de transferencia. Si funciona, la conexión puede servir, pero el original puede tardar por su tamaño, la duración de la transferencia o el número de operaciones de archivos.
5. Compara subida y descarga por separado. Las conexiones domésticas suelen ofrecer menos capacidad de subida. Descargar rápido no prueba que subir un archivo grande deba ir igual de rápido.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Pantalla de subida Upload files de dosya con progreso en bytes y estados Queued, Done, Error, Interrupted y Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Lee el estado antes de considerar lenta una fila. <strong>En cola</strong> espera un hueco; el archivo comprimido activo muestra porcentaje y bytes transferidos. Son ejemplos locales controlados. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos para distinguir red, cliente y servicio

1. Abre [status.dosya.dev](https://status.dosya.dev/) en otra pestaña. Una incidencia que coincida entre usuarios o componentes apunta al servicio. Una página sin incidencias no prueba que toda ruta local funcione.
2. Pausa otras sincronizaciones en la nube, reproducciones, copias de seguridad y transferencias grandes. En la web, reduce **Opciones de subida → Subidas simultáneas** para que menos archivos compartan la conexión.
3. Mantén el dispositivo activo y la pestaña abierta. Usa una red estable por cable cuando puedas. Cambios de Wi-Fi, reposo, reconexiones VPN o cambios entre datos móviles y Wi-Fi pueden interrumpir solicitudes largas.
4. Prueba sin VPN o proxy solo si tu organización lo permite. La ruta corporativa puede ser la causa, pero no debes eludir un control obligatorio para probar.
5. Prueba otro navegador actual o la aplicación de escritorio/CLI con la misma muestra inocua. Si el fallo sigue al cliente, apunta a ese cliente; si sigue a la conexión, apunta a la red.
6. Si el origen ya tiene una URL de descarga pública directa, considera la integración **Descarga remota** de dosya. Copia entre servidores y puede continuar sin pasar el archivo por tu dispositivo.

## Pasos para transferir muchos archivos pequeños

1. Comprueba si hay miles de archivos pequeños. Cada uno requiere listado, comprobaciones de políticas y transferencia, aunque el total de bytes sea modesto.
2. Si el flujo lo permite, comprime la carpeta localmente y sube un solo archivo comprimido. Conserva la carpeta original hasta verificarlo y comprobar el destino.
3. Para sincronización repetida o automatización, usa el flujo adecuado de escritorio, CLI, rclone, WebDAV o S3. Ajusta la concurrencia con prudencia y respeta la cuota de la credencial.
4. Verifica el contenido final. Ganar velocidad no sirve si la compresión cambia metadatos necesarios o dificulta colaborar.

## Resultado esperado

Puedes clasificar el problema: espera de un hueco, activo con ancho de banda limitado, interrumpido, rechazado por política/cuota, propio de un cliente/red o compatible con una incidencia del servicio. La muestra pequeña controlada y las pruebas de estado dan a soporte algo concreto que investigar.

Ninguna prueba garantiza una velocidad. Varía según dispositivo de origen, capacidad local de subida o descarga, ruta, tráfico simultáneo, número de archivos, protocolo y respuesta del destino.

## Límites y comportamiento de las regiones

- La ubicación de almacenamiento se elige al crear el espacio de trabajo y es fija. Elegir o crear otro no mueve archivos existentes.
- Las subidas y descargas pasan por el servidor perimetral de Cloudflare más cercano antes de llegar al almacenamiento del espacio de trabajo. La residencia de datos y la ruta de red son distintas.
- Crear un espacio de trabajo en otra región no mueve ni acelera una transferencia existente. Crea un destino de almacenamiento aparte para archivos nuevos.
- La subida multiparte facilita recuperar una conexión caída. No permite superar el ancho de banda disponible de una conexión de subida lenta.
- Las credenciales de API, WebDAV y S3 de Free y los enlaces públicos para compartir tienen cuotas documentadas de uso razonable. Un límite de solicitudes o cuota exige esperar al reinicio o actuar sobre la política, no ajustar la velocidad. Diagnostica la web con sesión iniciada según su propio mensaje.
- dosya no promete un plazo de finalización para un archivo o conexión concretos.

## Solución de problemas

**Una subida sigue En cola.** Revisa las filas activas y **Subidas simultáneas**. El espacio de trabajo puede imponer menos subidas simultáneas. Un elemento en espera aún no consume ancho de banda de subida.

**Está activa, pero apenas avanza.** Detén el tráfico que compite, mantén activo el dispositivo, prueba una ruta estable por cable y compara una muestra pequeña. Anota los bytes transferidos en un intervalo medido, no solo «va lento».

**Fallan todas las páginas y transferencias.** Revisa el estado del servicio y otra red si puedes. Anota los componentes afectados y la hora. No sigas reintentando acciones destructivas o de pago durante una incidencia.

**Solo van lentas las subidas.** Mide la capacidad de subida y revisa el resto del tráfico saliente. Las conexiones domésticas suelen ofrecer mucho menos ancho de banda de subida que de descarga.

**Solo afecta a un archivo grande.** Revisa el almacenamiento restante, el tamaño máximo de archivo del espacio de trabajo, la política de tipos y el mensaje de la fila. Consulta [Sube archivos grandes](/uploading/large-files) y [Recupera una subida fallida](/troubleshooting/failed-upload).

**Otra región parece más rápida en una prueba.** Es otro espacio de trabajo y otra prueba, no una migración ni garantía. Los archivos originales siguen en su ubicación fija. La variación normal de rutas puede afectar a una medición.

## Preguntas frecuentes

### ¿Cambiar la región de mi espacio de trabajo acelera una subida existente?

No. La ubicación del espacio de trabajo es fija: no mueve la transferencia existente. Uno nuevo es otro destino. dosya ya enruta las transferencias por el servidor perimetral más cercano, con independencia de dónde esté el almacenamiento.

### ¿Cómo distingo un problema de red de una incidencia del servicio?

Compara el estado del servicio, otra conexión o dispositivo y una transferencia pequeña. Si la incidencia coincide entre usuarios, apunta al servicio; si sigue a una red o cliente, apunta a algo local. Guarda la hora y el estado exactos para soporte.

### ¿Debo aumentar las subidas simultáneas?

Solo si queda capacidad en la conexión y el espacio de trabajo lo permite. Menos concurrencia suele ser más estable para un archivo grande. Más puede ayudar con muchos pequeños, pero también ralentizar cada uno.

## Guías relacionadas

- [Consulta el progreso de subida y los estados de transferencia](/uploading/progress-and-states)
- [Sube archivos grandes con almacenamiento disponible](/uploading/large-files)
- [Descarga uno o varios archivos](/uploading/download-files)
- [Recupera una subida fallida](/troubleshooting/failed-upload)
- [Consulta el uso de almacenamiento y los rechazos por cuota](/uploading/storage-usage)
