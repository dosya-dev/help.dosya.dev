---
{
  "articleId": "hc-nas-backup",
  "locale": "es",
  "revision": 1,
  "title": "Hacer una copia de un NAS Synology, QNAP o ASUSTOR",
  "summary": "Conecta la app de copias de tu NAS a dosya con credenciales S3, configura sus ajustes y prueba una restauración.",
  "category": "integrations",
  "articleSlug": "nas-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción española cotejada el 08/11/2026 con la revisión 1 en inglés, el glosario es-ES y las etiquetas traducidas del producto. La versión inglesa detalla las fuentes y los límites de la comprobación. No se probó este procedimiento en un dispositivo físico ni en una cuenta real.",
  "related": [
    "hc-s3-connect",
    "hc-api-key",
    "hc-duplicati",
    "hc-trash-retention"
  ],
  "keywords": [
    "hacer una copia de un nas synology, qnap o asustor"
  ],
  "sourceRevision": 1,
  "sourceHash": "09ff1b6556424559a32c5c8f71255dcc7fb3307f882c86f49859ebe3a739458b"
}
---
La app de copias de seguridad de tu NAS puede enviar archivos a dosya según un horario. Usa Hyper Backup en Synology, Hybrid Backup Sync 3 en QNAP o Cloud Backup Center en ASUSTOR. Cada app controla sus propias tareas y restauraciones.

## Pasos: prepara el destino y las credenciales

Instala o actualiza la app de copias de seguridad del NAS. Sincroniza el reloj del NAS con un servidor horario: una hora incorrecta puede impedir la autenticación S3. Elige un espacio de trabajo con sitio para los archivos, las versiones conservadas y los datos eliminados de las copias.

1. En dosya, elige el espacio de destino y abre **Integraciones → S3**. Copia **Bucket**, que es el ID del espacio y no su nombre visible.
2. Abre **Perfil → Claves API → Crear clave API**. Pon a la clave un nombre para este NAS y elige **Acceso completo**. La app debe poder subir, verificar, restaurar y eliminar datos antiguos.
3. Abre **Restricciones y caducidad**. En **Protocolos**, elige **Solo los que elija** y **Pasarela S3**. En **Espacio de trabajo**, elige el destino. Comprueba que la caducidad o las horas activas permitan ejecutar la tarea.
4. Elige **Generar clave**. Despliega la fila de la clave nueva y elige **Activar** junto a **Credenciales S3**.
5. Guarda **ID de clave de acceso** y **Clave secreta de acceso**. El secreto solo aparece al generarlo. Estas son las credenciales del formulario S3 del NAS; la clave API `dos_…` es distinta.

Usa el espacio existente como bucket. La app del NAS no puede crear un espacio de trabajo de dosya creando un bucket. Tu función debe permitir el acceso S3 y las operaciones de archivo necesarias.

## Synology: Hyper Backup

Instala Hyper Backup desde **Package Center** en DSM 7. En Hyper Backup, elige **+ → Data backup task**, después **S3 Storage** y **Next → Create backup task**.

| Campo | Valor |
| --- | --- |
| S3 Server | **Custom Server URL** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Request style | **Path Style** |
| Access key / Secret key | Credenciales S3 generadas |
| Bucket name | ID de tu espacio de trabajo en la lista |
| Directory | Carpeta propia, como `HyperBackup` |

1. Elige las carpetas compartidas y, si procede, los ajustes compatibles de las aplicaciones que quieras copiar.
2. En **Backup Settings**, fija el horario y la comprobación de integridad. Si activas **Enable client-side encryption**, guarda la contraseña y el archivo de clave descargado fuera del NAS. Decide el cifrado y la compresión antes de crear la tarea, ya que no pueden cambiarse después.
3. En **Rotation Settings**, activa la rotación y elige una norma como **Smart Recycle**. Ajusta el número de versiones al almacenamiento disponible.
4. Si pregunta si quieres copiar ahora, elige **No**. En los ajustes de la tarea, cambia **Multipart Upload Part Size** a **64 MB** antes de elegir **Back up now**. Las partes predeterminadas de 512 MB son demasiado grandes para esta conexión.

Después de la primera copia, abre **Backup Explorer** con la lupa de la tarea. Elige una versión y restaura algunos archivos con **Copy to** o **Download**. Para carpetas completas, usa **Restore → Data** y elige un destino separado para la primera prueba.

En un NAS de sustitución, elige **Restore → Data → Restore from existing repositories**, introduce los mismos datos S3 y elige la carpeta de copia. Si usaste cifrado, necesitarás la contraseña o el archivo de clave.

## QNAP: Hybrid Backup Sync 3

