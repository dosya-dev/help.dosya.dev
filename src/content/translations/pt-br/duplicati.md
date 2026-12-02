---
{
  "articleId": "hc-duplicati",
  "locale": "pt-br",
  "revision": 2,
  "title": "Fazer backup com Duplicati via S3, WebDAV ou SFTP",
  "summary": "Configure o dosya como destino de backup, mantenha os volumes dentro do limite e teste uma restauração.",
  "category": "integrations",
  "articleSlug": "duplicati",
  "status": "published",
  "lastReviewed": "2026-11-29",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo. Revisão 2 atualizada em 29/11/2026 conforme a revisão 2 em inglês.",
  "related": [
    "hc-s3-connect",
    "hc-webdav-connect",
    "hc-sftp-connect",
    "hc-nas-backup"
  ],
  "keywords": [
    "backup Duplicati",
    "Duplicati S3",
    "Duplicati WebDAV",
    "Duplicati SFTP",
    "restaurar backup",
    "volume remoto"
  ],
  "sourceRevision": 1,
  "sourceHash": "50882ecc0520697fd70166193e60585d50d307226a0f00fd62e85bc04e724711"
}
---
Duplicati funciona no computador ou NAS e controla criptografia, agendamento, retenção e restauração. O dosya armazena os arquivos do backup. Comece por uma pasta pequena e restaure-a antes de acrescentar o restante.

## Etapas: prepare as credenciais

1. Escolha o espaço de destino no dosya. Para S3, abra **Integrações → S3** e, em **Configurações de conexão**, copie o nome de bucket em minúsculas que começa com `ws-`. Ele dá acesso ao mesmo espaço que o ID mostrado ao lado de **Bucket**.
2. Abra **Perfil → Chaves de API → Nova chave de API**. Dê nome ao backup e escolha **Acesso total**. Duplicati precisa listar, enviar, baixar e excluir arquivos para verificar e aplicar retenção.
3. Em **Restrições e validade**, escolha **Somente os que eu escolher** em **Protocolos** e marque **Gateway S3**, **WebDAV** ou **SFTP** conforme o destino. Escolha o **Espaço de trabalho** e confira restrições de tempo.
4. Selecione **Gerar chave**. Para WebDAV ou SFTP, guarde agora a chave `dos_…` e use-a como senha.
5. Para S3, expanda a linha da chave e selecione **Ativar** em **Credenciais S3**. Guarde **ID da chave de acesso** e **Chave de acesso secreta** antes de fechar. O segredo só é exibido na criação.

Sua função precisa permitir o protocolo e as operações de arquivo. Reserve uma pasta diferente para cada trabalho de backup.

## Adicione backup por S3

No Duplicati, escolha **Add backup → New backup**. Dê nome, mantenha **Encryption** em AES-256 e defina senha. Guarde-a fora do computador ou NAS. Sem ela, o dosya não consegue recuperar o backup criptografado.

Na etapa de destino, selecione **S3 Compatible** em **Select storage type**.

| Campo | Valor |
| --- | --- |
| Server | `s3.dosya.dev` |
| Use TLS (https) | Ativado |
| Bucket name | Nome em minúsculas `ws-…` de Integrações → S3 |
| Folder path | Pasta exclusiva, como `duplicati/laptop` |
| Access Key ID | ID gerado `DOSYA…` |
| Secret Access Key | Segredo S3 correspondente |

Mantenha **AWS Library**, a opção padrão. Use o bucket existente; o Duplicati não consegue criar outro espaço de trabalho no dosya. Não digite aqui o ID do espaço: ele tem letras maiúsculas, então o Duplicati o marca como nome de bucket inválido e a MinIO Library o recusa.

Selecione **Test now** e confirme que a conexão funciona antes de continuar. Um destino sem uso deve aparecer vazio. Se o Duplicati oferecer criar um bucket, confira primeiro o nome do bucket e as permissões da chave.

## Use WebDAV

Escolha **WebDAV** como destino.

