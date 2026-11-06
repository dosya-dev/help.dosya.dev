---
{
  "articleId": "hc-rclone-sync-dry-run",
  "locale": "es",
  "revision": 1,
  "title": "Simula una sincronización con rclone",
  "summary": "Previsualiza una réplica unidireccional con rclone sync --dry-run. Revisa las transferencias y eliminaciones previstas antes de ejecutar el comando real.",
  "category": "integrations",
  "articleSlug": "rclone-sync-dry-run",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026 con apps/web/src/pages/integrations/rclone.tsx; apps/web/src/lib/integrations.ts; src/pages/developer/rclone.astro; apps/help/src/content/articles/rclone-copy-vs-sync.md; apps/api/src/lib/webdav/methods/delete.ts; y packages/prod-smoke/src/rclone-config.ts. Se revisaron la configuración nativa, la alternativa S3 y los ejemplos de simulación. No se ejecutó ninguna sincronización en producción.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "simular sincronización rclone",
    "previsualizar réplica de almacenamiento en la nube",
    "plan de eliminación rclone",
    "conexión remota rclone de dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "38b3a4413425f4c3353aae3dbe432da6bfc656bf5eeb56f57e26e00fb4f38029"
}
---
`rclone sync` iguala la segunda ruta a la primera. Puede eliminar archivos que solo existen en el destino. Confirma siempre el sentido y previsualiza el par exacto. `--dry-run` pide a rclone informar del trabajo previsto sin copiar, sustituir ni eliminar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" alt="Cuatro pasos para comprobar la réplica rclone: elige el proveedor dosya integrado o la alternativa S3, guarda ambos árboles, revisa la simulación sync y aprueba el comando real aparte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Configura el adaptador disponible en tu compilación de rclone, guarda ambas listas y aprueba cada eliminación prevista antes de quitar <code>--dry-run</code>. <a class="workflow-map-full" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Configura rclone sin una versión derivada

Las versiones actuales de rclone incluyen el adaptador de dosya. No instales una versión derivada específica de dosya. Ejecuta el comando de configuración estándar:

```sh
rclone config
```

Crea una clave de API con los permisos para el sentido elegido. Un destino en la nube con subidas y eliminaciones necesita **Acceso completo** y los permisos correspondientes del rol del espacio de trabajo. Un origen en la nube solo para descargar en local puede usar **Solo lectura**. No expongas la clave en el historial de consola ni en registros compartidos.

Crea una conexión remota llamada `dosya` y elige **dosya** en la lista de proveedores de almacenamiento. Introduce el ID del espacio de trabajo y la clave de API deseados cuando se pidan. Confirma la conexión nativa antes de planear una réplica:

```sh
rclone lsf dosya:
```

Si **dosya** no está en la lista, actualiza rclone o configura el adaptador S3 estándar como alternativa, según la [documentación rclone de dosya](https://dosya.dev/developer/rclone/):

```sh
rclone config create dosya s3 \
  provider=Other \
  access_key_id=dos_your_access_key \
  secret_access_key=your_secret_access_key \
  endpoint=https://api.dosya.dev/s3 \
  region=us-east-1

rclone lsf dosya:WORKSPACE_ID
```

Los demás comandos usan la ruta nativa `dosya:/mirror-check`. Con la alternativa S3, usa `dosya:WORKSPACE_ID/mirror-check`: el ID del espacio de trabajo es el contenedor.

## Pasos

1. Ejecuta `rclone config`, elige el proveedor **dosya** integrado y confirma que `rclone lsf dosya:` funciona. Si no aparece el proveedor, configura la alternativa S3 y lista `dosya:WORKSPACE_ID`.
2. Crea un origen local pequeño y conocido, como `./sample-source`, y un destino en la nube aislado, como `dosya:/mirror-check`. Haz una copia de seguridad de lo que ya contenga.
3. Lista el origen local y el destino `dosya:` de forma recursiva y guarda la salida:

   ```sh
   rclone lsf ./sample-source --recursive
   rclone lsf dosya:/mirror-check --recursive
   ```

4. Ejecuta la previsualización con líneas de operaciones detalladas:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --dry-run --progress -vv
   ```

5. Revisa cada ruta marcada para copiar, sustituir o eliminar. **Skipped copy as --dry-run is set** confirma la simulación. Si debe conservarse un archivo que solo está en el destino, detente y usa `rclone copy` o muévelo fuera de la réplica.
6. Repite la previsualización si cambias filtros, contenido de origen, directorio actual o destino. Solo tras esa segunda revisión, ejecuta el comando real quitando tú mismo `--dry-run`:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --progress -vv
   ```

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Integración rclone de dosya: proveedor dosya integrado, campos de configuración de conexión remota, alternativa S3 y comandos de ejemplo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Las versiones actuales de rclone incluyen el proveedor nativo <code>dosya:</code>. La pasarela S3 sigue disponible si una compilación anterior no lo muestra. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas de eliminación y recuperación

Un origen vacío o equivocado hace que todas las entradas de destino puedan eliminarse. Los filtros redefinen el conjunto replicado. `--delete-excluded` permite eliminar contenido de destino excluido. rclone normalmente evita eliminar en destino tras errores de transferencia. `--ignore-errors` relaja esa protección. No añadas ninguna opción para sortear un plan que no entiendas.

Invertir las rutas cambia el riesgo. Este comando iguala una carpeta local a dosya y puede eliminar archivos que solo estén en local:

```sh
rclone sync dosya:/mirror-check ./sample-download --dry-run --progress -vv
```

dosya no puede restaurar datos borrados solo de tu ordenador. Conserva una copia de seguridad local independiente antes de aprobar ese sentido. Una sincronización real al destino nativo `dosya:` elimina cada elemento dos veces: la primera solicitud lo mueve a la papelera de dosya y la segunda lo depura definitivamente para liberar almacenamiento. La papelera no puede recuperar elementos que solo estaban en destino y este adaptador eliminó. Conserva una copia independiente antes de aprobar el comando real.

La simulación es reversible porque no escribe nada. El comando real no es transaccional: pueden completarse transferencias antes de un error posterior. Reintentar no revierte los cambios anteriores.

## Verifica la ejecución real

Guarda el código de salida del comando, lista otra vez el destino y compara bytes sin modificar ninguno de los dos lados:

```sh
echo $?
rclone lsf dosya:/mirror-check --recursive
rclone check ./sample-source dosya:/mirror-check --download
```

El código de salida `0` indica que el comando no notificó errores pendientes. No prueba que se transfirieran archivos. Un resultado distinto de cero puede dejar trabajo completado. Examina la carpeta de dosya y compárala con la lista previa antes de reintentar. Las eliminaciones del adaptador nativo ya se depuraron de la papelera.

## Resultado esperado

La simulación muestra el plan exacto de réplica unidireccional sin cambiar ningún árbol. Si después se ejecuta la sincronización real aprobada, el destino coincide con el origen, incluida la eliminación intencionada de entradas exclusivas del destino, y `rclone check` no encuentra diferencias de contenido.

## Guías relacionadas

- [Copia con rclone](/integrations/rclone)
- [Descarga con rclone](/integrations/rclone-download)
