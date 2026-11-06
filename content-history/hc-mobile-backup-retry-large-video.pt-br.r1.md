---
{
  "articleId": "hc-mobile-backup-retry-large-video",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tentar de novo um vídeo grande no backup do celular",
  "summary": "Entenda por que um vídeo grande foi ignorado, mude o limite de tamanho do backup no celular e conheça a limitação atual de nova tentativa antes de contar com ela.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-large-video",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/backup-failed.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "tentar de novo vídeo grande no backup do celular",
    "detalhes de recuperação do backup no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "25d7c37545a93236697cefb989221e5a2c021ca14d28ceb960e1d7449ed9920f"
}
---
Um vídeo acima do limite configurado é registrado como `skipped_large`, não como erro de envio. O app para celular mostra a linha ignorada e a configuração de tamanho. Porém, a lógica atual do registro não devolve uma linha já ignorada à fila após mudar essa configuração.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de backup de vídeo grande: seção de tamanho em Failed items, mudança de Skip large files, nova execução e resultado atual sem nova tentativa para um registro já ignorado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de backup de vídeo grande: confira **Skipped by your size limit**, escolha um valor adequado em **Skip large files**, execute o backup de novo e considere que o app atual não redefine uma linha já ignorada. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

As opções de **Ignorar arquivos grandes** são **Sem limite**, **Acima de 200 MB**, **> 1 GB** e **> 5 GB**. Aumentar o limite pode incluir vídeos recém-descobertos, mas **Retry all** só afeta linhas no estado `error`.

## Passos

1. Abra **Backup**, toque na contagem **Falhou** e encontre o vídeo em **Ignorados pelo limite**.
2. Confira o nome, o tamanho em bytes e a mensagem salva antes de mudar as regras de backup.
3. Volte a **Ajustes do backup**, abra **Ignorar arquivos grandes** e escolha um limite maior que o tamanho do vídeo ou **Sem limite**.
4. Mantenha **Vídeos** e a pasta do aparelho que contém o vídeo selecionados. Confirme o espaço de trabalho de destino antes de outra execução.
5. Inicie o backup de novo e acompanhe **Pendente**, o anel e a atividade para ver os vídeos recém-elegíveis.
6. Se esse vídeo continuar entre os ignorados, use **Relatar estas falhas** ou entre em contato com o suporte. O app lançado não tem controle para redefinir uma linha `skipped_large` do registro.

### Por que não aparece uma nova tentativa

A tela de falhas oferece **Alterar limite de tamanho** para linhas ignoradas, em vez de **Retry all**. A função de nova tentativa em lote redefine só linhas `error`. Nas varreduras seguintes, o mecanismo também ignora mídias já marcadas como `skipped_large`. Por isso, mudar só o limite não devolve esse registro histórico à fila.

Não exclua o original do aparelho durante o teste. Um vídeo ignorado não foi copiado para o dosya. Não há aviso de sucesso nem linha concluída para protegê-lo.

### Outras condições que podem pausar uma transferência grande

O limite de tamanho é separado das regras de rede e energia. Com **Somente Wi-Fi** ativo, uma execução pode mostrar **Pausado, aguardando Wi-Fi**. Com **Somente carregando**, pode esperar pelo carregador. Uma execução manual pode começar apesar das regras de início. Mas mudar a rede ou o carregador durante a execução ainda pode deixar os envios em espera até a condição ser restabelecida.

## Resultado esperado

Vídeos novos abaixo do limite revisto podem entrar na fila de backup. O vídeo antes ignorado pode continuar listado como grande demais porque o app atual não redefine essa linha. Considere que ele não tem backup até aparecer em **Arquivos** na nuvem e abrir corretamente.

## Guias relacionados

- [Tentar de novo os itens de backup com falha](/files/mobile-backup-retry-failed)
- [Resolver problemas de backup em segundo plano](/troubleshooting/mobile-background-backup)
