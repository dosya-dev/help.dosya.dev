---
{
  "articleId": "hc-desktop-find-in-text",
  "locale": "pt-br",
  "revision": 1,
  "title": "Busque texto na pré-visualização de arquivo no computador",
  "summary": "Busque sem diferenciar maiúsculas e minúsculas na pré-visualização de texto simples do computador. Percorra resultados em ciclo. Entenda o limite de 2 MiB da pré-visualização e o de 300 Ki-caracteres da coloração de sintaxe.",
  "category": "desktop",
  "articleSlug": "desktop-find-in-text",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/TextFindBar.tsx, apps/desktop/src/renderer/lib/use-in-file-find.ts e apps/desktop/src/renderer/lib/find-matches.ts. Conferidos resultados sem diferenciar maiúsculas e minúsculas nem sobrepor ocorrências, navegação em ciclo, rótulos exatos, limite de pré-visualização de 2 MiB, coloração de sintaxe até 300 × 1.024 unidades de código UTF-16 e amostra binária de 8.192 caracteres. Não foi encontrado teste específico dessa busca no computador. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "buscar texto em arquivo no computador",
    "visualizador de arquivos no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "82e38fe9c16c0c509a2fb2ee9ac611b2292dc092f1155848175ee96368944e8a"
}
---
A busca só examina o conteúdo exibido pelo visualizador de texto simples do computador. Compara sem diferenciar maiúsculas e minúsculas, destaca cada resultado sem sobreposição e nunca altera o arquivo na nuvem.

<figure class="help-screenshot"><a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp" alt="Barra Find no texto pré-visualizado com campo de busca, contador do resultado atual e controles anterior/próximo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Find destaca resultados no texto exibido sem diferenciar maiúsculas e minúsculas. A navegação anterior/próxima volta ao outro extremo. <a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra texto simples ou código de até **2 MiB**, como TXT, JSON, XML, registros, YAML, TOML, INI, extensões comuns de código-fonte, HTML ou CSS. Só há coloração de sintaxe em textos exibidos com até **300 × 1.024 unidades de código UTF-16**. Textos maiores ainda aceitos continuam pesquisáveis sem essa coloração. Markdown usa seu próprio visualizador de conteúdo renderizado/código-fonte. CSV usa Office Preview. Nenhum dos dois tem esta barra de busca no arquivo.

## Etapas

1. Com a pré-visualização aberta, escolha **Editar → Buscar** ou pressione **Ctrl+F** no Windows/Linux ou **Command+F** no macOS.
2. Digite o texto em **Buscar no arquivo**. O contador passa a mostrar `current/total`. Uma busca sem resultado mostra **Sem resultados**.
3. Pressione **Enter** ou **Next** para avançar. Use **Shift+Enter** ou **Previous** para voltar. Após a última ocorrência, volta à primeira. Antes da primeira, vai à última.
4. Pressione **Esc** para fechar a busca e limpar os destaques.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Lista de arquivos do dosya no computador para abrir texto aceito dentro do limite de pré-visualização de 2 MiB." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Find só fica ativo após o arquivo abrir com sucesso como pré-visualização de texto exibido. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A busca ocorre no documento exibido e não envia a consulta como edição de arquivo. Sair do visualizador também remove os destaques temporários.

## Resultado esperado

Cada ocorrência visível correspondente ao texto digitado fica destacada. O resultado ativo avança na ordem do documento, voltando ao outro extremo ao passar do limite.

## Solução de problemas

Se **Buscar** não estiver disponível, o arquivo pode estar aberto em Markdown, Office Preview ou outro visualizador especializado, em vez do visualizador de texto simples. Acima de 2 MiB, o arquivo de texto oferece download em vez de conteúdo pesquisável.

**“Este arquivo não pode ser exibido como texto.”** significa que foram detectados dados binários nos primeiros 8.192 caracteres. **“Não foi possível ler o arquivo.”** indica falha na requisição do texto original. Confirme o acesso e a conexão e reabra o arquivo.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Pré-visualize arquivos](/files/preview-files)
