---
{
  "articleId": "hc-preview-csv-table",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a prévia de um arquivo CSV como tabela",
  "summary": "Veja na prévia dados separados por vírgulas, ponto e vírgula ou tabulações em uma tabela. Entenda os limites de 2 MB e 300 linhas e baixe o arquivo original completo.",
  "category": "files",
  "articleSlug": "preview-csv-table",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/web/src/components/file-viewer.tsx, apps/web/src/lib/csv-table.ts e apps/web/src/lib/helpers.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "prévia de tabela CSV",
    "prévias de documentos e dados",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "14fd6f2ea23cc13e2643b771c6d1d5ebc9cfb8ef2f9eea1f35126116aae75b46"
}
---
O visualizador web reconhece arquivos `.csv` e `.tsv` antes de recorrer à exibição genérica de texto e exibe uma tabela se identificar dados separados por vírgulas, ponto e vírgula ou tabulações. A primeira linha analisada vira o cabeçalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia CSV: abrir CSV ou TSV, conferir primeiras e últimas linhas analisadas, baixar ao atingir 2 MB ou o limite de linhas e confirmar totais em uma planilha." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da prévia CSV: abra um CSV ou TSV, confira as primeiras e últimas linhas analisadas, baixe ao atingir 2 MB ou o limite de linhas e confirme os totais em uma ferramenta de planilhas. <a class="workflow-map-full" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O carregamento da prévia de texto tem limite de 2 MB. A tabela analisada mostra até 300 linhas de dados. A quantidade de linhas restantes aparece no aviso **+ _N_ linhas. Baixe o arquivo para ver tudo.** As células ficam em uma linha e podem aparecer abreviadas em colunas estreitas, sem alterar os bytes baixados.

## Passo a passo

1. Abra o arquivo `.csv` ou `.tsv` no visualizador web de **Arquivos**.
2. Aguarde a tabela e compare o cabeçalho em negrito com a primeira linha dos dados de origem.
3. Na prévia CSV, confira algumas linhas do início e do fim. Preste atenção sobretudo a vírgulas ou ponto e vírgula entre aspas, tabulações, quebras de linha e células vazias.
4. Leia a contagem acima da tabela e o aviso abaixo dela quando houver mais de 300 linhas de dados.
5. Escolha **Baixar** se o arquivo passar de 2 MB, a análise exibir texto como alternativa ou a prévia indicar linhas não exibidas.
6. Use **Baixar** para abrir o CSV em uma ferramenta de planilhas e confirmar o total de linhas e colunas antes de analisar os dados.

O analisador aceita campos entre aspas e dados separados por vírgula, ponto e vírgula ou tabulação. Ele examina a primeira linha. Em caso de empate, prefere tabulação, depois ponto e vírgula e, por fim, vírgula. Um documento que não forma uma tabela útil aparece como texto simples. O corte da prévia só afeta a exibição. Ele nunca reescreve nem descarta linhas no armazenamento em nuvem.

## Resultado esperado

Um CSV ou TSV adequado mostra cabeçalho e até 300 linhas de dados em tabela. Quando a prévia não consegue representar o arquivo inteiro, a interface informa que há mais linhas e o original baixado continua completo.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Examine um arquivo compactado](/files/archive-preview)
