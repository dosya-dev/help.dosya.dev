---
{
  "articleId": "hc-remote-import-services",
  "locale": "es",
  "revision": 1,
  "title": "Elegir un servicio de importación compatible",
  "summary": "Consulta los servicios disponibles, los orígenes excluidos y los requisitos de acceso a la red.",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Traducción cotejada el 08/11/2026 con la guía inglesa de revisión 1, el catálogo español de la aplicación y las rutas de código citadas en la verificación inglesa. No se probó una cuenta externa ni se ejecutó una importación real. Pendiente de revisión por una persona nativa.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "servicios compatibles",
    "MEGA",
    "SFTP",
    "Koofr"
  ],
  "sourceRevision": 1,
  "sourceHash": "a632bcb6afc455629cbfe5e44e84e385852933214f492a3e5045b9a0c4e4c9fa"
}
---
Elige el origen en **Integraciones → Importar desde otra nube**. Usa **Buscar servicios**, un filtro de categoría o la opción de mostrar todos los servicios. La transferencia se ejecuta en los servidores de dosya. La [configuración de rclone local](/integrations/rclone) permite copiar desde tu ordenador mediante un proceso distinto.

## Servicios compatibles

| Categoría | Servicios |
| --- | --- |
| Almacén de objetos | Amazon S3 y almacenamiento compatible con S3, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit |
| Servidores y protocolos | SFTP, FTP, SMB / CIFS, WebDAV, directorios HTTP, Seafile, Enterprise File Fabric, conjuntos de datos DOI |
| Unidades en la nube | MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive |

Los campos dependen del servicio. Introduce las credenciales de la cuenta de origen, nunca la contraseña de dosya. La marca **Token** indica que hay un [paso de autorización adicional](/integrations/remote-import-tokens).

## Orígenes que se importan por otra vía

Para Google Drive, OneDrive y Dropbox, consulta las guías de importación integradas: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) y [Dropbox](/integrations/dropbox).

Esta importación no admite iCloud, Proton Drive, Jottacloud ni Google Photos. Un contenedor de Google Cloud Storage es distinto de Google Photos y Google Drive.

El origen debe ser accesible desde los servidores de dosya. Se rechazan las direcciones de red privadas, localhost y las direcciones de dosya. Si tu NAS solo está disponible en tu red doméstica, no podrás usar su dirección privada como origen SMB o SFTP. No cambies la seguridad de la red para sortear este rechazo.

Después de elegir el servicio, [prueba la conexión e inicia la importación](/integrations/remote-import-start).

## Resultado esperado

Al seleccionar un servicio compatible aparecen sus campos de conexión. Si la prueba funciona, puedes ver los archivos de origen y elegir la carpeta que se importará.

## Guías relacionadas

- [Importar desde otra nube](/integrations/remote-import)
- [Autorizar un servicio para la importación](/integrations/remote-import-tokens)
- [Ejecutar rclone en tu ordenador](/integrations/rclone)
