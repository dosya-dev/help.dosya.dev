---
{
  "articleId": "hc-wordpress-full-vs-incremental",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender backups completos e incrementais do WordPress",
  "summary": "Distinga backups completos e incrementais do WordPress, entenda a cadeia de dependências e saiba por que uma execução válida posterior pode voltar a ser completa.",
  "category": "integrations",
  "articleSlug": "wordpress-full-vs-incremental",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ListPayload.php e apps/api/src/pages/api/wp/backups/[id]/complete.ts. O comportamento em produção de “Entender backups completos e incrementais do WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress backup completo ou incremental",
    "detalhes de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f47366e7dee2ad56cf70fd703578bfe1d58cda4b37f4778380693bb9fbc3fb70"
}
---
Um backup completo grava todo o conteúdo selecionado do banco de dados e dos arquivos. Um incremental pode reutilizar registros inalterados de volumes salvos antes e só grava dados alterados. Por isso, depende dos backups que referencia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram a comparação de linhas concluídas, a distinção entre bytes novos e tamanho da restauração, a preservação da cadeia referenciada e a recusa de exclusão por backups dependentes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram a comparação de linhas concluídas, a distinção entre bytes novos e tamanho da restauração, a preservação da cadeia referenciada e a recusa de exclusão por backups dependentes. <a class="workflow-map-full" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **dosya Backup → Backups** e compare as colunas **Type**, **Contents**, **Size** e **Stored** de duas execuções concluídas.
2. Leia a indicação de conteúdo da linha incremental, como **incremental, 38 MB new**. O tamanho principal é o do conjunto para restauração. A indicação corresponde à parte recém-gravada.
3. Espere que o primeiro backup após a conexão seja completo. Execuções só do banco de dados, só locais ou sem manifesto remoto anterior utilizável também são completas.
4. Para criar um backup incremental, a extensão ainda precisa ver o backup anterior e cada backup referenciado como enviado ou verificado, encontrar seus volumes locais e ter uma base completa com menos de 30 dias.
5. Se o dosya não conseguir listar backups anteriores, a nova linha registra **dosya could not be reached to check the earlier backups, so this backup is a full one.** Uma cadeia que excede o limite de referências também reinicia como completa.
6. Antes de excluir uma base, confira a recusa da ação. A lista desativa a exclusão e informa quantos backups recentes dependem da linha. Exclua os dependentes primeiro só se quiser remover a cadeia.

Escopo e tipo de backup são distintos. **Database**, **Files** e **Database + files** descrevem o conteúdo. O tipo completo ou incremental indica se os volumes salvos reutilizam dados anteriores.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Entender backups completos e incrementais do WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Entender backups completos e incrementais do WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Cada linha identifica o tipo efetivo do backup e os bytes recém-salvos. Se voltar a ser completo, o backup continua válido e independente. Um incremental só continua restaurável enquanto a cadeia local e remota referenciada for mantida.

## Guias relacionados

- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
- [Conferir status de backup](/integrations/wordpress-review-backup-status)
