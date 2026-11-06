---
{
  "articleId": "hc-desktop-archive-viewer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Explore um arquivo compactado no app para computador",
  "summary": "Explore arquivos compactados ZIP e imagens ISO/IMG sem extrair o contêiner inteiro. Pré-visualize entradas aceitas e salve no dosya pastas com até 500 arquivos.",
  "category": "desktop",
  "articleSlug": "desktop-archive-viewer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/desktop/src/renderer/lib/archive-tree.ts, apps/desktop/src/renderer/lib/archive-save.ts, apps/api/src/lib/archive-entries.ts, apps/desktop/src/renderer/components/files/ArchiveViewer.test.tsx, apps/desktop/src/renderer/lib/archive-tree.test.ts e apps/desktop/src/renderer/lib/archive-save.test.ts. Conferidos contêineres e métodos de compressão aceitos, limite de texto de 2 MiB, exibição de 200.000 caracteres, limite de 500 arquivos por pasta salva e texto dos erros. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "visualizador de arquivos compactados no computador",
    "visualizador de arquivos no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "6bddba2521e2416142200782207e2b130558578ee6536e5539fd60ca7a439fcc"
}
---
O visualizador de arquivos compactados no app para computador lista arquivos ZIP e imagens de disco ISO/IMG sem antes extrair o contêiner inteiro numa pasta local. A navegação é somente leitura. **Baixar este arquivo**, **Salvar no dosya** e **Salvar tudo no dosya** têm efeitos distintos.

<figure class="help-screenshot"><a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp" alt="Árvore de arquivo compactado ZIP ou imagem de disco, com pré-visualização de entradas e ações para baixar e salvar no dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Explore as entradas sem extrair tudo. Depois escolha deliberadamente entre um download local e uma nova cópia na nuvem. <a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra um arquivo `.zip`, `.iso` ou `.img` que possa visualizar. EPUB e CBZ usam o leitor. A pré-visualização de ZIP aceita o método 0, sem compressão, e o método 8, deflate. Entradas criptografadas continuam listadas, mas não podem ser abertas.

## Etapas

1. Abra o arquivo compactado e confira a quantidade de entradas e seu tamanho. Pastas começam recolhidas para não expandir árvores muito grandes de uma vez.
2. Expanda o diretório necessário e selecione uma entrada. Imagens, vídeo, áudio, PDF e textos aceitos podem ser pré-visualizados se a entrada puder ser lida.
3. Para texto, a entrada descompactada deve ter no máximo **2 MiB**. A exibição é cortada após **200.000 caracteres**, embora a requisição processe a entrada selecionada inteira.
4. Escolha **Baixar este arquivo** para gravar essa entrada pelo fluxo de salvamento do sistema.
5. Escolha **Salvar no dosya** para uma entrada ou **Salvar tudo no dosya** para uma pasta. Escolha um destino no espaço de trabalho ativo. Salvar uma pasta aceita no máximo **500 arquivos**. As cópias na nuvem consomem armazenamento e podem ser excluídas depois como arquivos comuns.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Biblioteca do dosya no computador com o arquivo compactado de origem e eventuais cópias extraídas salvas explicitamente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Entradas salvas aparecem como arquivos independentes na nuvem só após uma ação explícita Save to dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O aviso de conclusão informa quantas entradas foram salvas, ignoradas ou tiveram falha, além do cancelamento quando aplicável. Só listar ou pré-visualizar não cria arquivos extraídos na nuvem.

## Resultado esperado

A árvore mostra entradas seguras indexadas sem descompactar o contêiner inteiro. Salvar explicitamente cria novos itens no dosya no destino escolhido. Baixar cria apenas arquivos locais.

## Solução de problemas

Para status 422, o visualizador diz **“Este arquivo não é um ZIP válido.”** ou a mensagem equivalente para imagem de disco. Status 413 mostra **“O arquivo compactado é grande demais para listar.”** Outras falhas de índice mostram **“Não foi possível abrir o arquivo compactado.”** Use **Baixar o arquivo** se o contêiner não for aceito ou estiver danificado.

Uma pasta grande demais mostra **“Esta pasta tem … arquivos. Salve em pastas menores, com até 500 arquivos, ou baixe o arquivo compactado.”** Entradas criptografadas e métodos de compressão ZIP não aceitos precisam ser extraídas com outra ferramenta.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Pré-visualize arquivos](/files/preview-files)
