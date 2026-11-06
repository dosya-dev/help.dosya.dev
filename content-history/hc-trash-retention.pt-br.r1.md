---
{
  "articleId": "hc-trash-retention",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender a retenção automática da lixeira",
  "summary": "Saiba quando a lixeira na nuvem dos planos Grátis e pagos fica sujeita à remoção permanente diária, como mudanças de plano afetam prazos e armazenamento e quando a recuperação termina.",
  "category": "files",
  "articleSlug": "trash-retention",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código-fonte em 2026-10-14 em apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.unit.test.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/files/purge.ts, apps/cron/src/index.ts, apps/cron/wrangler.jsonc, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts e apps/api/src/pages/api/folders/[id]/index.ts. Verificados os prazos de 7/30 dias conforme o plano efetivo do proprietário, a limpeza diária em lotes limitados, a verificação de restauração concorrente, a remoção de pastas vazias das folhas para a raiz, o comportamento da cota, a remoção permanente manual irreversível e os limites de restauração. Apenas código e testes locais. A execução do cron em produção não foi observada.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "retenção da lixeira",
    "lixeira e restauração",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "16a481ec0ee6894eda964c30d30bc98b50d622af3e8cdc8bac3526d10b8c726e"
}
---
O dosya remove automaticamente os itens antigos da lixeira conforme o plano efetivo do proprietário do espaço de trabalho: sete dias no Grátis e 30 em planos pagos. O prazo começa na hora `deleted_at` de cada item. A remoção impede a recuperação para sempre. Não é uma modalidade de arquivamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-retention-workflow-map-2026-10-14.webp" alt="Linha do tempo da retenção na lixeira: elegibilidade após sete dias no Grátis e 30 em planos pagos, processamento diário da remoção permanente e fim da restauração." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use o plano efetivo do proprietário e a hora registrada da exclusão para estimar a elegibilidade. Restaure antes que a limpeza diária aplicável possa remover o item permanentemente. <a class="workflow-map-full" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Arquivos → Excluídos** no espaço de trabalho correto. A entrada na barra lateral exige **Excluir os próprios arquivos** ou **Excluir qualquer arquivo**.
2. Use a visualização em lista e encontre a data em **Excluídos**. Em **Colunas**, ative **Datas exatas** se um valor relativo não der precisão suficiente.
3. Determine o plano efetivo do proprietário do espaço de trabalho, incluindo o status da assinatura e a carência. Direitos de uso pagos atualmente efetivos usam 30 dias. Um proprietário avaliado como Grátis usa sete dias.
4. Conte a partir da hora registrada da exclusão. O servidor seleciona registros anteriores ao limite aplicável. O item fica elegível após o intervalo completo de sete ou 30 dias, não no começo daquele dia do calendário.
5. Restaure o que precisar antes da elegibilidade. Selecione **Restaurar** em um arquivo ou na raiz de uma pasta na lixeira. Restaurar mantém o uso de armazenamento, pois esses bytes nunca deixaram de contar.
6. Se precisar liberar espaço imediatamente e os dados puderem ser descartados, escolha **Excluir permanentemente**, leia a confirmação e só prossiga com uma cópia independente. A remoção manual pode encerrar a recuperação antes do prazo automático.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tela Deleted do dosya usada para conferir a hora da exclusão de um item antes do prazo de remoção permanente conforme o plano." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A data e hora da exclusão iniciam a contagem da retenção. As horas de alteração, envio e última visualização do arquivo não definem o prazo de remoção permanente. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O agendador de produção aciona a limpeza da lixeira diariamente. A elegibilidade não garante a exclusão em um minuto exato: a rotina processa lotes limitados, tenta de novo o trabalho que falhou em execuções posteriores e pode deixar itens pendentes. Trate a duração do plano como o prazo final seguro de restauração, sem contar com um período de carência garantido depois dele.

O plano é avaliado durante a limpeza. Uma assinatura cancelada ainda no período de carência reconhecido continua efetivamente paga. Quando o proprietário passa a ser efetivamente Grátis, itens na lixeira há mais de sete dias podem se qualificar na próxima execução, mesmo que tenham sido excluídos durante uma assinatura paga. Mudar para um plano superior pode aplicar o prazo de 30 dias a registros ainda não removidos, mas não recupera objetos já removidos.

Os arquivos são conferidos de novo imediatamente antes da remoção permanente. Se uma restauração terminar primeiro e o registro já não estiver na lixeira, a limpeza o ignora. A remoção permanente usa o caminho compartilhado para remover dados, versões retidas e metadados associados, reduz o armazenamento do espaço de trabalho e não recria links de compartilhamento revogados pela exclusão recuperável.

As pastas só são removidas depois de seu conteúdo. A rotina automática exclui primeiro as pastas vazias elegíveis nas pontas da árvore. Assim, uma árvore profunda na lixeira pode desaparecer em execuções diárias consecutivas. Uma pasta usada como raiz atribuída a um membro é mantida de propósito, sem alterar o alcance dele em silêncio. Chaves de API restritas à pasta são removidas quando a pasta elegível é finalmente eliminada.

O aviso da página Excluídos atual informa que os itens na lixeira continuam usando armazenamento. Se o espaço de trabalho estiver cheio, esperar pela retenção mantém a cota ocupada até a remoção permanente dar certo. A exclusão permanente é a forma que você controla para liberar espaço antes.

## Resultado esperado

A lixeira de proprietários no Grátis fica elegível após sete dias. A de proprietários em planos pagos, após 30. Depois, uma rotina diária em lotes limitados remove permanentemente o conteúdo elegível. Antes disso, membros autorizados podem restaurar itens sem contabilizar o uso da cota uma segunda vez.

## Guias relacionados

- [Restaurar itens excluídos](/files/restore-deleted)
- [Excluir arquivos permanentemente](/files/permanently-delete-files)
