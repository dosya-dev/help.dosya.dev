---
{
  "articleId": "hc-remove-from-group",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remover um arquivo de um grupo",
  "summary": "Remova um arquivo fixado de um grupo pessoal no dosya para desktop. Confirme que ele continua na pasta de origem e que só o atalho desapareceu.",
  "category": "files",
  "articleSlug": "remove-from-group",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 em apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id]/files/[fileId].ts e seu teste unitário. Os dados dos grupos em produção não foram alterados.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "remover do grupo",
    "favoritos e grupos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "91e2d2e8e87780892f506a709917f4fe3c600ef1bc5b90b2e0c9bda4f980fb8a"
}
---
Um grupo guarda atalhos pessoais para objetos existentes. Remover um arquivo fixado mantém o arquivo, sua pasta, versões, comentários, compartilhamentos e uso do armazenamento sem alterações.

O controle **Remover do grupo** analisado está na página **Grupos** do dosya para desktop. As telas de grupos do navegador e do celular ainda não mostram um botão para remover itens.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" alt="Cartão de grupo no dosya para desktop com arquivo fixado, X Remove from group e arquivo mantido no local habitual." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Remova o atalho no cartão do grupo e abra Arquivos para verificar se o objeto original ainda existe. <a class="workflow-map-full" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Abra o dosya para desktop e selecione o espaço de trabalho do grupo pessoal.
- Escolha **Grupos**, localize o cartão do grupo e anote a quantidade de itens.
- Anote a pasta habitual e o tamanho do arquivo fixado. O grupo pode conter objetos de pastas diferentes com o mesmo nome.
- Só quem criou o grupo pode alterar seus atalhos. O grupo de outra pessoa é informado como “Group not found,” de propósito, mesmo para um administrador do espaço de trabalho.

## Passos

1. Expanda o cartão do grupo desejado, se necessário, e localize a linha do arquivo pelo nome e tamanho exibidos.
2. Selecione o botão X nessa linha. A dica de ferramenta é **Remover do grupo**.
3. O app para computador envia a remoção imediatamente. Não há diálogo de confirmação.
4. Aguarde a atualização da consulta de Grupos. Confirme que a linha desapareceu e a contagem do cartão diminuiu em um.
5. Abra **Arquivos**, vá até a pasta anotada e abra o arquivo de origem.

O servidor retorna sucesso mesmo se o atalho do arquivo já não existir, o que permite tentar de novo com segurança. Só registra a atividade de remoção se encontrar um atalho salvo correspondente. Um grupo desconhecido ou de outra pessoa gera “Group not found”. Problemas de rede ou recusas da API aparecem na notificação de erro do app para computador.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Conteúdo de um grupo pessoal para distinguir a remoção de um arquivo fixado da exclusão do grupo ou do arquivo de origem." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>O X ao lado de um item afeta só seu vínculo com o grupo. O controle separado Delete group remove todos os atalhos, mas mantém os dados de origem intactos. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O arquivo sai apenas desse grupo pessoal e continua disponível para abrir na pasta original. Outros grupos ainda podem apontar para ele, e as formas de organização das outras pessoas não mudam.

A remoção não tem desfazer automático, mas é reversível: abra o menu de ações do arquivo, escolha **Adicionar grupo** e selecione o grupo original de novo.

## Solução de problemas

**Não há X ao lado do item.** Confira se está na página Grupos do dosya para desktop. A barra lateral do navegador permite expandir grupos, mas as linhas dos itens só abrem seus destinos.

**O arquivo errado foi removido.** Nada foi excluído. Encontre o arquivo de origem em Arquivos e adicione-o ao grupo de novo.

**A linha continua após um erro.** A alteração não recebeu uma resposta de sucesso, então a lista não foi atualizada. Confira se a conta conectada é dona do grupo, restabeleça a conexão e tente de novo.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Buscar arquivos](/files/search-files)
