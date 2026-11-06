---
{
  "articleId": "hc-mobile-preview-code-markdown",
  "locale": "pt-br",
  "revision": 1,
  "title": "Veja a prévia de código-fonte ou Markdown no celular",
  "summary": "Veja prévias de código ou Markdown no celular até o limite de 200 KiB. Use as ferramentas de quebra de linha, cópia e compartilhamento e conheça os recursos Markdown compatíveis.",
  "category": "files",
  "articleSlug": "mobile-preview-code-markdown",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/TextStage.tsx, apps/mobile/src/viewer/codeHighlight.ts, apps/mobile/src/viewer/stages/MarkdownStage.tsx, apps/mobile/src/viewer/markdown.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "prévia de código e Markdown no celular",
    "prévias de documentos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e77c60349ea6d1e54d37bef4cf15b51394ca4bcadc4b2c7dd463e5271130ff3"
}
---
O dosya só exibe prévias de arquivos classificados como texto dentro do app quando o tamanho declarado é de até 200 × 1024 bytes. Arquivos maiores indicam que o tamanho é excessivo e oferecem **Salvar no celular** quando é permitido baixar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia de código e Markdown: tipo de arquivo, limite de 200 KiB, tela de sintaxe ou Markdown formatado, controles de quebra e rolagem e alternativa Save." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da prévia de código e Markdown: abra um arquivo de texto compatível, confirme a tela e o número de linhas, use a quebra de linha ou a rolagem, confira os limites de exibição e salve quando necessário. <a class="workflow-map-full" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Arquivos de código-fonte usam uma tela com tipografia monoespaçada, linhas numeradas e cores simples para a sintaxe. O Markdown usa uma tela de documento formatado em vez de mostrar o código-fonte bruto.

## Etapas

1. Abra o arquivo e confirme a extensão, o tamanho, o indicador de bloqueio e o número de linhas.
2. Para código, confira as linhas coloridas conforme a linguagem e use **Quebrar linhas** ou a rolagem horizontal.
3. Use **Copiar** ou **Compartilhar** na barra de código só após confirmar que todo o conteúdo foi carregado.
4. No Markdown, compare títulos, ênfase, listas, citações, links, linhas divisórias, código no texto e blocos de código delimitados com a intenção do original.
5. Trate recursos Markdown incompatíveis como texto de parágrafo simples. Não presuma que a exibição siga todo o CommonMark.
6. Se o arquivo passar de 200 KiB ou a prévia falhar, salve-o quando permitido e abra-o em um editor próprio para ele.

### Classificação de código

O dosya reconhece marcação comum, JavaScript/TypeScript, CSS, Java/Kotlin/Swift/família C, Go/Rust, JSON, SQL, YAML/TOML/INI, shell, Python/Ruby/Lua e várias extensões de texto simples. O realce funciona por linha, sem manter o estado do analisador. Por isso, textos ou comentários com várias linhas podem ter cores imprecisas. É uma ajuda à leitura, não um compilador.

### Recursos Markdown compatíveis

A exibição aceita títulos visuais dos níveis 1–3, parágrafos, negrito, itálico, código no texto, links externos seguros, blocos de código delimitados, blocos de citação, listas ordenadas ou não e linhas divisórias. Títulos de níveis maiores usam o estilo do nível 3. Tabelas, imagens e estruturas aninhadas não são interpretadas como blocos formatados e aparecem como texto legível.

Só URLs externas seguras abrem no navegador do sistema. Arquivos em modo só visualização podem ser lidos, mas não salvos. Os bytes restritos ficam fora do cache persistente em disco.

## Resultado esperado

Arquivos compatíveis de até 200 KiB abrem como código legível com realce ou Markdown formatado, no tema do app. Conteúdo longo ou incompatível continua acessível pela rolagem, pela exibição como texto simples ou por uma cópia externa, se permitida.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Baixe arquivos no celular](/files/mobile-download-file)
