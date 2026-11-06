---
{
  "articleId": "hc-mobile-backup-retry-failed",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tentar de novo os itens de backup com falha no celular",
  "summary": "Redefina em lote todas as linhas de erro do backup no celular. Diferencie o limite de cinco tentativas em primeiro e segundo plano e trate itens grandes demais e pausas fatais.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-failed",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/backup-failed.tsx, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/transport/backgroundTransport.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx e apps/mobile/src/backup/ui/CoverageRing.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "tentar de novo backup com falha no celular",
    "estados e widgets de backup no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "cdd73d03f230debc29185cca3a011fc70fc0e5c5d2040da2707571db274dd5f5"
}
---
A tela **Itens com falha** do dosya lista todas as linhas do registro no estado `error`, sem esperar cinco tentativas. O comportamento das novas tentativas varia entre processamento em primeiro plano, preparação temporária em segundo plano e transferência nativa em segundo plano.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de falhas do backup: abra Failed items, confira todas as linhas de erro, corrija a causa comum, use a única ação em lote Retry all, libere um estado Paused separado e confira os resultados atuais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de falhas do backup: abra **Failed items**, confira todas as linhas de erro, corrija a causa comum, use a única ação em lote **Retry all**, libere um estado **Paused** separado e confira os resultados atuais. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**O que a tela contém**

Abra a contagem de falhas do Backup para acessar **Itens com falha**. Ela carrega as linhas `error` do espaço de trabalho ativo, tanto após uma falha quanto após esgotar as cinco tentativas. A lista tem no máximo 200 linhas de erro recentes. Se houver mais, mostra **Mostrando os 200 mais recentes de _N_.** A contagem do botão e a redefinição usam o total real do registro.

## Passos

1. Leia os nomes e os erros exatos. Corrija a causa comum: restaure o acesso às fotos, torne o original legível, desbloqueie ou permita o destino, reconecte ou resolva o armazenamento e a participação no espaço de trabalho.
2. Selecione **Relatar estas falhas** se os erros visíveis não tiverem explicação. O relato inclui o total de linhas `error`, inclusive além das 200 exibidas.
3. Escolha **Repetir 1 item** ou **Repetir todos: _N_**. Não há tela de detalhes nem nova tentativa por item. A ação em lote muda todas as linhas `error` do espaço de trabalho ativo para `pending`, zera as tentativas, limpa o erro salvo e inicia um backup.
4. Observe **Repetindo 1 item** ou **Repetindo _N_ itens**. Se a redefinição ou a chamada de execução lançar uma exceção, o dosya informa **Falha ao repetir: _reason_**.
5. Confira **Arquivos** na nuvem e reabra **Itens com falha**. Uma linha bem-sucedida sai da lista de erros. Uma falha atual pode voltar com novo erro e contagem de tentativas.

### Como o limite de cinco tentativas varia por fluxo

No processamento em primeiro plano, uma linha `error` com menos de cinco tentativas pode passar por nova tentativa numa execução posterior. A varredura deixa de incluí-la após a quinta. Já falhas na transferência nativa em segundo plano devolvem a linha a `pending` e somam uma tentativa. O planejador pode tentar de novo enquanto `attempts < 5`.

Um resultado ilegível da preparação temporária nativa em segundo plano também fica em `pending` enquanto as tentativas aumentam. Ao chegar a cinco, o planejador deixa de incluí-lo, mas ele não vira uma linha `error`. Por isso, não aparece em **Itens com falha** nem responde a **Retry all**. Se o original já estiver legível, mas continuar preso nesse estado, relate o caso. Não espere que a tela de falhas o redefina.

Um arquivo vazio preparado em segundo plano ou uma recusa na inicialização do envio direto vira `error` na hora. A linha aparece em **Itens com falha** e aguarda a ação de nova tentativa em lote, mesmo com menos de cinco tentativas. Uma parada por limite de preparação temporária nativa ou falta de espaço no aparelho não consome uma tentativa do item.

### Arquivos ignorados e pausas fatais

As linhas em **Ignorados pelo limite** não entram na nova tentativa. Use **Alterar limite de tamanho**. Tentar com as mesmas configurações as ignoraria de novo. Essa lista também carrega no máximo 200 linhas recentes e mantém o total real.

Um erro fatal do espaço de trabalho pode registrar o item afetado e definir um estado **Pausado** separado antes de outros itens começarem. Resolva a condição do espaço, volte à tela principal **Backup** e toque no controle de backup **Pausado**, com a legenda **Toque para tentar**. **Retry all** redefine as linhas de erro, mas não limpa essa pausa por si só.

Sem linhas de erro nem itens ignorados por tamanho, a tela mostra **Nada falhou. Todos os itens deste espaço terminaram ou estão na fila.** A mensagem pode incluir uma linha pendente da preparação temporária em segundo plano que atingiu o limite de tentativas, pois a tela só verifica linhas `error` e `skipped_large`.

## Resultado esperado

O botão em lote redefine todas as linhas `error`, visíveis ou não, do espaço de trabalho ativo e inicia uma execução após corrigir a causa. Itens ignorados por tamanho, pausa separada do espaço e linhas de preparação temporária em segundo plano no limite que ficam em `pending` exigem recuperação própria.

## Guias relacionados

- [Acompanhar o backup no celular](/files/mobile-backup-progress)
- [Corrigir o backup em segundo plano pausado](/troubleshooting/mobile-background-backup)
