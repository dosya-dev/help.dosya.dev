---
{
  "articleId": "hc-kopia-backup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Faça backup no dosya com o Kopia",
  "summary": "Crie um repositório criptografado do Kopia num espaço de trabalho do dosya via S3, tire snapshots, verifique-os e restaure arquivos.",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json e nos guias existentes s3-connect, nas-backup, duplicati e api-key-backup. Os comandos do Kopia seguem as opções S3 do próprio Kopia e não foram executados em produção. Não foi testado se uma chave Backup consegue concluir um snapshot do Kopia.",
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
    "backup com kopia no dosya",
    "criar repositório kopia s3",
    "restaurar com kopia",
    "manutenção do kopia",
    "backup criptografado compatível com s3"
  ],
  "sourceRevision": 1,
  "sourceHash": "9c13f7e47a6a7fd05130eb7b5ec47640e6be6be4e5478a39f78c6baf2eb33772"
}
---
O Kopia tira snapshots criptografados e com deduplicação das suas pastas e pode rodar pela linha de comando ou pelo app KopiaUI. O dosya guarda o repositório como arquivos comuns num espaço de trabalho, acessado pelo nosso gateway S3. A senha do repositório e as políticas de snapshot ficam com o Kopia, e não conseguimos recuperar um repositório cuja senha foi perdida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="Quatro painéis: criar credenciais S3, criar o repositório do Kopia, tirar um snapshot e restaurá-lo numa pasta de teste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O Kopia se conecta a s3.dosya.dev com o espaço de trabalho como bucket e um prefixo que mantém cada repositório na própria pasta. <a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- No espaço de trabalho de destino, abra **Integrações → S3**. Em **Configurações de conexão**, copie o nome do bucket em minúsculas que começa com `ws-`. Ele leva ao mesmo espaço de trabalho que o ID ao lado de **Bucket**.
- Informe ao Kopia o host `s3.dosya.dev` como endpoint. O Kopia aceita só o nome do host, então `api.dosya.dev/s3` não funciona aqui.
- Confira se o relógio do computador está certo, porque requisições assinadas falham quando ele está fora de hora.
- Não use `--retention-mode` nem `--retention-period`. Essas opções exigem o S3 Object Lock, que o nosso gateway não oferece.

## Qual permissão de chave usar

O Kopia exclui objetos como parte do trabalho de rotina: a manutenção, que ele também inicia sozinho depois dos snapshots, remove blobs de índice e de dados que não são mais necessários. Uma chave **Backup** recusa qualquer exclusão, então use **Acesso total**, permitida só para **Gateway S3** e fixada no **Espaço de trabalho** do backup.

## Etapas

1. Abra **Perfil → Chaves de API → Criar chave de API**, escolha **Acesso total** e, em **Restrições e validade**, escolha **Somente os que eu escolher**, **Gateway S3** e o espaço de trabalho. Selecione **Gerar chave**.
2. Expanda a nova chave, selecione **Ativar** ao lado de **Credenciais S3** e copie o **ID da chave de acesso** e a **Chave de acesso secreta** antes de fechar a janela.
3. Crie o repositório, trocando o bucket e as credenciais pelos seus:

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. Escolha uma senha para o repositório quando for pedida e guarde uma cópia fora deste computador.
5. Tire um snapshot com `kopia snapshot create ~/Documents` e rode `kopia snapshot verify` para lê-lo de volta.
6. Encontre o ID do snapshot com `kopia snapshot list ~/Documents`, restaure-o com `kopia restore <snapshot-id> ~/kopia-restore-test` e abra alguns dos arquivos.

Em outro computador, use `kopia repository connect s3` com as mesmas opções e a mesma senha para acessar o repositório.

## Retenção e armazenamento

O Kopia aplica a própria política de retenção, definida com `kopia policy set`. Quando a manutenção remove blobs, eles vão para a lixeira do espaço de trabalho e continuam contando no armazenamento até serem eliminados: depois de sete dias se o proprietário estiver no plano Free, ou de 30 dias num plano pago. Alguns arquivos pequenos do Kopia são regravados com frequência, e cada regravação guarda uma cópia anterior no histórico de versões do arquivo.

Deixe a pasta do repositório por conta do Kopia. Mover, renomear ou excluir os arquivos dela no dosya pode deixar os snapshots ilegíveis. Se os comandos falharem com `SlowDown` ou HTTP 429, pare um pouco e rode menos tarefas ao mesmo tempo.

## Resultado esperado

`kopia snapshot list` mostra o snapshot, `kopia snapshot verify` termina sem erros, e os arquivos restaurados abrem. Em Arquivos, o repositório aparece em `kopia/laptop` no espaço de trabalho.

## Guias relacionados

- [Faça backup no dosya com o restic](/integrations/restic-backup)
- [Conectar um cliente compatível com S3](/integrations/s3-connect)
- [Escolha permissão de leitura, envio, backup ou acesso total para a chave de API](/developers/api-key-scopes)
- [Entender a retenção automática da lixeira](/files/trash-retention)
