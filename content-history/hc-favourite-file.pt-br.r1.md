---
{
  "articleId": "hc-favourite-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicionar um arquivo aos Favoritos",
  "summary": "Adicione um atalho de arquivo aos Favoritos na página Arquivos, entenda as regras de visibilidade e espaço de trabalho e resolva falhas de atualização da estrela ou da lista.",
  "category": "files",
  "articleSlug": "favourite-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/files/FileActionsSheet.tsx, apps/mobile/src/files/mutationHooks.ts, apps/api/src/pages/api/favourites.ts e apps/api/src/pages/api/favourites.unit.test.ts. Nenhum favorito foi adicionado pelo serviço em produção.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "arquivo favorito",
    "favoritos e grupos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f27526bb4c2e639856b3f79965dfc47634b7e889383120035fb4a0f48cf97"
}
---
Um favorito é uma referência pessoal a um arquivo já existente na nuvem. Não consome armazenamento extra, não move o arquivo e não é compartilhado com outros membros do espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-file-workflow-map-2026-10-14.webp" alt="Fluxo de favorito de arquivo com menu Files, comando Add to favourites, estrela preenchida e atalho na barra lateral." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adicione a referência pelo próprio arquivo e confira a estrela preenchida e o item pessoal na barra lateral. <a class="workflow-map-full" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Selecione o espaço de trabalho desejado e abra **Arquivos**.
- A função precisa dar acesso à página **Arquivos**. Favoritos não estão disponíveis para membros restritos a uma pasta. Uma chave de API fixada em outro espaço de trabalho é recusada.
- Localize um arquivo não excluído e visível. Um arquivo oculto para você retorna “File not found”. Um arquivo sob uma pasta com bloqueio completo ainda não aberta retorna “folder_locked”.

## Passos

1. No navegador, abra o menu de ações do arquivo e escolha **Adicionar aos favoritos**. Você também pode usar a estrela no cartão da grade ou no visualizador completo.
2. No celular, abra o painel de ações do arquivo e toque em **Adicionar aos favoritos**. O reprodutor de áudio usa o rótulo de acessibilidade **Favoritar** para a mesma referência pessoal.
3. Aguarde o fim da requisição. O navegador só preenche a estrela após o servidor aceitar a adição. No celular, as consultas de Arquivos e Favoritos são atualizadas após o sucesso.
4. Na barra lateral esquerda do navegador, expanda **Favoritos** e localize o nome do arquivo. No celular, abra **Configurações → Favoritos**.
5. Abra o item e confirme que ele aponta para o mesmo ID, nome e caminho do arquivo no espaço de trabalho.

A API permite um registro de favorito por usuário e arquivo. Uma requisição duplicada retorna “Already in favourites” com status 409. Após o sucesso, o cliente comum muda o controle para remover, evitando uma segunda adição pelo uso normal.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Barra lateral de organização de Files com um arquivo marcado com estrela sob o título pessoal Favourites." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Um favorito abre o objeto original. Não é um arquivo copiado nem outro local de armazenamento. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O arquivo escolhido tem uma estrela preenchida e aparece na sua lista pessoal de Favoritos. Caminho da pasta, bytes, versões, estado de compartilhamento, comentários e uso de armazenamento não mudam.

Se o arquivo depois ficar oculto para você ou sob uma pasta com bloqueio completo que você não desbloqueou, o dosya retira o atalho da lista sem excluir o registro salvo do favorito. Ele pode reaparecer quando o acesso voltar.

## Solução de problemas

**A estrela não aparece.** Abra um arquivo não excluído, em vez de uma pasta ou item da lixeira. O fluxo de trabalho revisado do navegador oferece favoritos para arquivos.

**A notificação mostra “Não foi possível atualizar os favoritos.”** O navegador mantém o estado anterior. Confira a conexão, sua participação no espaço de trabalho, o acesso a Arquivos e os bloqueios das pastas superiores. Tente de novo uma vez.

**A barra lateral não mudou.** Atualize Arquivos ou mude para outro espaço de trabalho e volte. A página e a barra lateral mantêm estados separados e se sincronizam após uma requisição bem-sucedida.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Buscar arquivos](/files/search-files)
