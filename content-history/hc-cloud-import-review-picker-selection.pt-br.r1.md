---
{
  "articleId": "hc-cloud-import-review-picker-selection",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar a seleção no seletor de importação da nuvem",
  "summary": "Confira cada raiz selecionada antes de importar da nuvem, considere paginação e exportações e não presuma que uma pasta marcada mostra todos os descendentes.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-picker-selection",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts. O comportamento de “Revisar a seleção no seletor de importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "revisar seleção no seletor de importação da nuvem",
    "controles do provedor de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "de9fb5924b335e604f63d49c7aa3abd53956eb25bd4e766b19a356bdfd985269"
}
---
O seletor mantém as raízes marcadas ao navegar na mesma conta, mas não expande uma pasta marcada em uma lista visível de verificação prévia. A descoberta recursiva só ocorre após iniciar a importação. Confira o conteúdo das pastas manualmente quando for importante controlar o que será incluído.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para revisar a seleção de importação da nuvem: conferir o e-mail do provedor e começar por Home no caminho de navegação, carregar cada página e observar linhas sem suporte ou convertidas, desmarcar enganos e ver a contagem selecionada mudar imediatamente, importar só quando e-mail, raízes e destino na raiz do espaço de trabalho corresponderem ao desejado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Confira o e-mail do provedor e comece por Home no caminho de navegação” e termina com “Importe só quando e-mail, raízes e destino na raiz do espaço de trabalho corresponderem ao desejado”. <a class="workflow-map-full" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Confira o e-mail do provedor acima da área de navegação e comece por **Início** no caminho de navegação para uma revisão previsível.
2. Visite cada pasta que possa selecionar, use **Carregar mais** em todas as páginas e observe linhas sem suporte ou extensões de exportação de documentos nativos do provedor.
3. Volte pelo caminho de navegação da importação da nuvem e marque a raiz da pasta desejada. Essa única marcação inclui toda a árvore descendente.
4. Desmarque cada arquivo ou pasta marcado por engano e veja a contagem no rodapé do seletor mudar imediatamente.
5. Compare a contagem com sua lista de raízes e exija **importing into workspace root** no rodapé.
6. Escolha **Importar** só quando o e-mail de origem, as raízes selecionadas e o rótulo do destino corresponderem ao desejado. Caso contrário, use **Cancelar** e recomece sem manter a seleção.

O serviço aceita até 500 raízes selecionadas por requisição e recusa seleções com zero raízes com **Select at least one file or folder**. Esse limite não restringe os descendentes dentro das pastas marcadas. Reabrir o diálogo ou trocar de conta do provedor limpa a navegação e a seleção.

## Resultado esperado

As raízes enviadas são exatamente as da lista, as conversões de documentos nativos do provedor já foram previstas e as pastas incluídas recursivamente não contêm áreas inesperadas que você deixou de conferir. O aviso de início identifica a conta usada.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Navegar nos arquivos do provedor](/integrations/cloud-import-browse-provider)