| Campo | Valor |
| --- | --- |
| Server | `api.dosya.dev` |
| Use SSL | Ativado |
| Path on server | Caminho do endereço em **Integrações → WebDAV**, seguido de pasta exclusiva |
| Username | E-mail da conta dosya |
| Password | Chave `dos_…` com permissão WebDAV |

Por exemplo, para `https://api.dosya.dev/webdav/mount/ws_example/Personal/`, use `webdav/mount/ws_example/Personal/duplicati-laptop` em **Path on server**. Preserve ID e rótulo do seu endereço. Não cole a URL inteira no campo de servidor. Selecione **Test now**. A nova pasta deve ficar dentro do caminho do espaço.

## Use SFTP

Escolha **SFTP (SSH)**.

| Campo | Valor |
| --- | --- |
| Server | `sftp.dosya.dev` |
| Port | `2222` |
| Folder path | `/<workspace name>/duplicati-laptop` |
| Username | E-mail da conta dosya |
| Password | Chave `dos_…` com permissão SFTP |

Use o nome exibido do espaço no caminho. A raiz do servidor lista espaços; a pasta de backup deve ficar dentro de um deles. Para caminho mais profundo, crie primeiro as pastas superiores. Duplicati pode criar um nível ausente durante a configuração, não toda a sequência.

Selecione **Test now**. Se houver aviso da chave de host SSH, consulte [a verificação da chave](/integrations/sftp-host-key-warning) antes de aceitá-la.

## Escolha fontes, agenda e retenção

1. Selecione arquivos e pastas no Duplicati. Agende para horários em que computador ou NAS esteja ligado.
2. Mantenha **Remote volume size** em **50 MB** e não ultrapasse **64 MB**. Requisições maiores podem ser recusadas.
3. Escolha **Backup retention**, como **Smart backup retention**, e reserve espaço para as versões mantidas.
4. Desative bloqueio remoto e S3 Object Lock. O gateway do dosya não oferece S3 Object Lock.
5. Salve e execute o trabalho. Quando terminar, teste uma restauração.

Volumes excluídos permanecem na Lixeira e usam espaço até a remoção definitiva. A remoção automática ocorre após sete dias para proprietário Free ou 30 dias para pago. Reduzir a retenção no Duplicati pode não liberar espaço imediatamente.

## Restaure e confira

Em **Restore**, escolha backup, versão e arquivos. Restaure numa pasta nova no primeiro teste, abra os arquivos e confira o conteúdo.

Se o computador original não estiver disponível, instale Duplicati em outro e escolha **Restore → Direct restore from backup files**. Use o mesmo destino e senha de criptografia. Uma nova chave dosya com acesso ao destino pode substituir credencial de conexão perdida, mas não a senha de criptografia.

Deixe Duplicati gerenciar os volumes. Renomear ou excluir volumes separadamente no dosya pode impedir restauração.

## Problemas comuns

- **Bucket name is invalid** ou **Bucket name cannot have upper case**: troque o ID do espaço pelo nome `ws-` em minúsculas de Integrações → S3 e mantenha **AWS Library**. Ele dá acesso ao mesmo espaço, então seus backups atuais continuam onde estão.
- Conexão ou autenticação falhou: confira TLS/SSL, tipo de credencial, restrição de protocolo e permissões. S3 usa o par de chaves; WebDAV e SFTP usam `dos_…`.
- Volumes grandes falham: volte **Remote volume size** para 50 MB e examine erros de envio.
- Pasta SFTP ausente: inclua nome do espaço e crie pastas superiores.
- Armazenamento cheio: confira backups ativos, versões e Lixeira antes de mudar retenção.

## Resultado esperado

Duplicati conclui o backup e restaura os arquivos de teste em outra pasta. Abra-os antes de confiar no agendamento.

## Guias relacionados

- [Conectar cliente S3](/integrations/s3-connect)
- [Conectar por WebDAV](/integrations/webdav)
- [Conectar por SFTP](/integrations/sftp-connect)
- [Fazer backup de NAS](/integrations/nas-backup)
