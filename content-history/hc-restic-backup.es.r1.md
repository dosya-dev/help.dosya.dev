---
{
  "articleId": "hc-restic-backup",
  "locale": "es",
  "revision": 1,
  "title": "Haz copias de seguridad con restic en dosya",
  "summary": "Crea un repositorio cifrado de restic en un espacio de trabajo de dosya a través de S3, ejecuta copias, comprueba el repositorio y restaura archivos.",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json and the existing guides s3-connect, nas-backup, duplicati y api-key-backup. Los comandos de restic siguen las opciones S3 propias de restic y no se ejecutaron contra producción. No se probó si una clave de Copia de seguridad puede completar una copia de restic.",
  "related": [
    "hc-kopia-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "restic",
    "restic s3",
    "copia de seguridad con restic en dosya",
    "repositorio de restic",
    "restic init con endpoint s3",
    "restaurar con restic",
    "copia de seguridad cifrada compatible con s3"
  ],
  "sourceRevision": 1,
  "sourceHash": "b4bbbb44e0b0b55fbe686b0ec9295bc92f5b51571761191c728f783fa7fe1529"
}
---
restic es un programa de copias de seguridad para la línea de comandos que cifra tus datos antes de que salgan del ordenador. dosya guarda el repositorio como archivos normales en un espacio de trabajo, al que se accede a través de nuestra pasarela S3. restic guarda la contraseña, las instantáneas y las reglas de conservación, así que guarda bien esa contraseña: sin ella no podemos abrir el repositorio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="Cuatro paneles: crear credenciales S3, definir las variables de entorno de restic, ejecutar una copia y restaurar una carpeta de prueba." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>restic se comunica con s3.dosya.dev, con el espacio de trabajo como contenedor y la carpeta que elijas como repositorio. <a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- En dosya, abre **Integraciones → S3** en el espacio de trabajo de destino. En **Ajustes de conexión**, copia el nombre del contenedor en minúsculas que empieza por `ws-`. Abre el mismo espacio de trabajo que el ID que aparece junto a **Bucket**.
- Usa el punto de conexión `s3.dosya.dev`, no `api.dosya.dev/s3`. restic interpreta la primera parte de la ruta como el contenedor, así que la forma con `/s3` se tomaría como un contenedor llamado `s3`.
- Comprueba que el reloj del ordenador está en hora. Un desfase de varios minutos hace que fallen todas las solicitudes firmadas.

## Qué permiso de clave usar

restic elimina archivos durante su trabajo normal. Borra sus propios archivos de bloqueo después de cada comando, y `forget --prune` elimina los datos que ninguna instantánea necesita. Una clave **Copia de seguridad** no puede eliminar nada, así que elige **Acceso completo** y limítala: permite solo **Pasarela S3** y fija el **Espacio de trabajo** de destino.

## Pasos

1. Abre **Perfil → Claves API → Crear clave API**, elige **Acceso completo** y, en **Restricciones y caducidad**, selecciona **Solo los que elija**, **Pasarela S3** y tu espacio de trabajo. Selecciona **Generar clave**.
2. Despliega la fila de la clave, selecciona **Activar** junto a **Credenciales S3** y guarda el **ID de clave de acceso** y la **Clave secreta de acceso**. La clave secreta solo se muestra una vez.
3. En un terminal, define los datos de conexión. Cambia el contenedor y la carpeta por los tuyos:

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. Crea el repositorio con `restic -o s3.bucket-lookup=path init`. Elige una contraseña cuando te la pida y guárdala fuera de este ordenador.
5. Haz una copia de una carpeta con `restic -o s3.bucket-lookup=path backup ~/Documents` y ejecuta `restic -o s3.bucket-lookup=path check` para confirmar que el repositorio se puede leer.
6. Restaura en una carpeta vacía con `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test` y abre algunos de los archivos restaurados.

## Conservación y almacenamiento

Para ir eliminando instantáneas antiguas, ejecuta por ejemplo `restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune`. Los archivos que borra restic van a la papelera del espacio de trabajo y siguen contando para el almacenamiento hasta que se eliminan definitivamente, a los siete días con el plan gratuito o a los 30 días con un plan de pago. Deja margen para ello.

Deja que restic gestione el repositorio. Renombrar, mover o eliminar archivos dentro de la carpeta del repositorio en dosya puede estropearlo. Si una ejecución falla con `SlowDown` o un estado 429, espera y vuelve a intentarlo con menos tareas en paralelo.

## Resultado esperado

`restic snapshots` muestra tu copia, `restic check` no informa de errores y los archivos restaurados se abren con normalidad. La carpeta del repositorio aparece en `restic/laptop` dentro del espacio de trabajo en Archivos.

## Guías relacionadas

- [Haz copias de seguridad con Kopia en dosya](/integrations/kopia-backup)
- [Conecta un cliente compatible con S3](/integrations/s3-connect)
- [Elige el permiso de lectura, subidas, copia de seguridad o acceso completo para una clave de API](/developers/api-key-scopes)
- [Entiende la conservación automática de la papelera](/files/trash-retention)
