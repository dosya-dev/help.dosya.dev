---
{
  "articleId": "hc-rclone-copy-vs-sync",
  "locale": "es",
  "revision": 1,
  "title": "Elige entre copy y sync de rclone",
  "summary": "Compara copy y sync de rclone, previsualiza las eliminaciones del destino, entiende las versiones y la retención de la papelera de dosya y comprueba la operación completada.",
  "category": "integrations",
  "articleSlug": "rclone-copy-vs-sync",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada el 14/10/2026: src/pages/developer/rclone.astro; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/methods/delete.subtree-authz.unit.test.ts; apps/api/src/lib/webdav/methods/delete.ancestor-lock.unit.test.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/api/src/lib/usage/plan-limits.ts; apps/cron/src/index.ts. Referencias oficiales: https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/webdav/; https://rclone.org/docs/. El historial rclone-copy del 11/10/2026 solo verifica la conservación con copy, no la eliminación remota con sync. Se conservó la ilustración precisa de copy y sync y se quitó la imagen promocional general. Ejemplos comprobados con archivos locales de forma segura, sin ejecutar sync en producción. Revisión local del repositorio. Comandos comprobados sin credenciales de producción.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "copy frente a sync de rclone",
    "simulación de rclone",
    "eliminación en el destino",
    "sincronización WebDAV",
    "versiones de archivos",
    "retención de la papelera",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7bbcabd45036e823c8d6f328c0e2f5d5d25726c9c871ea935d6f4e51de7ab0d3"
}
---
Elige `rclone copy` para conservar archivos que solo están en el destino. Usa `rclone sync` solo para que el destino refleje un origen completo y fiable. Ambos pueden sustituir un archivo modificado en la misma ruta relativa. Solo sync elimina además archivos del destino que faltan en el origen.

| Operación | Del dispositivo a dosya | De dosya al dispositivo |
| --- | --- | --- |
| `copy` | Añade o actualiza archivos elegidos en la nube; conserva los exclusivos de la nube | Añade o actualiza archivos locales; conserva los exclusivos del dispositivo |
| `sync` | Ajusta el destino de la nube al origen, incluidas eliminaciones | Ajusta el destino local al origen de la nube, incluidas eliminaciones |

