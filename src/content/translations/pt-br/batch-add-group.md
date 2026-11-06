---
{
  "articleId": "hc-batch-add-group",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicionar vários arquivos a um grupo",
  "summary": "Adicione vários arquivos a um grupo do dosya, um por vez, e entenda os limites de duplicação, acesso e pasta restrita e a ausência de um comando em lote.",
  "category": "files",
  "articleSlug": "batch-add-group",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/pages/files.tsx, apps/mobile/src/groups/AddToGroupSheet.tsx, apps/api/src/pages/api/groups/[id].ts e apps/api/src/pages/api/groups/index.ts. As atualizações de grupos em produção não foram testadas novamente.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "adicionar arquivos a grupo em lote",
    "ações de arquivos em lote",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "edf204b1deedbe58097288b121c03bc1b8f04eb95742cf76b2358f0d76b50d52"
}
---
O dosya ainda não tem um comando **Adicionar grupo** em lote. Os fluxos na web e no celular enviam um `file_id` ou um `folder_id` por requisição. Assim, vários arquivos precisam ser adicionados individualmente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para grupos: abra o diálogo Add to group de um item, escolha o grupo, aguarde o sucesso, repita por item e confira cada vínculo na barra lateral." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para grupos: abra o diálogo Add to group de um item, escolha o grupo, aguarde o sucesso, repita por item e confira cada vínculo na barra lateral. <a class="workflow-map-full" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Crie o grupo de destino no mesmo espaço de trabalho. Nomes de grupos têm no máximo 100 caracteres.
- Você precisa pertencer ao espaço de trabalho, conseguir ver o item e ser proprietário do grupo pessoal. O acesso restrito a uma pasta limita os itens à subárvore atribuída.
- Adicionar um item só altera metadados de organização. Não move, copia, renomeia, compartilha nem exclui esse objeto na nuvem.

## Passos

1. Em **Arquivos** na web, abra o menu de contexto do primeiro item e escolha **Adicionar grupo**. Não selecione várias linhas esperando uma ação de grupo em lote.
2. No diálogo **Adicionar grupo**, confira a linha **Selecione um grupo para nome** e escolha o grupo desejado.
3. Aguarde **Adicionado ao grupo** e o detalhe **Adição concluída: arquivo em nome-do-grupo.**
4. Repita as ações para cada arquivo adicional conferido. Mantenha uma lista de verificação, pois cada requisição tem sucesso ou falha de forma independente.
5. Abra o grupo pela barra lateral e compare os itens com a lista. Atualize antes de repetir uma ação com resultado incerto.
6. No celular, abra o painel de um item, use **Adicionar nome ao grupo** e escolha um grupo existente ou **Novo grupo**. O alvo continua sendo um só.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Lista Files do dosya em Acme Studio, com Groups na barra lateral e o grupo Q4 Launch com dois itens." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>O grupo visível **Q4 Launch** e seus dois itens na barra lateral são onde você confere cada adição individual repetida. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Erros e resultados parciais

Se não houver grupos, a web mostra **Nenhum grupo** e **Ainda não há grupos. Crie um na barra lateral.** Uma falha na listagem usa **Algo deu errado.** e **Não foi possível carregar seus grupos**. Uma falha ao adicionar mostra **Não foi possível adicionar arquivo ao grupo.** A API retorna `File already in this group` com 409 para duplicatas, mas a web pode mostrar uma notificação genérica.

Como cada arquivo usa uma requisição separada, uma interrupção pode deixar a seleção só parcialmente adicionada. As adições bem-sucedidas permanecem. Confira o grupo e retome só os itens ausentes. Remover um vínculo depois altera a lista do grupo, não o arquivo armazenado.

## Resultado esperado

O grupo escolhido contém cada arquivo adicionado por sua própria requisição bem-sucedida, sem vínculos duplicados. Todos os itens de origem ficam nas pastas originais, com os mesmos bytes e permissões.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Selecionar vários arquivos](/files/select-multiple-files)
