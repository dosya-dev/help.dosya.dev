---
{
  "articleId": "hc-remove-favourite",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remover um item dos Favoritos",
  "summary": "Remova um atalho pessoal de arquivo dos Favoritos sem mover nem excluir a origem. Depois confira a barra lateral e o estado do arquivo original.",
  "category": "files",
  "articleSlug": "remove-favourite",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/player/useFavourite.ts, apps/mobile/src/files/mutations.ts e apps/api/src/pages/api/favourites.ts. A remoção em produção não foi testada, por decisão deliberada.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "remover favorito",
    "favoritos e grupos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4675f4ad802a4bd037822ab603b0dfca129e93ac86525afa4522818c100a415d"
}
---
Remover um favorito exclui só o registro do seu atalho. Não envia o arquivo de origem à lixeira, não remove versões, não revoga compartilhamentos nem afeta a lista de outro membro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" alt="Caminho de remoção de favorito pelo X na barra lateral ou estrela preenchida até o arquivo original intacto em Files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Remova a referência pessoal e volte à pasta original para confirmar que o arquivo armazenado continua lá. <a class="workflow-map-full" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Anote a pasta e o nome originais do arquivo para distinguir remover o atalho de excluir conteúdo.
- No navegador, mantenha a seção **Favoritos** expandida. O botão X aparece ao passar o ponteiro sobre a linha e tem a dica de ferramenta **Remover dos favoritos**.
- O menu do arquivo pode mostrar **Remover dos favoritos**, enquanto as estrelas da grade e do visualizador usam **Remover dos favoritos**. Os três removem o mesmo registro pessoal.

## Passos

1. Escolha um controle de remoção:
   - Passe o ponteiro sobre o favorito na barra lateral do navegador e escolha o X.
   - Abra o menu do arquivo e escolha **Remover dos favoritos**.
   - Selecione a estrela preenchida com o rótulo **Remover dos favoritos** na grade ou no visualizador.
   - No reprodutor de áudio do celular, toque em **Remover dos favoritos**.
2. Aguarde o fim da requisição. Os controles do navegador só mudam após o sucesso da requisição. O reprodutor do celular remove o favorito do cache imediatamente e o restaura se a requisição falhar. O texto do erro varia entre os controles do navegador. Anote se usou o X da barra lateral ou a estrela ou o menu.
3. Atualize ou reabra Favoritos e confirme que o atalho sumiu.
4. Navegue até a pasta anotada do arquivo e abra-o. Confira se nome, tamanho, versão atual e comentários continuam lá.

O endpoint de exclusão é idempotente para seu atalho. Remover um favorito já ausente retorna sucesso, sem emitir um evento de remoção enganoso. Ele não remove favoritos de outra conta, pois o servidor sempre vincula a exclusão ao usuário conectado.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Lista Favourites e área de organização de Files para comparar um atalho removido com o arquivo de origem preservado." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>O atalho some da lista pessoal de navegação, mas o arquivo original continua disponível no caminho normal. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Sua lista de Favoritos não contém mais esse arquivo, mas ele continua armazenado na pasta original. O uso de armazenamento e as permissões do espaço de trabalho não mudam.

Não há efeito destrutivo a desfazer. Para restaurar o atalho, abra o arquivo de origem e use **Adicionar aos favoritos** de novo.

## Solução de problemas

**O X da barra lateral não aparece.** Passe o ponteiro sobre a linha do favorito ou use a estrela preenchida do arquivo.

**O X da barra lateral informa “Não foi possível remover”.** O detalhe é **Não foi possível remover dos favoritos.** O atalho continua na barra lateral. Restabeleça a conexão e tente de novo pelo X.

**Uma estrela na grade, menu ou visualizador informa “Algo deu errado.”** O detalhe é **Não foi possível atualizar os favoritos.** A estrela antiga continua selecionada. Tente de novo quando a conexão voltar. **Excluir** é outra ação, que afeta o conteúdo.

**O atalho sumiu antes de você removê-lo.** Uma regra de ocultação ou pasta ancestral com bloqueio completo ainda não aberta pode tirá-lo de Favoritos. Encontre o arquivo por um caminho permitido ou recupere o acesso antes de mudar a referência salva.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Buscar arquivos](/files/search-files)
