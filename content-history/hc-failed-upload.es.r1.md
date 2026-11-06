---
{
  "articleId": "hc-failed-upload",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un fallo de subida",
  "summary": "Lee el error de la subida y reintenta si conservas el archivo original, o usa Reanudar tras recargar y comprueba la copia completada.",
  "category": "troubleshooting",
  "articleSlug": "failed-upload",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Aplicación web actual de Chrome verificada con API/D1/R2 aislados el 11/10/2026. Se interrumpió un PUT real para provocar Network error, se restauró la conexión y se reintentó. Se recargó durante otro PUT retenido, se rechazó un archivo distinto y se usó Resume con el original. Las dos muestras descargadas de 49 bytes coincidieron con sus originales. Capturas locales reales muestran cola, Resume del panel y transferencias completas. La recuperación multiparte, todos los navegadores, rechazos del espacio de trabajo y comportamiento en producción se revisaron en el código, sin probarlos manualmente.",
  "related": [
    "hc-upload-files",
    "hc-file-request"
  ],
  "keywords": [
    "subida fallida",
    "subida atascada",
    "reintentar",
    "reanudar",
    "interrumpido",
    "recargar",
    "archivo original",
    "conexión",
    "cuota",
    "permiso"
  ],
  "sourceRevision": 1,
  "sourceHash": "4fb779a1532805e0d0b1638a36350938e35e742ca485deeecdd0ad221b7200f7"
}
---
Lee el mensaje del elemento fallido en **Subidas → Cola de subida**. Corrige la causa y selecciona **Reintentar** mientras la pestaña conserve el archivo original. Si la subida se interrumpió al recargar, usa **Reanudar** en la lista inferior derecha y vuelve a elegir el original. Comprueba la copia completada en destino antes de borrar el original.

## Antes de empezar

- Conserva el archivo original en tu dispositivo. Una entrada en cola o una barra de progreso no demuestra que se completara la copia en la nube.
- Anota error exacto, hora aproximada, nombre de archivo y espacio de trabajo/carpeta previstos. Si el error de la cola está cortado, pasa el puntero para leerlo completo.
- Comprueba el espacio de trabajo y **Opciones de subida → Carpeta**. Una entrada ya en cola conserva su destino: cambiar la carpeta afecta a nuevas subidas.
- Estos pasos son para subidas habituales con sesión iniciada. Las [solicitudes de archivos](/sharing/file-request) anónimas tienen sus propias reglas de caducidad, tipo, tamaño y cantidad.
- Mantén la pestaña abierta y el ordenador activo durante la prueba. No cierres la página solo para actualizar un progreso atascado: podría exigir elegir de nuevo el archivo original.

## Pasos: diagnostica una subida fallida o atascada

