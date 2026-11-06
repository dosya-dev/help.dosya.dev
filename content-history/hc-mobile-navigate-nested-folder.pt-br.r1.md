---
{
  "articleId": "hc-mobile-navigate-nested-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegue até uma pasta muito aninhada no celular",
  "summary": "Chegue a uma pasta muito aninhada usando o cabeçalho do espaço de trabalho, o título da pasta atual e a pilha de navegação. Considere que a busca abrange todo o espaço de trabalho.",
  "category": "files",
  "articleSlug": "mobile-navigate-nested-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/app/(tabs)/(files)/index.tsx, apps/mobile/app/(tabs)/(files)/folder/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/src/files/FolderRow.tsx e apps/mobile/app/search.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "navegar em pasta aninhada no celular",
    "detalhes de navegação e busca no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccb30b4b7a0faad110bb2f3a3b833585e125e695eee962521cc89de2537e30a4"
}
---
A navegação por pastas no celular usa uma pilha de telas. Cada pasta abre uma nova rota, com seu nome no título do cabeçalho nativo. O navegador atual de **Arquivos** não mostra o caminho de navegação completo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de pastas aninhadas: confirmação do espaço de trabalho, linhas de pastas em sequência, título nativo atual, navegação Back e conferência final da lista de arquivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de pastas aninhadas: confirme o espaço de trabalho, abra cada pasta em ordem, confira o título atual e a quantidade de itens. Use Back se errar o caminho e confira a lista final. <a class="workflow-map-full" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

As linhas de pastas mostram nome, quantidade de itens, estado de bloqueio, estado oculto quando aplicável e uma seta. O botão de busca da tela da pasta pesquisa todo o espaço de trabalho ativo, não só a pasta atual.

## Etapas

1. Confirme o espaço de trabalho ativo no cabeçalho de **Arquivos** antes de entrar no caminho.
2. Abra a primeira pasta e confira se o nome dela aparece como título da tela.
3. Continue uma pasta por vez, comparando o nome e a quantidade de itens de cada linha com o caminho desejado.
4. Use a seta nativa de voltar assim que errar o caminho. Não há seletor de trechos do caminho de navegação.
5. No nível final, confira título, arquivos esperados, filtro, ordem e modo de lista ou grade.
6. Abra o arquivo desejado e confirme o nome e a prévia antes de salvar, compartilhar, mover ou excluir.

### Como a busca funciona dentro de uma pasta

A lupa no cabeçalho de uma pasta abre **Busca**, mas a consulta da API se limita ao espaço de trabalho ativo. Os resultados podem vir de outras pastas. As linhas da busca não mostram o caminho da pasta. Use tamanho, data de adição, prévia e detalhes para distinguir arquivos com nomes iguais.

### Estados de carregamento e acesso

**Arquivos não carregados** oferece **Repetir** e não significa uma pasta vazia. **Esta pasta está vazia** indica que a listagem funcionou, sem linhas visíveis. Um cadeado indica restrições de acesso. Uma função restrita a uma pasta pode não conseguir navegar acima ou fora da raiz atribuída.

Puxar para atualizar recarrega a pasta atual. A paginação busca páginas posteriores ao chegar perto do fim. Não conclua que todos os itens de uma pasta grande foram carregados antes de terminar o carregamento no rodapé.

## Resultado esperado

O cabeçalho nativo mostra a pasta atual em cada nível. Voltar retorna um nível na pilha de navegação. A lista final de arquivos pertence ao espaço de trabalho selecionado e à rota da pasta. A busca continua abrangendo todo o espaço de trabalho.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Mude de conta no celular](/account/mobile-switch-account)
