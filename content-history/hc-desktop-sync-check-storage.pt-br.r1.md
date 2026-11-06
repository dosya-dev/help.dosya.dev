---
{
  "articleId": "hc-desktop-sync-check-storage",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira o armazenamento antes de sincronizar no computador",
  "summary": "Confira a capacidade na nuvem, os avisos de contagem de pastas grandes e a proteção de espaço em disco antes de iniciar uma vinculação de pastas que usa muito armazenamento.",
  "category": "desktop",
  "articleSlug": "desktop-sync-check-storage",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/main/sync/folder-estimate.ts, apps/desktop/src/renderer/pages/SyncPage.tsx e apps/desktop/src/main/sync/index.ts. Não foram testados limites de cota e disco em produção.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "computador sincronização conferir armazenamento",
    "planejamento da sincronização no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "6302dacabf2f6e8889eee72f7bb4e0b464bbcd1b3e33327c11c8b67f3bc10671"
}
---
O dosya mostra o uso da nuvem e a contagem de entradas da pasta grande, mas não prevê em conjunto o tamanho local, o espaço livre em disco e a margem disponível do espaço de trabalho. Confira cada sinal disponível antes de iniciar uma vinculação de pastas grande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" alt="Quatro painéis: uso da nuvem em Dashboard, estimativa só de contagem em Add sync folder, aviso de 50.000 arquivos e proteção de disco para todo o lote de download mais 256 MiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira capacidade na nuvem e limites da estimativa. Reserve os bytes somados dos downloads planejados mais 256 MiB antes de começar a gravar. <a class="workflow-map-full" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Selecione o espaço de trabalho de destino e decida se a vinculação envia, baixa ou opera nos dois sentidos.
- Use a tela de armazenamento do sistema operacional para saber os bytes livres atuais do volume. O fluxo de configuração da sincronização não exibe esse número.

## Etapas

1. Abra **Painel** e leia **Armazenamento usado**, sua porcentagem e `_used_ of _total_`. Inclua os bytes exibidos da lixeira, pois itens do espaço de trabalho na lixeira ainda consomem capacidade na nuvem.
2. Abra o seletor de espaço de trabalho para outra conferência de capacidade. Uma linha com dados de armazenamento informa `_free_ free of _total_`. A ausência dessa linha secundária não prova espaço ilimitado.
3. Em **Sincronização**, escolha **Adicionar pasta para sincronizar**, selecione as pastas na nuvem e local e vá a **Avançado**. O dosya estima contagens de arquivos e pastas sem calcular os bytes.
4. Entenda os limites da estimativa: a leitura em largura é interrompida após cinco segundos ou 200.000 entradas, ignora diretórios ilegíveis e links simbólicos e marca o resultado como truncado ao esgotar o limite.
5. Se a pasta tem pelo menos 50.000 arquivos ou a estimativa está truncada, leia o aviso sobre muitas horas, memória e largura de banda. Ative **Sincronizar mesmo** só após conferir a origem de forma independente.
6. Para um lote de downloads planejado, o dosya soma cada arquivo remoto novo ou atualizado antes de gravar bytes. A verificação prévia de download da nuvem também soma cada arquivo novo ou alterado da cópia instantânea da árvore remota. Mantenha espaço livre para esse total mais 256 MiB. Caso contrário, a vinculação registra `Low disk space: _free_ MB free, need ~_required_ MB. Free up space to continue syncing.`

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Escolha do modo de sincronização no computador para determinar se o par planejado usará armazenamento na nuvem, disco local ou ambos." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>A direção de sincronização escolhida define qual capacidade importa e se a proteção local de download do dosya se aplica. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A vinculação só começa após a confirmação de pasta grande, quando exigida, e há margem disponível visível e suficiente na nuvem do espaço de trabalho de destino. Trabalhos só de envio não têm proteção de espaço em disco local, por decisão de projeto.

A proteção é executada uma vez para todo o conjunto de downloads planejados ou para a cópia instantânea da árvore a baixar, antes da gravação desses bytes. Se `statfs` não estiver disponível, como em algumas unidades de rede, o dosya permite a tentativa. Monitore o disco externamente.

## Guias relacionados

- [Modos de sincronização](/desktop/sync-modes)
- [Configure uma pasta de sincronização](/desktop/sync-folder)
