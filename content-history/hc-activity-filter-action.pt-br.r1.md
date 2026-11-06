---
{
  "articleId": "hc-activity-filter-action",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtre as atividades por ação",
  "summary": "Escolha tipos específicos de eventos do espaço de trabalho, combine filtros e confira se só restam as ações escolhidas e se a paginação volta ao início.",
  "category": "workspaces",
  "articleSlug": "activity-filter-action",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com base nos componentes locais de filtros do navegador, no vocabulário gerado de ações, na construção de consultas da API, na política de paginação e nos testes de permissões e respostas em apps/web/src/pages/activity.tsx, apps/web/src/lib/activity-catalog.generated.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts e apps/web/src/pages/activity.test.tsx. Não houve verificação em produção.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-open-log"
  ],
  "keywords": [
    "filtrar registro de auditoria por ação",
    "tipo de evento do espaço de trabalho",
    "evento de auditoria de download de arquivo",
    "histórico de ações do dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d1d9046b4c147289045597e2fb8fa7bbb60cde105dd993b2cc46e7b70e6cf68"
}
---
Use **Ação** para ver apenas operações específicas, como um download, uma exclusão permanente, um convite revogado ou uma configuração alterada do espaço de trabalho. O filtro só permite consultar os registros e não pode desfazer a operação registrada em uma linha.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp" alt="Fluxo da dosya em quatro etapas para escolher tipos de ação, voltar à primeira página e conferir se todos os eventos restantes correspondem à seleção." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Etapas do filtro por ação: um tipo específico de evento restringe a lista de auditoria sem alterar os registros. <a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Ações disponíveis no filtro

Com **Categoria** em **Todas as categorias**, o navegador oferece estas ações para filtrar:

- Arquivos: **Arquivo enviado**, **Versão enviada**, **Arquivo baixado**, **Arquivo excluído**, **Excluído permanentemente**, **Arquivo restaurado**, **Arquivo renomeado**, **Arquivo movido**, **Arquivo copiado**, **Arquivo bloqueado** e **Arquivo oculto**.
- Pastas: **Pasta criada**, **Pasta renomeada**, **Pasta movida** e **Pasta excluída**.
- Compartilhamento: **Arquivo compartilhado (link)**, **Arquivo compartilhado (e-mail)**, **Pasta compartilhada**, **Link revogado**, **Solicitação de arquivos criada**, **Solicitação de envio** e **Solicitação revogada**.
- Membros: **Membro convidado**, **Membro entrou**, **Membro removido**, **Membro saiu**, **Convite revogado**, **Propriedade transferida**, **Função do membro alterada** e **Acesso à pasta alterado**.
- Espaço de trabalho: **Espaço de trabalho criado**, **Espaço de trabalho atualizado**, **Configurações alteradas**, **Função atualizada** e **Função excluída**.
- Comentários: **Comentário adicionado** e **Comentário excluído**.

A lista de atividades pode mostrar outros códigos de evento que têm descrições legíveis nas linhas, mas não aparecem neste filtro. Por exemplo, o catálogo compartilhado inclui eventos de sincronização, grupos, perfil, plano, cupom e favoritos. Essas linhas continuam visíveis em **Todas as ações**, mas só poderão ser selecionadas neste menu quando seus códigos virarem opções do filtro.

A rota web exige **Ver atividades** e não permite o acesso de membros restritos a uma única pasta. Filtrar por ação não exige um plano pago à parte. O app para computador exibe as atividades em páginas de 50 linhas, sem os menus Categoria, Membro ou Ação. Por isso, siga este procedimento no app web.

## Etapas

1. Selecione o espaço de trabalho desejado. Abra o campo de busca no topo e digite `Activity`.
2. Escolha o resultado de página **Atividade** e confira se aparece **Atividades**.
3. Se o menu de ações tiver menos opções do que o esperado, confira **Categoria** primeiro. As categorias selecionadas restringem quais ações ficam disponíveis.
4. Abra **Ação**. O rótulo inicial é **Todas as ações**.
5. Em **Ação**, marque cada operação que deseja incluir. O menu fica aberto para você selecionar várias ações de uma vez.
6. Feche o menu e confira o total marcado com **(com filtros)**. Mudar a seleção de Ação recarrega a lista imediatamente e volta à **Página 1**.
7. Se quiser, use **Categoria** ou **Membro** para restringir os resultados. Basta corresponder a uma das ações selecionadas, mas as condições dos outros menus também precisam ser atendidas.

Se você alterar **Categoria** após a etapa 5, o dosya desmarca as ações. Isso impede que uma ação ocultada pelas novas categorias continue restringindo os resultados sem aparecer na seleção.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Atividades no navegador, com os menus Action, Category e Member acima dos registros do espaço de trabalho, do mais recente ao mais antigo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O filtro por ação usa caixas de seleção, mostra o nome ou o número de ações selecionadas e atualiza automaticamente a página de 30 itens. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada linha exibida tem um dos tipos de ação marcados e também atende às condições ativas de Categoria ou Membro. Uma única ação selecionada substitui **Todas as ações** pelo nome da ação. Ao selecionar várias, você vê a quantidade selecionada. Mais de 30 resultados geram páginas numeradas. A contagem inclui todas as páginas, não só as linhas visíveis.

## Problemas com a seleção

**Só aparecem alguns nomes de ação.** Desmarque as opções em **Categoria** e reabra Ação. Sem categorias selecionadas, o menu volta a oferecer todos os tipos de ação do catálogo atual.

**Um evento conhecido não aparece.** Escolha **Limpar filtros**, confirme se o evento está na lista completa, ordenada do mais recente ao mais antigo, e selecione o nome exato da ação. Operações parecidas têm valores separados, como **Arquivo excluído** e **Excluído permanentemente**.

**Nenhuma atividade encontrada.** Não há eventos que atendam a todas as condições dos menus. Remova restrições de Membro ou Categoria antes de concluir que falta um registro de auditoria.

**A tela informa que não foi possível carregar as atividades.** Use **Tentar novamente**. Se os detalhes mostrarem **You don't have permission to view the activity log**, um proprietário ou administrador precisa alterar a função. Tentar novamente não concede acesso.

## Guias relacionados

- [Interprete os registros de auditoria do espaço de trabalho](/workspaces/activity)
- [Conheça as funções personalizadas e predefinidas](/workspaces/roles)
- [Agrupe eventos por categoria do produto](/workspaces/activity-filter-category)
- [Abra as atividades e navegue pelas páginas](/workspaces/activity-open-log)
