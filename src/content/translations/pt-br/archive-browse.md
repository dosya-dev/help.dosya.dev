---
{
  "articleId": "hc-archive-browse",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegue pelas pastas de um arquivo compactado",
  "summary": "Navegue por pastas e filtre entradas em ZIP, ISO e IMG sem extrair. Entenda os limites de listagem e os resultados parciais de arquivos compactados no dosya.",
  "category": "files",
  "articleSlug": "archive-browse",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts e apps/api/src/lib/container/iso/directory.ts. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "navegar em arquivo compactado",
    "ferramentas de arquivo compactado",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ba601d1236cda44ffd910a5e068d8b24677f7bda14235e593831853e1053669"
}
---
A árvore do arquivo compactado permite conferir caminhos aninhados sem criar pastas no dosya nem copiar bytes das entradas. No navegador e no app para computador, a árvore pode ser expandida e recolhida. No celular, aparece um nível por vez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-browse-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de navegação em arquivo compactado com diretórios fechados, filtro por nome, resultados aninhados e aviso de lista parcial." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Expanda só as pastas necessárias e use o filtro para mostrar os descendentes correspondentes sem extrair o arquivo compactado. <a class="workflow-map-full" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como a árvore funciona

O serviço lê registros do diretório central ZIP ou do diretório ISO 9660 e retorna entradas seguras para exibição. Ele identifica uma entrada pelo índice no diretório, não por um caminho de extração fornecido pelo cliente. A interface monta as pastas a partir dos nomes normalizados. Navegar só muda o estado local da interface. Não extrai o contêiner no armazenamento.

Cada diretório começa fechado e mostra o número de arquivos descendentes. Arquivos que podem ser abertos mostram o tamanho descompactado. Entradas protegidas por senha têm cadeado. Compressões incompatíveis têm outro indicador de indisponibilidade. Essas linhas desativadas ainda podem receber foco para que quem usa teclado ou leitor de tela ouça o motivo da recusa.

## Etapas

1. Abra o arquivo compactado e aguarde **Conteúdo do arquivo** substituir as linhas de carregamento.
2. Selecione a linha de uma pasta ou pressione Enter ou Espaço com o foco nela para expandi-la. Repita para diretórios mais internos.
3. Selecione a mesma linha de novo para recolher esse ramo. Recolher uma pasta não causa perda nem alteração de dados do arquivo compactado.
4. Para buscar um nome, digite parte dele em **Filtrar entradas**. O filtro não diferencia maiúsculas e minúsculas. Arquivos correspondentes continuam visíveis e suas pastas ancestrais abrem automaticamente durante a busca.
5. Limpe o campo para voltar às pastas que você abriu manualmente. O filtro não busca no conteúdo dos arquivos.
6. Se o fim da árvore mostrar **Mostrando as primeiras X de Y entradas**, o resultado está incompleto. Use a parte retornada para conferir nomes conhecidos ou baixe o arquivo compactado inteiro para obter a lista completa localmente.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Exemplo de arquivo de imagem que mostra o conteúdo acessado ao seguir um caminho aninhado na árvore de entradas do arquivo compactado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Após seguir um caminho aninhado, selecione um arquivo na ponta desse ramo e compare seu conteúdo visível com o nome mostrado ali. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites e arquivos compactados incomuns

Uma resposta contém no máximo 20.000 entradas. O processamento dos diretórios ZIP e ISO tem limite de 16 MiB. Os nomes decodificados juntos têm limite de 2 MiB e a navegação ISO, de 400 leituras de diretório. Exceder o limite de nomes ou entradas pode gerar lista parcial. Uma estrutura de diretório maior pode retornar 413 e orientar a baixar o arquivo compactado.

Um resultado vazio mostra **Este arquivo compactado está vazio.** O contêiner pode estar vazio de fato ou seus nomes impróprios para exibição podem ter sido removidos ao montar a árvore segura. Isso não cria uma pasta vazia no dosya.

Se um caminho conhecido não aparecer, primeiro limpe **Filtrar entradas**, reabra as pastas superiores e confira o aviso de lista parcial. Depois confirme que abriu a versão desejada. Baixe o arquivo original para conferir localmente quando os limites de diretório do servidor impedirem de propósito uma lista completa.

## Resultado esperado

A prévia mostra a hierarquia retornada e permite chegar à entrada segura desejada. Nenhum byte das entradas é transferido até você ver a prévia de um arquivo, baixá-lo ou salvá-lo. A navegação em si não altera o armazenamento na nuvem.

## Guias relacionados

- [Confira arquivos compactados](/files/archive-preview)
- [Veja prévias de arquivos](/files/preview-files)
