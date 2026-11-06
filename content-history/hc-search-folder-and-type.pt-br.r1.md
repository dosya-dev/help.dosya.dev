---
{
  "articleId": "hc-search-folder-and-type",
  "locale": "pt-br",
  "revision": 1,
  "title": "Combinar uma pasta com um filtro de tipo de arquivo",
  "summary": "Combine o caminho de navegação da pasta ativa com o tipo na barra lateral de Arquivos e a pesquisa dessa visualização. Entenda quando Imagens, Vídeos e Documentos abrangem todas as pastas.",
  "category": "files",
  "articleSlug": "search-folder-and-type",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/files-params.ts, apps/web/src/lib/files-request.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Correção pontual do rótulo de pesquisa verificada em 2026-10-22 em apps/web/src/pages/files.tsx e apps/web/src/components/library/library-view.tsx: bibliotecas usam um texto de pesquisa específico por tipo, e a visualização comum de pasta usa Pesquisar arquivos. O passo 4 agora cita o campo da visualização atual, sem afirmar que um único texto serve para todas. A data de revisão do artigo completo e as capturas existentes mantêm o alcance original. Nenhuma pesquisa foi executada em produção.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "pesquisar pasta e tipo",
    "detalhes da pesquisa avançada de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "802316ca2bedc13689deaad0244d740d048e51e554049f0860c6b7a619a81759"
}
---
O filtro por pasta e tipo fica na página **Arquivos** da web, não nos resultados da pesquisa global. A URL de Arquivos registra pasta, filtro, consulta e página como estado explícito da visualização.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho por pasta e tipo: abra o caminho desejado, considere bibliotecas de todo o espaço de trabalho, confira o caminho de navegação ou o rótulo de todas as pastas e abra só o resultado no alcance correto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho por pasta e tipo: abra o caminho desejado, considere bibliotecas de todo o espaço de trabalho, confira o caminho de navegação visível ou o rótulo de todas as pastas e abra só o resultado no alcance correto. <a class="workflow-map-full" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Um filtro comum do servidor continua ativo ao navegar por pastas. **Imagens**, **Vídeos** e **Documentos** são bibliotecas que abrangem todas as pastas por definição. O cabeçalho informa **todas as pastas**. O parâmetro da pasta anterior é mantido apenas para permitir voltar a ela ao sair da biblioteca.

## Passos

1. Abra **Arquivos** e use o caminho de navegação para chegar à pasta que deseja pesquisar.
2. Escolha o tipo na barra lateral e leia o cabeçalho principal antes de presumir que a pasta ainda limita os resultados.
3. Em **Imagens**, **Vídeos** ou **Documentos**, leve em conta o alcance explícito de **todas as pastas** ou volte a **Tudo** para obter uma listagem da pasta.
4. Digite o nome do arquivo sem a extensão no campo de pesquisa da visualização atual e aguarde a atualização da URL em 300 ms.
5. Confira o caminho de navegação ou o rótulo **todas as pastas** da biblioteca junto com a linha ativa da barra lateral.
6. Abra o resultado só quando o alcance visível e o tipo de arquivo corresponderem à tarefa desejada.

Entrar ou sair de **Excluídos** remove a seleção da pasta ativa, pois as pastas da lixeira têm outro significado. Abrir um grupo limpa a seleção de pasta e o filtro, porque grupos são coleções sem hierarquia. A paginação reinicia sempre que a consulta ou o estado de navegação muda.

## Resultado esperado

A lista de resultados reflete o alcance indicado na página Arquivos. Uma listagem comum permanece na pasta do caminho de navegação. Uma biblioteca por tipo informa corretamente que pesquisa em todas as pastas.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Filtrar a pesquisa por tipo de arquivo](/files/search-file-type)