El origen es la **primera** ruta y el destino, la **segunda**. Son operaciones en un solo sentido, no una sincronización bidireccional. Consulta las referencias oficiales de [copy](https://rclone.org/commands/rclone_copy/) y [sync](https://rclone.org/commands/rclone_sync/).

<figure class="help-screenshot"><a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp"><img src="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp" alt="Flujo de «Elige entre copy y sync de rclone»: compara los comandos. Elige copy para conservar archivos extra del destino o sync para una copia exacta. El comando elegido tiene el efecto de eliminación previsto." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Flujo de «Elige entre copy y sync de rclone»: compara los comandos. Elige copy para conservar archivos extra del destino o sync para una copia exacta. El comando elegido tiene el efecto de eliminación previsto. <a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Configura una conexión remota funcional antes de elegir la operación

Ejecuta `rclone version` tras instalar desde [descargas de rclone](https://rclone.org/downloads/). Para WebDAV de dosya, crea una clave en [**Perfil → Claves API**](https://app.dosya.dev/profile/api) y permite **WebDAV** en sus restricciones de protocolo. Elige **Acceso completo** para un destino remoto que quieras replicar: eliminar requiere ese ámbito. Tu pertenencia aún debe permitir subir, crear carpetas y las eliminaciones correspondientes. Una clave de solo lectura basta para descargar un origen de nube a tu dispositivo.

Copia la URL de **Integraciones → WebDAV → Punto de conexión y credenciales** para el espacio de trabajo previsto. En `rclone config`, crea `dosya-webdav` con Storage `webdav`, Vendor `other`, la URL HTTPS completa, el correo del propietario de la clave en User y la clave de API completa en la entrada oculta Password. Deja vacío el token Bearer y conserva la conexión remota. La [referencia WebDAV](https://rclone.org/webdav/) documenta las opciones. No incluyas la configuración privada en diagnósticos compartidos.

```sh
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
```

Los montajes normales muestran seis colecciones. Usa **All** para el árbol real donde puedes escribir. Una clave limitada a una carpeta muestra directamente sus hijos: quita el prefijo `All/` y usa la ruta relativa del hijo. Limita la réplica a una subcarpeta específica, no a la raíz de conexión, vista inteligente ni espacio de trabajo con archivos ajenos. Los archivos ocultos o inaccesibles pueden dejar incompleta la lista de origen. Confirma que contiene todo lo que debe conservar el destino.

## Pasos: previsualiza una muestra sin riesgo

Usa una carpeta local `sample-source` preparada para la prueba y un destino aparte `rclone-checks`. El contenido de la carpeta de origen pasa al destino sin añadir un nivel con el nombre de la carpeta de origen.

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
rclone sync ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Revisa las rutas y todas las eliminaciones previstas. Una simulación puede mostrar totales previstos, pero no ha copiado ni eliminado nada de forma permanente. Si debe conservarse un archivo exclusivo del destino remoto, el segundo plan no sirve para esa carpeta. Pon entre comillas rutas con espacios y comprueba el directorio actual del terminal antes de usar rutas relativas.

Un origen local vacío o incorrecto es especialmente peligroso al replicar: puede marcar archivos del destino como innecesarios. Los filtros cambian la selección y `--delete-excluded` permite que sync borre también elementos excluidos del destino. No lo añadas para resolver una diferencia que no entiendas. rclone suele evitar eliminar del destino tras errores. `--ignore-errors` cambia esa protección. Consulta [rclone sync](https://rclone.org/commands/rclone_sync/).

## Ejecuta copy o autoriza tú expresamente la réplica

Para la prueba que añade archivos:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
```

Tras revisar la previsualización exacta de sync y confirmar que puede borrarse cada elemento exclusivo del destino, ejecuta:

```sh
rclone sync ./sample-source dosya-webdav:All/rclone-checks --progress
```

El segundo comando elimina de verdad. Esta guía no lo ejecuta por ti. Las capturas verificadas de dosya prueban una muestra **copy** correcta y la conservación de un archivo exclusivo del destino remoto. No muestran una eliminación completada con sync. Estos ejemplos siguen el contrato oficial y el comportamiento de eliminación revisado en el código de dosya.

Invertir las rutas convierte la carpeta local en destino. Por ejemplo, `rclone sync dosya-webdav:All/rclone-checks ./sample-download` puede borrar archivos exclusivos del dispositivo en `sample-download`. La papelera de dosya no recupera archivos borrados solo del ordenador. Guarda una copia de seguridad local independiente antes de sincronizar en ese sentido.

## Qué significan la sustitución y la eliminación en dosya

Si rclone envía contenido distinto a un nombre de archivo activo idéntico en la misma carpeta real de nube, WebDAV escribe una **versión nueva del archivo existente**, conservando su identidad. `copy` no significa «nunca sobrescribir». Con Vendor `other`, las comparaciones de metadatos y hashes son limitadas. Los archivos que decide reenviar pueden generar más versiones.

El máximo del historial es **10 versiones** por defecto. Un valor configurado no positivo desactiva ese límite. Las versiones antiguas de propietarios del plan gratuito pueden depurarse tras **7 días**, conservando la más reciente. El límite de cantidad también se aplica a espacios de trabajo de pago: el historial no garantiza una reversión ilimitada. Los bytes del original y de las versiones conservadas ocupan almacenamiento.

Un DELETE de WebDAV envía el archivo a la papelera y revoca sus enlaces para compartir. Borrar una carpeta envía toda su rama. Los permisos dependen de si eres propietario de cada elemento afectado. Un archivo, antecesor o copia de seguridad bloqueados pueden impedirlo incluso con clave de acceso completo. Los archivos en la papelera ocupan almacenamiento hasta la eliminación definitiva.

Restaura el contenido de nube eliminado que aún sea recuperable desde **Trash** antes de que venza el plazo de retención. El plazo de eliminación automática es de **7 días** para propietarios de espacios de trabajo con plan efectivo gratuito y **30 días** para los demás. Depende del plan efectivo del propietario, no de la suscripción del operador de rclone. La eliminación definitiva borra irreversiblemente datos y versiones conservadas. No des por hecho que restaurar reactiva enlaces revocados.

## Comprueba la finalización sin fiarte de la barra de progreso

```sh
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone check ./sample-source dosya-webdav:All/rclone-checks --download --one-way
```

Guarda el código de salida del comando de transferencia antes de listar: `echo $?` en un intérprete POSIX o `$LASTEXITCODE` en PowerShell. **0** indica que no quedan errores, pero no prueba que haya habido transferencia. Revisa los códigos de salida distintos de cero y los errores según la [lista de códigos de rclone](https://rclone.org/docs/#exit-code).

`check --download --one-way` compara el contenido de origen con los bytes descargados del destino sin modificar archivos, permitiendo extras exclusivos del destino tras copy. Después de sync, omite `--one-way` para detectar también diferencias en ambos lados. Consulta [rclone check](https://rclone.org/commands/rclone_check/). Revisa la carpeta de dosya en **Archivos**. Si querías eliminar, revisa además **Trash** y la lista de archivos activos restantes.

Estas comprobaciones vuelven a leer bytes de nube y consumen transferencia de salida. Siguen aplicándose el almacenamiento del espacio de trabajo, restricciones de subida, concurrencia de clave/rol y cuotas diarias de transferencia de salida. Ante HTTP **429**, sigue la indicación de reintento del servidor si la hay e investiga el límite aplicable en vez de repetir de inmediato.

## Recupera una réplica rechazada o parcial

- **API key scope must be 'full' to delete** indica un ámbito insuficiente. **Delete not allowed** indica un rechazo por rol o propiedad. Subir correctamente no prueba que puedas borrar todo el destino.
- **Locked** (423) requiere resolver el bloqueo del archivo o antecesor correspondiente. Repetir comandos no lo evita.
- Algunas transferencias pueden completarse antes de un fallo posterior. Revisa el destino activo, la papelera y las versiones antes de reintentar. Un código de salida distinto de cero no revierte subidas correctas.
- Si enviaste archivos equivocados a la papelera, detén el trabajo, restaura cuanto antes los elementos recuperables y comprueba aparte las versiones sustituidas. Si dañaste el destino local, recupéralo desde tu copia de seguridad local.

Usa copy por defecto si el destino contiene archivos creados de forma independiente. Usa una carpeta específica para replicar y vuelve a revisar la simulación siempre que cambien la selección de origen o el destino.

## Resultado esperado

copy conserva los elementos exclusivos del destino. sync, tras tu autorización expresa, los elimina del destino seleccionado. Comprueba sustituciones y eliminaciones por separado. Un resumen de transferencia correcta no prueba que exista una vía completa de recuperación.

## Guías relacionadas

- [Configura y prueba rclone](/integrations/rclone)
- [Descarga archivos con rclone](/integrations/rclone-download)
