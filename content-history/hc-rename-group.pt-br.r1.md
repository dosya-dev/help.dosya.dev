---
{
  "articleId": "hc-rename-group",
  "locale": "pt-br",
  "revision": 1,
  "title": "Renomear um grupo de organização",
  "summary": "Renomeie um grupo pessoal no dosya para desktop, mantenha os arquivos e pastas fixados e resolva nomes vazios, longos demais, falta de acesso ou problemas ao salvar com segurança.",
  "category": "files",
  "articleSlug": "rename-group",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código em 2026-10-14 em apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/mobile/src/groups/api.ts, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id].ts e apps/api/src/pages/api/groups/[id].unit.test.ts. A renomeação não foi realizada em produção.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "renomear grupo",
    "favoritos e grupos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "1c0aa5f37e79914837af1afdc8f5d4b674bce53581525d2e1956b14c1d9f88fe"
}
---
Grupos são atalhos pessoais: só quem os criou pode vê-los, mesmo que várias pessoas estejam no mesmo espaço de trabalho. Renomear um grupo muda seu nome e mantém todos os arquivos e pastas fixados no lugar.

O controle para renomear está em **dosya para desktop**. A barra lateral do navegador e a tela **Meus grupos** no celular permitem criar, abrir ou excluir grupos, mas ainda não oferecem Renomear.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-group-workflow-map-2026-10-14.webp" alt="Caminho no dosya para desktop, da página Groups ao campo de nome e ao botão de confirmação para renomear um grupo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Renomeie o atalho pessoal no próprio lugar e compare a quantidade de itens antes e depois de salvar. <a class="workflow-map-full" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Abra o dosya para desktop, selecione o espaço de trabalho correto e escolha **Grupos** na barra lateral.
- Anote a quantidade atual de itens do grupo. Ele pode conter arquivos e pastas de locais diferentes nesse espaço de trabalho.
- Sua conta ainda deve ser membro do espaço de trabalho, ter acesso à página Arquivos e ser dona do grupo. Ser proprietário ou administrador do espaço de trabalho não permite editar o grupo de outra pessoa.

## Passos

1. Encontre o cartão do grupo e selecione o botão de lápis, cuja dica de ferramenta é **Renomear**.
2. Substitua o texto no campo de nome do cartão. Os espaços no início e no fim são removidos ao enviar.
3. Mantenha o nome entre 1 e 100 caracteres, sem esses espaços. O botão de confirmação fica desativado se o valor estiver vazio ou passar de 100 caracteres.
4. Selecione a marca de confirmação para salvar. Enter também envia um valor não vazio. Escape ou o botão X cancela a edição.
5. Aguarde a atualização da lista Grupos e reabra ou confira o cartão renomeado.

O servidor responde a um valor vazio com “Group name is required” e a um nome de 101 caracteres com “Group name too long.” Um grupo inexistente, excluído ou de outra pessoa gera “Group not found”. Um ex-membro recebe “Access denied.” A notificação de erro no computador mostra a mensagem do servidor e mantém a edição aberta para correção.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Área Groups para identificar um grupo pessoal e comparar a quantidade de itens fixados antes e depois da renomeação." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>O ponto colorido e a quantidade de itens identificam o mesmo grupo pessoal após a mudança de nome. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O cartão mostra o novo nome sem espaços nas pontas. A cor, a quantidade de itens, os arquivos e pastas fixados e o conteúdo armazenado permanecem iguais. Renomear não move dados nem altera o acesso de ninguém aos arquivos.

Não há um histórico separado para desfazer nomes de grupos. Se salvou o nome errado, selecione **Renomear** de novo e restaure o texto anterior.

## Solução de problemas

**Renomear não aparece.** Use o dosya para desktop. As telas de grupos do navegador e do celular não oferecem esse controle na versão analisada.

**O grupo desapareceu.** Confira o espaço de trabalho ativo e a conta conectada. Como os grupos são pessoais, mudar de conta mostra outra coleção.

**Não foi possível salvar, mas o nome antigo continua.** Corrija o tamanho do nome ou tente de novo quando a conexão voltar. A API só atualiza o nome após uma requisição bem-sucedida. Uma tentativa recusada não renomeia o grupo parcialmente.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Buscar arquivos](/files/search-files)
