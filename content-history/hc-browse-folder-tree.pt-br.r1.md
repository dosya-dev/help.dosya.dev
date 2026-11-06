---
{
  "articleId": "hc-browse-folder-tree",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegar por uma árvore de pastas profunda",
  "summary": "Navegue pelos caminhos de Arquivos e árvores de destino, com expansão sob demanda, busca após 250 ms, limite de 50 resultados, escopo da função e confirmação.",
  "category": "files",
  "articleSlug": "browse-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/components/folder-tree.tsx e apps/web/src/lib/folders.ts. A navegação em produção não foi testada novamente. Correção pontual do estado vazio conferida em 2026-10-22 em apps/web/src/components/folder-tree.tsx: a lista vazia da raiz mostra um indicador de carregamento enquanto rootsLoading é true. Depois dessa verificação, o rótulo do estado vazio é Ainda não há pastas. A data de revisão do artigo completo e as capturas mantêm seu escopo original. Nenhuma navegação em produção foi executada.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "navegar pela árvore de pastas",
    "gerenciamento de pastas",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5f49b5fc682cc963a8326f317280332b9b1e8c5b68fdeec22108df23e4af87a"
}
---
O dosya exibe pastas em duas interfaces relacionadas: a visualização principal de **Arquivos** abre um local por vez com caminhos de navegação. As janelas de mover e salvar mostram uma árvore de destino carregada sob demanda.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de navegação: siga o caminho em Files, expanda pastas sob demanda no seletor, busque após 250 ms, selecione o destino exato e confirme uma vez." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de navegação por pastas: siga o caminho em Files, expanda pastas sob demanda no seletor, busque após 250 ms, selecione o destino exato e confirme uma vez. <a class="workflow-map-full" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

### Antes de começar

- Confirme o espaço de trabalho ativo. **Raiz** é o local mais alto que sua função atual pode acessar. Membros com acesso restrito a uma pasta não saem da pasta de acesso restrito atribuída.
- Ramos bloqueados, ocultos ou inacessíveis por outro motivo podem não aparecer ou ter o acesso recusado.
- Abrir e selecionar pastas são ações apenas de leitura até que uma ação como **Move here** ou **Salvar aqui** seja confirmada.

## Etapas

1. Em **Arquivos**, abra a linha de uma pasta. O painel de conteúdo passa a mostrar essa pasta, e o caminho de navegação inclui seu nome.
2. Continue por cada segmento. Use o caminho de navegação para voltar a uma pasta ancestral conhecida e conferir se o painel visível corresponde ao caminho esperado.
3. Quando uma operação de mover ou salvar abrir um seletor, expanda **Raiz** ou uma pasta visível. As pastas filhas carregam um nível por vez, sob demanda, sem baixar a árvore inteira do espaço de trabalho.
4. Para uma hierarquia longa, digite em **Buscar pastas…**. A busca espera 250 ms após a digitação e retorna no máximo 50 resultados do servidor com o contexto das pastas ancestrais.
5. Selecione a linha do destino exato. Se a criação for permitida, use **Criar pasta em “name”** ou **Criar pasta na raiz**. O sucesso mostra **Pasta criada** e **“name” já pode ser usada.**
6. Pressione o botão de confirmação da operação só depois de conferir a pasta destacada e o caminho de navegação. Fechar a janela antes de confirmar mantém os arquivos inalterados.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Janela Move to folder com Search folders, Root, Projects selecionada, duas pastas irmãs, New folder in Projects, Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>O seletor mostrado destaca **Projects** abaixo de **Root**. Nada é movido até que o botão **Move** visível seja pressionado. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

### Estados de erro e de lista vazia

Após carregar, uma lista vazia na raiz mostra **Ainda não há pastas**. A busca pode mostrar **Nenhuma pasta corresponde a “query”**. Se a criação falhar, aparece **Não foi possível criar a pasta**. Se uma função ou um bloqueio mudou com o seletor aberto, atualize o espaço de trabalho e refaça o caminho, sem presumir que a linha desatualizada permite gravação.

Selecionar uma pasta no seletor não muda o local principal em Arquivos. Navegar no painel principal não confirma uma movimentação nem o salvamento de arquivo compactado pendentes.

## Resultado esperado

O caminho de navegação de Arquivos identifica o local do conteúdo aberto, enquanto o seletor destaca o destino acessível desejado. Nenhum objeto muda de local até que você confirme a operação separadamente e ela seja concluída.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos ou pastas](/files/move-and-rename)
