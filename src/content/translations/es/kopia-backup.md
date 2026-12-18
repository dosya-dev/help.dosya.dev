---
{
  "articleId": "hc-kopia-backup",
  "locale": "es",
  "revision": 1,
  "title": "Haz copias de seguridad con Kopia en dosya",
  "summary": "Crea un repositorio cifrado de Kopia en un espacio de trabajo de dosya a través de S3, toma instantáneas, verifícalas y restaura archivos.",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json and the existing guides s3-connect, nas-backup, duplicati y api-key-backup. Los comandos de Kopia siguen las opciones S3 propias de Kopia y no se ejecutaron contra producción. No se probó si una clave de Copia de seguridad puede completar una instantánea de Kopia.",
  "related": [
    "hc-restic-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "kopia",
    "kopia s3",
    "copia de seguridad con kopia en dosya",
    "kopia repository create s3",
    "restaurar con kopia",
    "mantenimiento de kopia",
    "copia de seguridad cifrada compatible con s3"
  ],
  "sourceRevision": 1,
  "sourceHash": "9c13f7e47a6a7fd05130eb7b5ec47640e6be6be4e5478a39f78c6baf2eb33772"
}
---
Kopia toma instantáneas cifradas y deduplicadas de tus carpetas, y funciona desde la línea de comandos o con la aplicación KopiaUI. dosya guarda el repositorio como archivos normales en un espacio de trabajo, al que se accede a través de nuestra pasarela S3. Kopia guarda la contraseña del repositorio y las políticas de instantáneas, y no podemos recuperar un repositorio cuya contraseña se haya perdido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="Cuatro paneles: crear credenciales S3, crear el repositorio de Kopia, tomar una instantánea y restaurarla en una carpeta de prueba." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopia se conecta a s3.dosya.dev con el espacio de trabajo como contenedor y un prefijo que guarda cada repositorio en su propia carpeta. <a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- En el espacio de trabajo de destino, abre **Integraciones → S3**. En **Ajustes de conexión**, copia el nombre del contenedor en minúsculas que empieza por `ws-`. Lleva al mismo espacio de trabajo que el ID que aparece junto a **Bucket**.
- Indica a Kopia el host `s3.dosya.dev` como punto de conexión. Kopia solo acepta un nombre de host, así que `api.dosya.dev/s3` no sirve aquí.
- Comprueba que el reloj del ordenador está en hora, porque las solicitudes firmadas fallan si se desajusta.
- No uses `--retention-mode` ni `--retention-period`. Requieren S3 Object Lock, que nuestra pasarela no ofrece.

## Qué permiso de clave usar

Kopia elimina objetos como parte de su trabajo habitual: su mantenimiento, que también lanza por su cuenta después de las instantáneas, borra los bloques de índice y de datos que ya no hacen falta. Una clave **Copia de seguridad** rechaza cualquier eliminación, así que usa **Acceso completo**, permitida solo para **Pasarela S3** y fijada al **Espacio de trabajo** de la copia.

## Pasos

1. Abre **Perfil → Claves API → Crear clave API**, elige **Acceso completo** y, en **Restricciones y caducidad**, elige **Solo los que elija**, **Pasarela S3** y el espacio de trabajo. Selecciona **Generar clave**.
2. Despliega la clave nueva, selecciona **Activar** junto a **Credenciales S3** y copia el **ID de clave de acceso** y la **Clave secreta de acceso** antes de cerrar el cuadro de diálogo.
3. Crea el repositorio, cambiando el contenedor y las credenciales por los tuyos:

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. Elige una contraseña para el repositorio cuando te la pida y guarda una copia fuera de este ordenador.
5. Toma una instantánea con `kopia snapshot create ~/Documents` y ejecuta `kopia snapshot verify` para volver a leerla.
6. Busca el ID de la instantánea con `kopia snapshot list ~/Documents`, restáurala con `kopia restore <snapshot-id> ~/kopia-restore-test` y abre algunos de los archivos.

En otro ordenador, usa `kopia repository connect s3` con las mismas opciones y la misma contraseña para acceder al repositorio.

## Conservación y almacenamiento

Kopia aplica su propia política de conservación, que se configura con `kopia policy set`. Cuando el mantenimiento elimina bloques, estos pasan a la papelera del espacio de trabajo y siguen contando para el almacenamiento hasta que se purgan: a los siete días si el propietario tiene el plan gratuito, o a los 30 días con un plan de pago. Algunos archivos pequeños de Kopia se reescriben a menudo, y cada reescritura guarda una copia anterior en el historial de versiones de ese archivo.

Deja la carpeta del repositorio en manos de Kopia. Mover, renombrar o eliminar sus archivos en dosya puede hacer que las instantáneas dejen de poder leerse. Si los comandos fallan con `SlowDown` o HTTP 429, haz una pausa y ejecuta menos tareas a la vez.

## Resultado esperado

`kopia snapshot list` muestra la instantánea, `kopia snapshot verify` termina sin errores y los archivos restaurados se abren. En Archivos, el repositorio aparece en `kopia/laptop` dentro del espacio de trabajo.

## Guías relacionadas

- [Haz copias de seguridad con restic en dosya](/integrations/restic-backup)
- [Conecta un cliente compatible con S3](/integrations/s3-connect)
- [Elige el permiso de lectura, subidas, copia de seguridad o acceso completo para una clave de API](/developers/api-key-scopes)
- [Entiende la conservación automática de la papelera](/files/trash-retention)