Instala HBS 3 desde **App Center**. Abre **Storage Spaces → Create → Amazon S3 & S3 Compatible**.

| Campo | Valor |
| --- | --- |
| Name | `dosya` |
| Service provider | **S3 Compatible** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Region | `us-east-1` |
| Access key / Secret key | Credenciales S3 generadas |
| Use SSL connection | Activado |
| Validate SSL certificate | Activado |
| Use a proxy server | Desactivado, salvo que tu red lo necesite |

1. Elige **Create** y después **Backup & Restore → Create → New backup job**.
2. Elige las carpetas de origen, el espacio de almacenamiento **dosya**, el ID del espacio como bucket y una carpeta propia como `HBS3`.
3. Configura **Scheduler** y **Version Management**. Activa la gestión de versiones y decide cuántas conservar.
4. En **Methods**, activa **Use QuDedup** y **Use data compression**. En **Policies**, activa **Use client-side encryption** si lo necesitas y guarda la contraseña fuera del NAS. No podrás cambiarla después.
5. Elige **Back up now**. Al terminar, selecciona la tarea en **Backup & Restore** y elige **Restore**. Usa **Selected location** para restaurar en una carpeta separada.

Mantén QuDedup activado si quieres volver a enlazar esta copia en la nube tras sustituir el NAS. En el NAS nuevo, añade el mismo espacio de almacenamiento y usa **Create → Restore job** para restaurar o **Create → Relink backup job** para continuar la tarea anterior. HBS 3 no ofrece SFTP como destino.

## ASUSTOR: Cloud Backup Center

Instala o actualiza Cloud Backup Center desde **App Central**. Los servidores S3 personalizados requieren la versión 1.0.3 o posterior en ADM 4, o la 1.0.4 o posterior en ADM 5. Abre **Start** o **+**, elige **Amazon S3** y después **Next**.

| Campo | Valor |
| --- | --- |
| Server | **Optional Server** |
| Server address | `s3.dosya.dev` |
| Signature | **Version 4** |
| Access key / Secret key | Credenciales S3 generadas |
| Transfer mode | **Upload** |
| Enable SSL/TLS | Activado |

1. Elige las carpetas del NAS y el ID del espacio en la lista de buckets. Selecciona una carpeta de destino propia.
2. Si eliges **1-on-1 Folder Synchronization**, las ejecuciones posteriores reflejan cambios y eliminaciones. Borrar un archivo de origen puede borrar también su copia en dosya.
3. Elige **Scheduled backup** y fija la hora. En ajustes avanzados, activa **Enable multipart uploads**, limita **Maximum simultaneous transfer** a 4 o menos, pon nombre a la tarea y elige **Finish**.
4. Ejecuta **Back up now**. Para probar una restauración, crea otra tarea con la misma conexión y **Transfer mode → Download**. Descarga la carpeta de copia en una carpeta vacía del NAS.

Si usas **SFTP** en su lugar, escribe `sftp.dosya.dev` en **Host**, `2222` en **Port**, tu correo de cuenta en **Username** y una clave API `dos_…` con permiso SFTP en **Password**. Elige el espacio por nombre y luego la carpeta de copia. Las credenciales S3 no son la contraseña SFTP.

El procedimiento documentado de Cloud Backup Center no confirma cifrado en el cliente ni conservación de versiones de la copia. Si necesitas un repositorio cifrado con versiones, consulta [Duplicati](/integrations/duplicati).

## Comprueba el resultado y resuelve errores

Comprueba que la tarea termina en la app del NAS. Restaura varios archivos en otra carpeta y ábrelos. Ver los archivos de copia en dosya no demuestra que la app pueda restaurarlos. Deja que la app gestione el repositorio; no renombres ni borres sus archivos directamente en dosya.

Si falla la autenticación, comprueba el reloj, el par de claves S3, la versión de firma, la restricción de protocolo y el acceso al espacio. Si Synology falla con archivos grandes, comprueba la parte de 64 MB. Deja desactivados S3 Object Lock y el almacenamiento inmutable, que la pasarela de dosya no admite.

Los datos de copia eliminados siguen contando para el almacenamiento mientras estén en la Papelera. El borrado automático depende del plan del titular del espacio: siete días con el plan gratuito y 30 días con uno de pago. Reserva espacio para ello al elegir la conservación.

## Resultado esperado

La app del NAS indica que la tarea terminó y una restauración en otra carpeta produce archivos que puedes abrir. Conserva los datos de conexión y, si procede, el material de recuperación del cifrado para restauraciones futuras.

## Guías relacionadas

- [Conectar un cliente compatible con S3](/integrations/s3-connect)
- [Gestionar claves API](/developers/api-key)
- [Entender la conservación en la Papelera](/files/trash-retention)
