---
{
  "articleId": "hc-nas-backup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Fazer backup de NAS Synology, QNAP ou ASUSTOR",
  "summary": "Conecte o aplicativo de backup do NAS ao dosya via S3, configure cada plataforma e teste uma restauração.",
  "category": "integrations",
  "articleSlug": "nas-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-s3-connect",
    "hc-api-key",
    "hc-duplicati",
    "hc-trash-retention"
  ],
  "keywords": [
    "backup de NAS",
    "Synology Hyper Backup",
    "QNAP HBS 3",
    "ASUSTOR Cloud Backup Center",
    "backup S3",
    "restaurar NAS"
  ],
  "sourceRevision": 1,
  "sourceHash": "09ff1b6556424559a32c5c8f71255dcc7fb3307f882c86f49859ebe3a739458b"
}
---
O aplicativo de backup do NAS pode enviar arquivos ao dosya de forma agendada. Use Hyper Backup no Synology, Hybrid Backup Sync 3 no QNAP ou Cloud Backup Center no ASUSTOR. Cada aplicativo controla seus trabalhos e restaurações.

## Etapas: prepare destino e credenciais

Instale ou atualize o aplicativo do NAS. Sincronize o relógio com um servidor de horário, pois hora errada pode impedir autenticação S3. Escolha um espaço no dosya com capacidade para arquivos, versões e dados excluídos.

1. Selecione o espaço de destino e abra **Integrações → S3**. Copie **Bucket**, que é o ID do espaço, não seu nome exibido.
2. Abra **Perfil → Chaves de API → Nova chave de API**. Dê nome para o NAS e escolha **Acesso total**, permitindo enviar, verificar, restaurar e remover dados antigos.
3. Em **Restrições e validade → Protocolos**, escolha **Somente os que eu escolher** e **Gateway S3**. Defina o **Espaço de trabalho** de destino. Confira validade e horários diante da agenda.
4. Selecione **Gerar chave**. Expanda a linha e use **Ativar** em **Credenciais S3**.
5. Guarde **ID da chave de acesso** e **Chave de acesso secreta**. O segredo aparece só na criação. Use esse par no formulário S3; a chave `dos_…` é outra credencial.

Use o espaço existente como bucket. Criar um bucket não cria novo espaço no dosya. Sua função também precisa permitir S3 e as operações do trabalho.

## Synology: Hyper Backup

Instale Hyper Backup pela **Package Center** no DSM 7. Escolha **+ → Data backup task**, **S3 Storage**, depois **Next → Create backup task**.

| Campo | Valor |
| --- | --- |
| S3 Server | **Custom Server URL** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Request style | **Path Style** |
| Access key / Secret key | Par S3 gerado |
| Bucket name | ID do espaço escolhido na lista |
| Directory | Pasta exclusiva, como `HyperBackup` |

1. Escolha pastas compartilhadas e configurações de aplicativos compatíveis.
2. Em **Backup Settings**, defina agenda e verificação de integridade. Se ativar **Enable client-side encryption**, guarde senha e arquivo de chave baixado fora do NAS. Decida criptografia e compressão antes da criação; não podem ser mudadas depois.
3. Em **Rotation Settings**, ative rotação e escolha retenção, como **Smart Recycle**. Ajuste a quantidade de versões ao espaço.
4. Quando o aplicativo oferecer backup imediato, selecione **No**. Nas configurações, mude **Multipart Upload Part Size** para **64 MB** antes de **Back up now**. O padrão de 512 MB é grande demais para essa conexão.

Após o primeiro backup, abra **Backup Explorer** pela lupa do trabalho. Escolha uma versão e restaure alguns arquivos com **Copy to** ou **Download**. Para pastas inteiras, use **Restore → Data** e escolha outro destino no primeiro teste.

Num NAS substituto, use **Restore → Data → Restore from existing repositories**, informe as mesmas credenciais S3 e escolha a pasta. Se ativou criptografia, precisará da senha ou chave.

## QNAP: Hybrid Backup Sync 3

Instale HBS 3 pela **App Center**. Abra **Storage Spaces → Create → Amazon S3 & S3 Compatible**.

