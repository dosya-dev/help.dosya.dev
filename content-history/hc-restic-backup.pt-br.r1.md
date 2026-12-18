---
{
  "articleId": "hc-restic-backup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Faça backup no dosya com o restic",
  "summary": "Crie um repositório criptografado do restic num espaço de trabalho do dosya via S3, faça backups, verifique o repositório e restaure arquivos.",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json e nos guias existentes s3-connect, nas-backup, duplicati e api-key-backup. Os comandos do restic seguem as opções S3 do próprio restic e não foram executados em produção. Não foi testado se uma chave Backup consegue concluir um backup do restic.",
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
    "backup com restic no dosya",
    "repositório restic",
    "restic init endpoint s3",
    "restaurar com restic",
    "backup criptografado compatível com s3"
  ],
  "sourceRevision": 1,
  "sourceHash": "b4bbbb44e0b0b55fbe686b0ec9295bc92f5b51571761191c728f783fa7fe1529"
}
---
O restic é um programa de backup de linha de comando que criptografa seus dados antes que eles saiam do computador. O dosya guarda o repositório como arquivos comuns num espaço de trabalho, acessado pelo nosso gateway S3. A senha, os snapshots e as regras de retenção ficam com o restic, então guarde essa senha com cuidado: não conseguimos abrir o repositório sem ela.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="Quatro painéis: criar credenciais S3, definir as variáveis de ambiente do restic, fazer um backup e restaurar uma pasta de teste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O restic se comunica com s3.dosya.dev, com o espaço de trabalho como bucket e uma pasta à sua escolha como repositório. <a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- No dosya, abra **Integrações → S3** no espaço de trabalho de destino. Em **Configurações de conexão**, copie o nome do bucket em minúsculas que começa com `ws-`. Ele abre o mesmo espaço de trabalho que o ID mostrado ao lado de **Bucket**.
- Use o endpoint `s3.dosya.dev`, não `api.dosya.dev/s3`. O restic lê a primeira parte do caminho como bucket, então a forma com `/s3` seria interpretada como um bucket chamado `s3`.
- Confira se o relógio do computador está certo. Um relógio com alguns minutos de diferença faz todas as requisições assinadas falharem.

## Qual permissão de chave usar

O restic exclui arquivos durante o trabalho normal. Ele remove os próprios arquivos de bloqueio depois de cada comando, e `forget --prune` exclui dados de que nenhum snapshot precisa. Uma chave **Backup** não pode excluir nada, então escolha **Acesso total** e limite a chave de outra forma: permita só **Gateway S3** e fixe o **Espaço de trabalho** de destino.

## Etapas

1. Abra **Perfil → Chaves de API → Criar chave de API**, escolha **Acesso total** e, em **Restrições e validade**, selecione **Somente os que eu escolher**, **Gateway S3** e seu espaço de trabalho. Selecione **Gerar chave**.
2. Expanda a linha da chave, selecione **Ativar** ao lado de **Credenciais S3** e guarde o **ID da chave de acesso** e a **Chave de acesso secreta**. O segredo aparece só uma vez.
3. Num terminal, defina os dados de conexão. Troque o bucket e a pasta pelos seus:

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. Crie o repositório com `restic -o s3.bucket-lookup=path init`. Escolha uma senha quando for pedida e guarde-a fora deste computador.
5. Faça backup de uma pasta com `restic -o s3.bucket-lookup=path backup ~/Documents` e rode `restic -o s3.bucket-lookup=path check` para confirmar que o repositório pode ser lido.
6. Restaure numa pasta vazia com `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test` e abra alguns dos arquivos restaurados.

## Retenção e armazenamento

Para reduzir os snapshots antigos, rode por exemplo `restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune`. Os arquivos que o restic exclui vão para a lixeira do espaço de trabalho e continuam contando no armazenamento até serem removidos de vez, depois de sete dias no plano Free ou de 30 dias num plano pago. Deixe espaço livre para isso.

Deixe o restic gerenciar o repositório. Renomear, mover ou excluir arquivos dentro da pasta do repositório no dosya pode corrompê-lo. Se uma execução falhar com `SlowDown` ou status 429, espere e tente de novo com menos tarefas em paralelo.

## Resultado esperado

`restic snapshots` lista seu backup, `restic check` não informa erros, e os arquivos restaurados abrem normalmente. A pasta do repositório aparece em `restic/laptop` no espaço de trabalho, em Arquivos.

## Guias relacionados

- [Faça backup no dosya com o Kopia](/integrations/kopia-backup)
- [Conectar um cliente compatível com S3](/integrations/s3-connect)
- [Escolha permissão de leitura, envio, backup ou acesso total para a chave de API](/developers/api-key-scopes)
- [Entender a retenção automática da lixeira](/files/trash-retention)
