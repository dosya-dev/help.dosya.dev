---
{
  "articleId": "hc-cloud-import-progress",
  "locale": "pt-br",
  "revision": 1,
  "title": "Acompanhar e verificar uma importação da nuvem",
  "summary": "Leia corretamente a descoberta, os bytes, a velocidade, o tempo restante estimado e os avisos finais. Confira o destino, pois cartões ativos não viram histórico.",
  "category": "integrations",
  "articleSlug": "import-progress",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/components/layout/cloud-import-indicator.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/lib/import-rate.ts. O comportamento de “Acompanhar e verificar uma importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-destination",
    "hc-cloud-import-troubleshoot",
    "hc-review-duplicates",
    "hc-storage-usage"
  ],
  "keywords": [
    "progresso da importação",
    "tarefa de importação da nuvem",
    "verificar importação",
    "item com falha na importação",
    "importação concluída",
    "importação duplicada",
    "transferência de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9901adc85651c515f0435588a2c25fd6707fd135788b9402958f188abd04b85d"
}
---
O dosya consulta as tarefas de importação da nuvem a cada 5 segundos enquanto há ao menos uma ativa. A página principal Arquivos mostra todos os provedores ativos. Cada página de configuração filtra o cartão pelo provedor, e o anel na barra lateral acompanha importações entre páginas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-progress-workflow-map-2026-10-14.webp" alt="Mapa em quatro etapas para acompanhar e verificar uma importação da nuvem: identificar o cartão pelo provedor e e-mail de origem, ler Preparing import e os arquivos encontrados até agora durante a descoberta, acompanhar contagens de arquivos, bytes, velocidade e tempo restante na transferência, ler o aviso final e guardar as contagens de concluídos, com falha e ignorados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Identifique o cartão de progresso pelo provedor e e-mail da conta de origem” e termina com “Leia o aviso final e guarde as contagens de concluídos, com falha e ignorados”. <a class="workflow-map-full" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Localize o cartão pelo rótulo do provedor e pela linha de origem **· de account@example.com** antes de interpretar as contagens.
2. Durante a descoberta, leia **Preparando importação. Arquivos encontrados até agora: N** e a barra indeterminada. Os totais e percentuais ainda não são finais.
3. Durante a transferência, acompanhe **Importando X de Y arquivos** e a contagem de bytes. A velocidade e o tempo restante estimado precisam de duas amostras válidas e somem se a transferência parar de avançar.
4. Mantenha o dosya aberto para consultas de progresso a cada 5 segundos. A barra lateral de Integrações combina percentuais das tarefas ativas com tamanho conhecido.
5. Leia o aviso final: **Importação concluída** inclui contagens de concluídos, ignorados e com falha. **Não foi possível importar** traz o erro da tarefa. O cancelamento identifica a conta.
6. Abra a raiz do espaço de trabalho logo após o aviso e confira pastas e arquivos representativos, pois o cartão ativo some no estado final.

A interface web disponível não tem tela persistente de histórico de importações nem expõe a lista de problemas por item fornecida pela API. Os bytes da descoberta significam “encontrados até agora”, não um denominador final. A conclusão invalida os caches de Arquivos e Fotos, mas você ainda precisa comparar a origem e o destino antes de excluir dados do provedor.

## Resultado esperado

Você distingue a descoberta da transferência, evita tratar uma contagem inicial como final e mantém as contagens do aviso final por tempo suficiente para anotá-las. É possível abrir as amostras no destino sem erro, e elas correspondem à árvore de origem.

## Guias relacionados

- [Escolher o destino da importação](/integrations/import-destination)
- [Resolver problemas de importação da nuvem](/troubleshooting/cloud-imports)
- [Revisar duplicatas exatas](/files/review-duplicates)
- [Entender o uso do armazenamento](/uploading/storage-usage)
