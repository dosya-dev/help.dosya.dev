---
{
  "articleId": "hc-mobile-preview-csv",
  "locale": "pt-br",
  "revision": 1,
  "title": "Veja dados CSV no celular",
  "summary": "Leia dados CSV ou TSV no celular até o limite de prévia de 200 KiB. Entenda a detecção de separadores e o limite de 300 linhas exibidas e confira os dados completos com segurança.",
  "category": "files",
  "articleSlug": "mobile-preview-csv",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/CsvStage.tsx, apps/mobile/src/viewer/csvTable.ts, apps/mobile/src/viewer/stages/TextStage.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "prévia de CSV no celular",
    "prévias de documentos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa3db83b41319682226bc7a9f6534f70098fbb60315b5c58ce0ca23b4c80d204"
}
---
Arquivos CSV e TSV só usam a tabela dentro do app quando o tamanho declarado é de até 200 × 1024 bytes e o conteúdo tem pelo menos duas linhas e duas colunas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia CSV: limite de tamanho, detecção de separadores, número de linhas e colunas, rolagem nos dois sentidos, limite de 300 linhas e verificação externa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da prévia CSV: confirme se o arquivo atende às condições, leia o número de linhas e colunas, role nos dois eixos, confira avisos de linhas omitidas ou de exibição alternativa e verifique em outro app. <a class="workflow-map-full" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O dosya detecta vírgula, ponto e vírgula ou tabulação na primeira linha, fora do texto entre aspas. Aceita campos entre aspas, aspas duplicadas como escape, separadores dentro de aspas e quebras de linha em campos entre aspas.

## Etapas

1. Abra o CSV ou TSV e confirme o nome do arquivo, o tamanho, o indicador de bloqueio e o cabeçalho da tabela.
2. Leia o resumo **_N_ linhas x _M_ cols** no cabeçalho. A contagem de linhas não inclui o cabeçalho.
3. Role na horizontal para ver as colunas seguintes e na vertical para percorrer as linhas de dados exibidas.
4. Compare o cabeçalho e vários valores específicos com a origem que produziu o arquivo.
5. Se aparecer **+ _N_ linhas. Salve o arquivo para ver tudo.**, trate a tabela no app como uma amostra.
6. Salve o arquivo quando permitido e abra-o em um app de planilhas antes de tomar decisões que exijam todas as linhas ou o conteúdo completo de uma célula longa.

### Limites de exibição

A tabela exibe no máximo 300 linhas de dados após o cabeçalho. Ainda informa o total de linhas interpretadas e quantas foram omitidas. A largura das colunas é estimada pelo cabeçalho e pelas primeiras 20 linhas exibidas, entre 72 e 208 pixels. Cada célula mostra uma linha.

Sem separador detectável, com só um registro ou só uma coluna, o arquivo aparece na tela de texto com linhas numeradas. Uma marca de ordem de bytes do Excel no início é removida antes da interpretação.

Arquivos acima de 200 KiB não são lidos pelo JavaScript. Quando é permitido baixar, a ação principal passa a ser **Salvar no celular**. Um CSV grande demais em modo só visualização não pode ser exportado. Peça ao proprietário uma alteração de acesso para obtê-lo.

## Resultado esperado

Dados estruturados compatíveis aparecem em uma tabela com rolagem nos dois sentidos e contagens reais de linhas e colunas. Dados sem estrutura suficiente aparecem como texto. Para conferir linhas além das 300 exibidas ou células longas cortadas, consulte o arquivo original.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Baixe arquivos no celular](/files/mobile-download-file)
