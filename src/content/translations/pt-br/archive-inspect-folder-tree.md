---
{
  "articleId": "hc-archive-inspect-folder-tree",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira a árvore de pastas de um arquivo compactado",
  "summary": "Expanda a hierarquia com segurança, entenda pastas implícitas e caminhos normalizados e use o filtro e os limites de listagem antes de abrir entradas aninhadas.",
  "category": "files",
  "articleSlug": "archive-inspect-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts e apps/api/src/lib/container/iso/directory.ts. A indexação de arquivos compactados em produção não foi testada novamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "conferir árvore de pastas de arquivo compactado",
    "detalhes de inspeção e extração de arquivos compactados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d2b858ec73690b910b980935561e2a3676d837e54aea0277dfc11d9e271bb69"
}
---
A prévia do arquivo compactado monta uma hierarquia segura a partir dos registros de diretório e começa com as pastas fechadas. Pode mostrar pastas explícitas e pastas superiores deduzidas dos caminhos aninhados das entradas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para conferir a árvore: abrir o contêiner, expandir um nível de pastas por vez, filtrar entradas retornadas e conferir o caminho completo normalizado antes de abrir uma entrada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para conferir a árvore: abra o contêiner, expanda um nível de pastas por vez, filtre entradas retornadas e confira o caminho completo normalizado antes de abrir uma entrada. <a class="workflow-map-full" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- A prévia no navegador reconhece ZIP e conteúdo ISO 9660 armazenado como `.iso` ou `.img`. EPUB e CBZ usam leitores separados.
- A listagem lê intervalos do diretório do arquivo compactado em vez de extrair o conteúdo das entradas. A inspeção em si é só para leitura.
- Confirme a versão selecionada. As respostas do índice podem ficar em cache privado por 3.600 segundos. O número da versão faz parte da requisição.

## Etapas

1. Abra o contêiner em **Arquivos**. Aguarde o número de entradas, o tamanho do arquivo compactado e o tipo de contêiner aparecerem acima de **Conteúdo do arquivo**.
2. Expanda o primeiro diretório. Continue um nível por vez. Use Enter ou Espaço quando o foco do teclado estiver na linha de uma pasta.
3. Compare cada trecho das pastas superiores antes de selecionar um arquivo final. A árvore põe diretórios antes de arquivos e compara nomes em ordem natural, sem diferenciar maiúsculas e minúsculas. Assim, sequências como `2` e `10` continuam legíveis.
4. Use **Filtrar entradas** em uma hierarquia longa. O filtro abre as pastas superiores necessárias para mostrar os resultados, mas só busca nas entradas retornadas pelo servidor.
5. Selecione o arquivo final desejado. Confirme o caminho completo, o tamanho e o indicador de disponibilidade antes de ver a prévia, baixar ou salvar.


### Como os caminhos aparecem

Barras invertidas são convertidas em `/`. Trechos vazios, `.` e `..` são descartados. Caracteres de controle e de formatação bidirecional são removidos dos nomes exibidos. Por isso, uma pasta deduzida pode aparecer mesmo sem um registro de diretório separado no arquivo compactado. As operações usam o índice numérico fornecido pelo servidor. O caminho exibido descreve a entrada, não um destino local de extração.

O processamento dos diretórios ZIP e ISO tem, em cada caso, limite de 20.000 entradas e 16 MiB de dados de diretório. Os nomes decodificados têm limite conjunto de 2 MiB e a navegação ISO permite no máximo 400 leituras de diretório. **Mostrando as primeiras X de Y entradas** indica árvore incompleta. **O arquivo compactado é grande demais para listar.** indica que você deve baixar o original e usar uma ferramenta local confiável para arquivos compactados.

## Resultado esperado

As linhas expandidas identificam a entrada desejada por toda a hierarquia normalizada. Só expandir, filtrar e selecionar nós não cria arquivos extraídos nem altera o objeto original.

## Guias relacionados

- [Confira um arquivo compactado antes de extrair arquivos](/files/archive-preview)
- [Confira caminhos aninhados em arquivos compactados](/files/archive-review-nested-paths)
