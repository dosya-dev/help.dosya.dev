---
{
  "articleId": "hc-favourite-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicionar uma pasta aos Favoritos",
  "summary": "Adicione um atalho de pasta pela API REST do dosya. Os clientes atuais para web e celular oferecem favoritos de arquivos, mas não um controle para favoritar pastas.",
  "category": "files",
  "articleSlug": "favourite-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local em 2026-10-14: apps/api/src/pages/api/favourites.ts, apps/api/src/pages/api/favourites.unit.test.ts, apps/api/src/lib/access/rest-scope.ts, apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/mobile/src/files/FolderActionsSheet.tsx, apps/mobile/src/files/api.ts e apps/mobile/app/favourites.tsx. Nenhuma alteração pela API foi enviada à produção.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "pasta favorita",
    "favoritos e grupos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9fb3526238870cb021450bc10e6a4dbce0a6e3a033a554698259ec3e1f9eef64"
}
---
O modelo de dados atual permite favoritos pessoais de pastas, mas os menus de arquivos revisados na web e no celular não oferecem **Adicionar aos favoritos** para pastas. Use um grupo pessoal para um fluxo de trabalho só pela interface gráfica. Usuários avançados podem criar a referência da pasta pela API REST.

Um favorito de pasta aponta para a pasta existente. Não copia seu conteúdo, não muda sua pasta superior, não consome mais armazenamento nem dá acesso a outras pessoas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" alt="Fluxo REST de favorito de pasta: dos IDs de espaço de trabalho e pasta à referência pessoal conferida na lista do celular ou na resposta da API." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crie uma referência de pasta com uma credencial de API de escopo completo, fixada no espaço de trabalho. Depois consulte-a sem mudar a árvore de pastas. <a class="workflow-map-full" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Prefira **Adicionar grupo** para criar um atalho só pelo cliente. Grupos estão disponíveis para pastas nos menus de arquivos do navegador e do celular.
- Para a rota POST, obtenha os IDs do espaço de trabalho e da pasta não excluída. Use uma chave de API Bearer com escopo `full`, acesso à API e fixada nesse mesmo espaço de trabalho. Os escopos restritos `read`, `upload`, `clipper` ou `wp_site` não podem executar esse POST.
- O proprietário da chave precisa ser membro do espaço de trabalho sem restrição a uma pasta. POST verifica participação, visibilidade do alvo e a cadeia de pastas superiores com bloqueio completo, mas não exige a permissão da função para acessar a página Arquivos.
- Ler o resultado exige mais: GET `/api/favourites` recusa membros restritos a uma pasta e exige acesso à página Arquivos antes de retornar linhas visíveis e desbloqueadas.
- Mantenha a credencial fora do histórico do terminal, das capturas de tela e das mensagens ao suporte.

## Passos

1. Guarde o segredo em uma variável de ambiente protegida e envie esta requisição com seus IDs reais:

       curl --fail-with-body --request POST "https://api.dosya.dev/api/favourites" \
         -H "Authorization: Bearer $DOSYA_API_KEY" \
         -H "Content-Type: application/json" \
         --data '{"workspace_id":"ws_...","folder_id":"fld_..."}'

2. A primeira adição bem-sucedida retorna HTTP 201 com um objeto contendo ok: true e o ID do novo registro de favorito.
3. Confira com GET /api/favourites?workspace_id=ws_.... Se a função tiver acesso à página Arquivos, o objeto correspondente aparece no array folders com folder_id, folder_name, ID da pasta superior e data e hora de criação reais.
4. No celular, **Configurações → Favoritos** pode mostrar as linhas de pastas retornadas pela API. A barra lateral do navegador só lê o array files da resposta e não mostra a pasta.
5. Abra a pasta no celular ou pelo caminho comum em Arquivos e confirme o caminho de navegação e o conteúdo originais.

Um segundo POST para a mesma conta e pasta retorna HTTP 409 com “Already in favourites.” Um alvo desconhecido ou oculto responde “Folder not found.” Um bloqueio completo de pasta superior gera “folder_locked”, e uma credencial ligada a outro espaço de trabalho recebe “This API key is pinned to a different workspace.”

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Controles de organização ilustrando Add to group como alternativa para uma pasta sem controle gráfico de favorito." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Para a navegação diária, um grupo pessoal oferece o atalho da pasta nos clientes gráficos atuais. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O servidor salva um registro pessoal de favorito para a pasta. A pasta de origem fica no mesmo caminho, com conteúdo e permissões intactos. Quem passa pelas verificações de participação e acesso a Arquivos do GET pode ler o registro. O celular pode exibi-lo, mas a barra lateral atual do navegador não.

Remover é reversível e afeta só a referência: chame DELETE /api/favourites com os mesmos workspace_id e folder_id. Depois use POST de novo se precisar restaurá-la.

## Solução de problemas

**Não há estrela para pastas em Arquivos.** Esse é o comportamento atual esperado dos clientes. Escolha **Adicionar grupo** ou use a requisição REST acima.

**POST é recusado antes de chegar à pasta.** Confirme que a chave Bearer tem escopo `full` e acesso à API. Operações REST que não são GET exigem escopo completo por padrão, salvo exceção explícita mais restrita na rota. POST de favoritos não tem essa exceção.

**GET retorna “Not a member” ou recusa de acesso a Arquivos.** Confira o ID do espaço de trabalho, a fixação da chave, a participação ativa, a ausência de restrição a uma pasta e a permissão da função para a página Arquivos. Essas regras de GET não invalidam retroativamente uma referência criada com sucesso por POST.

**A requisição informa uma duplicata.** Não tente de novo. Leia o registro de favorito existente. O servidor permite uma referência por usuário e pasta.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Buscar arquivos](/files/search-files)