| Campo | Valor |
| --- | --- |
| Name | `dosya` |
| Service provider | **S3 Compatible** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Region | `us-east-1` |
| Access key / Secret key | Par S3 gerado |
| Use SSL connection | Ligado |
| Validate SSL certificate | Ligado |
| Use a proxy server | Desligado, salvo se a rede exigir |

1. Selecione **Create** e **Backup & Restore → Create → New backup job**.
2. Escolha pastas de origem, o espaço de armazenamento **dosya**, o ID do espaço como bucket e uma pasta exclusiva, como `HBS3`.
3. Ajuste **Scheduler** e **Version Management**. Ative versões e escolha quantas manter.
4. Em **Methods**, ative **Use QuDedup** e **Use data compression**. Em **Policies**, ative **Use client-side encryption** se desejar e guarde a senha fora do NAS. Depois não pode ser mudada.
5. Use **Back up now**. Ao terminar, selecione o trabalho em **Backup & Restore**, escolha **Restore** e **Selected location** para restaurar em outra pasta.

Mantenha QuDedup se quiser reconectar esse backup após trocar o NAS. No novo aparelho, adicione o mesmo espaço e use **Create → Restore job** para restaurar ou **Create → Relink backup job** para continuar o trabalho. HBS 3 não oferece destino SFTP.

## ASUSTOR: Cloud Backup Center

Instale ou atualize Cloud Backup Center pela **App Central**. Servidores S3 personalizados exigem versão 1.0.3 ou posterior no ADM 4, ou 1.0.4 ou posterior no ADM 5. Abra **Start** ou **+**, selecione **Amazon S3** e **Next**.

| Campo | Valor |
| --- | --- |
| Server | **Optional Server** |
| Server address | `s3.dosya.dev` |
| Signature | **Version 4** |
| Access key / Secret key | Par S3 gerado |
| Transfer mode | **Upload** |
| Enable SSL/TLS | Ligado |

1. Selecione as pastas do NAS e o ID do espaço na lista de buckets. Escolha pasta exclusiva.
2. Em **1-on-1 Folder Synchronization**, trabalhos posteriores espelham alterações e exclusões. Excluir um arquivo de origem pode excluir também sua cópia no dosya.
3. Escolha **Scheduled backup** e horário. Em opções avançadas, ative **Enable multipart uploads**, limite **Maximum simultaneous transfer** a 4 ou menos, dê nome ao trabalho e selecione **Finish**.
4. Execute **Back up now**. Para testar restauração, crie outro trabalho com a mesma conexão e **Transfer mode → Download**. Baixe a pasta de backup para pasta vazia no NAS.

Se usar **SFTP**, informe **Host**=`sftp.dosya.dev`, **Port**=`2222`, **Username**=e-mail da conta e **Password**=chave `dos_…` com SFTP permitido. Escolha o espaço pelo nome e a pasta. Credenciais S3 não servem como senha SFTP.

O procedimento documentado do Cloud Backup Center não estabelece criptografia no cliente nem retenção de versões. Para repositório criptografado e versionado, veja [Duplicati](/integrations/duplicati).

## Confira resultado e erros

Confirme a conclusão no aplicativo do NAS, restaure alguns arquivos em outra pasta e abra-os. Ver arquivos de backup no dosya não comprova que podem ser restaurados. Gerencie o repositório pelo aplicativo, sem renomear ou excluir volumes no dosya.

Em erros de autenticação, confira relógio, par S3, versão da assinatura, restrição de protocolo e acesso ao espaço. Se Synology falhar em arquivos grandes, confira peças de **64 MB**. Desligue S3 Object Lock e armazenamento imutável, pois o gateway não os aceita.

Dados excluídos ainda ocupam espaço na Lixeira. A remoção automática depende do plano do proprietário: sete dias no Free e 30 dias nos pagos. Reserve capacidade ao definir retenção.

## Resultado esperado

O aplicativo informa trabalho concluído, e arquivos restaurados em outra pasta podem ser abertos. Guarde a conexão e qualquer material de recuperação da criptografia.

## Guias relacionados

- [Conectar cliente S3](/integrations/s3-connect)
- [Gerenciar chaves de API](/developers/api-key)
- [Retenção da Lixeira](/files/trash-retention)
