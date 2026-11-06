---
{
  "articleId": "hc-cloud-import-compare-counts",
  "locale": "pt-br",
  "revision": 1,
  "title": "Comparar as contagens de itens da importação da nuvem",
  "summary": "Confira a importação da nuvem pelas contagens de arquivos descobertos, concluídos, com falha e ignorados. Depois, verifique os arquivos entregues na raiz do espaço de trabalho.",
  "category": "integrations",
  "articleSlug": "cloud-import-compare-counts",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts e apps/api/src/lib/cloud-import/discover.ts. Não foram feitas importações em produção.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "comparar contagens da importação da nuvem",
    "totais da migração de armazenamento na nuvem",
    "arquivos com falha na importação",
    "itens da nuvem ignorados"
  ],
  "sourceRevision": 5,
  "sourceHash": "0cadde83dad13cb24ba73bd2482a08cafbabcd7ed08357ea7bbc2327bc6a3cd8"
}
---
O número ao lado de **selected** conta as raízes marcadas no seletor do provedor, não os arquivos que chegarão. Uma pasta marcada pode ter muitos descendentes. O dosya descobre primeiro essa subárvore e depois define o total de arquivos usado na transferência.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp" alt="Fluxo de conferência da importação da nuvem, separando raízes selecionadas, arquivos descobertos, concluídos, com falha e itens sem suporte ignorados." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira os totais da transferência após a descoberta. Separe os itens sem suporte ignorados do total de arquivos compatíveis. <a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Entenda o que cada número significa

- **N selected** conta os arquivos e as pastas marcados e enviados pelo Google Drive, OneDrive ou Dropbox. Uma pasta selecionada é uma raiz, mesmo com milhares de arquivos. A requisição aceita até **500** raízes selecionadas.
- **Preparando importação. Arquivos encontrados até agora: N** é uma contagem crescente da descoberta. A barra permanece intencionalmente indeterminada, pois o denominador final ainda é desconhecido.
- **Importando C de T arquivos** indica que a descoberta terminou. `T` inclui os arquivos compatíveis selecionados diretamente e os descobertos nas pastas selecionadas.
- **Completed** registra os arquivos entregues. **Failed** registra os compatíveis não entregues. Falhas comuns de transferência encerram as tentativas na terceira falha. Uma recusa por política ou um destino de backup bloqueado pode causar falha imediata.
- **Skipped** informa separadamente os itens sem suporte encontrados ao percorrer o provedor. Eles não entram em `T`.

Assim, a equação dos arquivos compatíveis é **completed + failed = total**. Não some os itens ignorados a `total`, nem espere que a contagem de raízes selecionadas no provedor seja igual a qualquer desses valores.

## Etapas

1. Antes de escolher **Importar**, anote o valor **Selecionados: N · importando para raiz do espaço** no rodapé e quais itens marcados são pastas.
2. Após **Importação iniciada**, observe o cartão ativo. Durante **Preparing import**, aguarde a descoberta em vez de comparar o valor variável com a contagem de pastas do provedor.
3. Quando aparecer **Importando C de T arquivos**, anote `T`. A página atualiza os dados das tarefas ativas a cada **5 segundos**.
4. Mantenha o app aberto até receber o aviso final. **Importação concluída** informa a contagem concluída e acrescenta as contagens de ignorados e com falha quando não são zero.
5. Confira o cálculo usando o `T` anotado: `completed + failed` deve ser igual a `T`. Registre `skipped` em uma linha separada.
6. Abra **Arquivos** na raiz do espaço de trabalho ativo. Conte uma amostra representativa dos arquivos entregues em cada pasta raiz importada e compare os nomes e caminhos com os da conta do provedor.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Tela Files do dosya após importar do Google Drive, para comparar os itens entregues com os totais registrados da importação da nuvem." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use a árvore de destino para confirmar que o aviso de conclusão corresponde a arquivos entregues, principalmente se houver falhas ou itens ignorados. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Se os números parecerem inconsistentes

Tarefas em estado final somem do cartão de progresso ativo. A interface atual do navegador não tem um painel persistente para rever contagens anteriores. Registre o total em andamento e o aviso de conclusão durante a operação. Se perdeu o aviso, confira o destino em vez de deduzir um total apenas com base em **N selected**.

Documentos nativos do provedor podem mostrar **Será importado como .pdf**, `.xlsx`, `.docx` ou `.pptx`. Conte o arquivo exportado no dosya, não o documento de origem e o resultado convertido juntos. Um conflito de nomes no destino não causa substituição silenciosa: o item acaba entrando em **failed**. Itens sem suporte com **Não é possível importar** não podem ser marcados diretamente. Já os descendentes sem suporte descobertos sob uma pasta selecionada entram em **skipped**.

Cancelar interrompe o trabalho restante, mas não desfaz arquivos já concluídos. Uma tarefa com falha também pode deixar no destino itens anteriores bem-sucedidos. Confira a árvore na nuvem antes de tentar de novo, pois uma nova importação é uma nova tarefa, não uma repetição atômica do resultado anterior.

## Resultado esperado

O total anotado de arquivos compatíveis é igual à soma dos arquivos concluídos e dos que falharam. Os itens ignorados são registrados à parte, e a árvore entregue contém os arquivos contados como concluídos. Cada diferença corresponde a um item identificado como falho, ignorado, exportado ou já entregue, não ao número original de raízes selecionadas.

## Guias relacionados

- [Acompanhar o progresso da importação](/integrations/import-progress)
- [Verificar a estrutura das pastas](/integrations/cloud-import-verify-folders)