1. **Abre Subidas en la barra lateral.** Localiza la fila en **Cola de subida**. Una fila con error indica la causa y muestra **Reintentar**. La lista inferior derecha también tiene progreso y acciones; amplíala con su flecha si hace falta.
2. **Distingue En cola, Error e Interrumpido.** **En cola** puede indicar que otra subida ocupa las plazas de transferencia. Una transferencia activa muestra bytes o porcentaje. **Error** exige corregir su causa. **Interrumpido** en la lista inferior derecha indica que la pestaña necesita de nuevo el archivo original.
3. **Comprueba conexión y cuenta.** Recupera la conexión e inicia sesión si se pide. Si fallan todas las pruebas pequeñas, consulta también el [estado del servicio](https://status.dosya.dev). Un único fallo no demuestra una caída del servicio.
4. **Revisa el rechazo antes de reintentar.** Si falla un permiso o el acceso a una carpeta, pide al propietario del espacio de trabajo que confirme tu permiso de subida y el destino. Si hay un límite de almacenamiento, tamaño o tipo, resuelve antes el límite indicado. Reintentar no cambia roles ni cuotas.
5. **Evita intentos duplicados.** Conserva la fila fallida hasta entender su destino y resultado. No añadas el mismo archivo grande repetidamente si otro intento aún puede estar transfiriéndose.

<figure class="help-screenshot">
  <a href="/screenshots/upload-error-retry-2026-10-11.webp">
    <img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Página Upload files con Network error para recovery-example.txt, Retry en Upload queue y Retry all failed." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>La muestra falló con <strong>Network error</strong>. Lee la causa en <strong>Cola de subida</strong> y usa <strong>Reintentar</strong> en su fila tras recuperar la conexión. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: reintenta en la pestaña actual

1. **Resuelve la causa.** Si se cortó la red, reconecta primero. Si el espacio de trabajo rechazó la subida, resuelve el problema de permisos o política antes de repetir.
2. **Selecciona Reintentar en la fila.** Usa **Reintentar** junto al nombre en **Cola de subida** o la flecha circular de **Reintentar** en la lista inferior derecha.
3. **Usa Reintentar los fallidos solo si procede.** Reintenta elementos cuyos originales sigan en esta pestaña. Las filas fallidas conservadas tras recargar pasan a **Interrumpido** para usar **Reanudar** y elegir sus originales.
4. **Espera a Listo.** Comprueba el destino previsto con **Ver archivo** o **Ir a la ubicación** en la fila completada. Abre tu copia completada y confirma que sea la versión esperada.

Si **Reintentar** individual está desactivado, la pestaña ya no tiene el archivo original. Su aviso indica que debes volver a añadirlo. También puedes usar **Reintentar los fallidos** para pasar las filas con error conservadas a **Interrumpido** en el panel y seguir los pasos de **Reanudar**. La etiqueta **Reintentar** del menú contextual no demuestra que el original siga disponible.

## Pasos: reanuda tras recargar

1. **Busca Interrumpido en la lista inferior derecha.** Recargar conserva entradas recientes, pero no los objetos File del archivo en memoria. La página **Cola de subida** puede mostrar una fila neutra; la lista inferior derecha ofrece **Reanudar**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Página de subidas tras recargar: resume-example.txt con Interrupted y Resume en la lista inferior derecha." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Busca <strong>Interrumpido → Reanudar</strong> en la <strong>lista de subidas inferior derecha</strong>. La cola principal no ofrece ese selector del archivo original. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

2. **Selecciona Reanudar.** Elige el archivo original del dispositivo en el selector del sistema operativo.
3. **Revisa las diferencias antes de seguir.** El nombre y tamaño deben coincidir con la entrada. Si no, aparece **Ese archivo no coincide: el nombre o el tamaño son distintos.** Elige el original correcto; no renombres otro archivo para pasar la comprobación.
4. **Deja que termine.** Una subida pequeña de una sola solicitud reinicia la transferencia. Una subida multiparte con sesión guardada válida puede reutilizar partes registradas en el servidor. **Reanudar** no garantiza que siga siendo válida cualquier sesión interrumpida.
5. **Comprueba la copia completada.** Busca **Listo** y usa **Ver archivo** o **Ir a la ubicación**. Para trabajos importantes, compara tu copia de destino con el original antes de eliminarlo.

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Dos subidas de archivos de prueba completadas en Upload queue, con Done, View file y Go to location." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Ambas transferencias de prueba muestran <strong>Listo</strong>. <strong>Ver archivo</strong> e <strong>Ir a la ubicación</strong> permiten verificar el resultado en el destino previsto. <a href="/screenshots/upload-recovered-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Una subida que admite reintento termina al corregir la causa o muestra un error más concreto. Una subida interrumpida puede continuar al elegir de nuevo el original, siempre que sesión y destino sigan siendo válidos. El archivo completado aparece en el espacio de trabajo y carpeta correctos.

Comprueba el destino real al completarse. Un progreso del 100 %, una entrada en cola o descartar un error no demuestra que estén disponibles allí el archivo y la versión correctos.

## Límites y acciones que requieren cuidado

- **Reanudar comprueba nombre y tamaño, no identidad.** Otro archivo de igual nombre y tamaño puede superar la comprobación. Elige el original real y evita uno editado durante la recuperación.
- Las entradas recientes se guardan en este navegador. Su almacenamiento puede no estar disponible o borrarse, y solo se conserva lo más reciente. Cerrar sesión borra el estado de subidas. Otro navegador no puede reanudar desde esta lista.
- **Quitar completadas** en la cola y **Borrar** en el panel también descartan entradas fallidas o canceladas. No resuelven la causa ni demuestran éxito. Conserva el mensaje hasta anotar lo necesario.
- **Cancelar** termina esa transferencia. Es distinto de una entrada **Interrumpido** recuperable: si la cancelaste y aún necesitas el archivo, inicia otra subida.
- Una sesión multiparte guardada puede caducar o rechazarse después. No prometas recuperarla si cambia el original, se retiran permisos o desaparece el destino.
- La subida habitual es independiente del cifrado en el dispositivo de Vault. Estos controles no convierten un archivo en contenido de Vault.

## Solución de problemas

**Reintentar devuelve el mismo error.** La causa puede seguir vigente. Revisa el mensaje, el espacio de trabajo, la carpeta, el rol y la política de almacenamiento o archivos. Repetir clics no evita el rechazo.

**El progreso parece atascado.** Comprueba bytes, conexión y plazas de transferencia activas. Un elemento en cola puede esperar a otra subida. Mantén la pestaña abierta; resuelta cualquier restricción, prueba un archivo pequeño sin datos sensibles en el mismo destino.

**Falta Reanudar.** Amplía la lista inferior derecha. Si tras recargar la fila indica **Error**, usa **Reintentar los fallidos** para habilitar la selección del original. Si se borró, canceló o es de una cuenta anterior, añade el original desde **Subidas** tras comprobar si hay una copia completada en destino.

**Coinciden nombre y tamaño del archivo, pero cambió el contenido.** No tomes esa comprobación como prueba. Usa un original sin modificar si lo tienes. Si no puedes identificarlo, conserva las versiones disponibles y pide ayuda privada antes de confiar en una recuperación parcial.

**Una solicitud de archivos rechaza el mismo archivo.** Revisa sus reglas y contacta con su propietario. Las subidas con sesión en el espacio de trabajo y las solicitudes a destinatarios tienen restricciones distintas.

**Funciona una muestra pequeña, pero falla el original.** Indica esa diferencia, error exacto, tamaño y tipo aproximados del archivo, versiones del navegador/sistema, hora y destino. Empieza por [soporte privado](https://app.dosya.dev/support) o [contacta con soporte](https://dosya.dev/contact/) si no puedes iniciar sesión. No incluyas contraseñas, claves, enlaces privados para compartir ni el original en preguntas públicas.

## Preguntas frecuentes

### ¿Recargar reanuda automáticamente la subida?

No. Al recargar se pierde el archivo original en memoria. Un elemento activo pasa a **Interrumpido** y necesita **Reanudar** con el original.

### ¿Debo volver a elegir todos los archivos fallidos?

No. **Reintentar** funciona si la pestaña conserva su objeto File. Tras recargar, hay que volver a elegirlo para transferir de nuevo ese archivo.

### ¿Quitar completadas elimina los archivos de la nube?

No. Descarta entradas de la cola. Eliminar archivos de la nube es otra acción en **Archivos**.

### ¿Puedo borrar el original cuando la barra llegue al 100 %?

Consérvalo hasta que la cola indique que terminó y hayas comprobado la copia de destino y la versión esperada.

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Recibe archivos de clientes con una solicitud de archivos](/sharing/file-request)
- [Por qué fallan las subidas grandes](https://dosya.dev/blog/why-large-uploads-fail)
