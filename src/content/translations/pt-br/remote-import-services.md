---
{
  "articleId": "hc-remote-import-services",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher um serviço para importar da nuvem",
  "summary": "Consulte os serviços aceitos e as origens que não estão disponíveis na importação de outra nuvem.",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "serviços de importação",
    "MEGA pCloud Box",
    "S3 SFTP WebDAV"
  ],
  "sourceRevision": 1,
  "sourceHash": "a632bcb6afc455629cbfe5e44e84e385852933214f492a3e5045b9a0c4e4c9fa"
}
---
Escolha a origem em **Integrações → Importar de outra nuvem**. Use **Buscar serviços**, o filtro por categoria ou o botão para mostrar todos. A transferência ocorre nos servidores do dosya. A [configuração local do rclone](/integrations/rclone) é outro modo de copiar arquivos pelo seu computador.

## Etapas: escolha um serviço compatível

| Categoria | Serviços |
| --- | --- |
| Armazenamento de objetos | Amazon S3 e armazenamento compatível com S3, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit |
| Servidores e protocolos | SFTP, FTP, SMB / CIFS, WebDAV, diretório HTTP, Seafile, Enterprise File Fabric, conjunto de dados DOI |
| Unidades na nuvem | MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive |

Os campos variam por serviço. Informe as credenciais da conta de origem, não sua senha do dosya. O selo **Token** indica uma [etapa adicional de autorização](/integrations/remote-import-tokens).

## Origens com outro procedimento

Para Google Drive, OneDrive e Dropbox, use os guias próprios: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive) e [Dropbox](/integrations/dropbox).

A importação remota não aceita iCloud, Proton Drive, Jottacloud ou Google Photos. Um bucket do Google Cloud Storage é diferente de Google Photos ou Google Drive.

A origem precisa ser acessível dos servidores do dosya. Endereços de rede privada, localhost e endereços do próprio dosya são recusados. Um NAS acessível apenas na rede doméstica não funciona como origem SMB ou SFTP pelo endereço privado. Não altere a segurança da sua rede para contornar essa recusa.

Após escolher o serviço, [teste a conexão e inicie a importação](/integrations/remote-import-start).

## Resultado esperado

A seleção de um serviço compatível abre seus campos de conexão. Um teste bem-sucedido lista os arquivos para você escolher a pasta de origem.

## Guias relacionados

- [Importar de outra nuvem](/integrations/remote-import)
- [Autorizar um serviço para importação](/integrations/remote-import-tokens)
- [Executar rclone no computador](/integrations/rclone)
