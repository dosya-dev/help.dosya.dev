---
{
  "articleId": "hc-activity-open-log",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra o registro de atividades do espaço de trabalho",
  "summary": "Abra as atividades no navegador, confira o acesso e a ordem dos eventos e consulte a contagem, as páginas, os detalhes e os limites de privacidade com segurança.",
  "category": "workspaces",
  "articleSlug": "activity-open-log",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com base na navegação local do navegador, na exibição de atividades, nos limites das respostas da API, na paginação, nas verificações de permissão e nos testes de visibilidade em apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts e apps/api/src/pages/api/activity.*.unit.test.ts. Não houve verificação em produção.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "abrir registro de auditoria do espaço de trabalho",
    "histórico de atividades do dosya",
    "linha do tempo dos eventos do espaço de trabalho",
    "permissões do registro de auditoria"
  ],
  "sourceRevision": 5,
  "sourceHash": "c8dc379e5f3039ceb79a56e809c043593bd24ed89b8e2a359a9e443df0d9b7bb"
}
---
A página **Atividades** no navegador reúne os registros de auditoria de todo o espaço de trabalho. Mostra quem realizou uma operação compatível, qual ação foi registrada, a qual recurso acessível ela se refere e quando ocorreu. Abrir ou filtrar a página não altera o evento nem o recurso.

<figure class="help-screenshot"><a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-open-log-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas para abrir as atividades da dosya no navegador, conferir o total de eventos e ler os registros permitidos mais recentes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Caminho do espaço de trabalho ativo até as atividades, confirmando a ordem do mais recente ao mais antigo, o total e a posição da página. <a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras de acesso e de cada app

- A função no espaço de trabalho selecionado precisa conceder **Ver atividades**. As funções predefinidas de proprietário e administrador têm essa permissão; uma função personalizada depende das permissões configuradas.
- Um membro restrito a uma pasta não pode usar o registro completo, pois o endpoint não tem como limitar com segurança o registro de auditoria de todo o espaço de trabalho à árvore de uma pasta.
- O acesso às atividades não depende do plano de assinatura. A participação no espaço de trabalho, a restrição a pastas e as permissões da função determinam a disponibilidade.
- O navegador mostra 30 eventos por página. A tela Atividade do app para computador mostra 50 por página, em uma interface diferente, sem filtros. O app para celular tem sua própria tela Atividade e painel de filtros.
- A permissão separada **Ver membros da equipe** controla se o navegador recebe a lista atual de membros para o filtro Membro. Ela não controla o acesso aos eventos em si.

## Etapas

1. Entre no app web e selecione o espaço de trabalho cujo histórico deseja consultar.
2. No **Painel**, encontre o cartão **Atividade** e selecione **Tudo**. Se o cartão estiver fora da área visível, use **Buscar arquivos, configurações, integrações, ajuda**, digite `Activity` e escolha o resultado **Atividade**.
3. Confirme se o título da página é **Atividades**. Abaixo, o dosya mostra `N activity` para um evento ou `N activities` para qualquer outro total.
4. Aguarde **Carregando...** dar lugar ao total de atividades. A primeira linha é a mais recente, pois o serviço ordena os eventos por data e hora de registro decrescentes.
5. Use as setas se o total ultrapassar 30. O centro mostra **Página X de Y**. A seta para voltar fica desativada na página 1; a de avançar, na última página.
6. Selecione uma linha para expandir **Quando** e os outros detalhes disponíveis. Com o foco do teclado na linha, Enter ou Espaço também abre ou fecha os detalhes.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Atividades da dosya no navegador, com contagem de eventos, três menus de filtros, registros de auditoria e controles para avançar ou voltar de página." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A página de auditoria do espaço de trabalho, já carregada, identifica o autor da ação, a ação, o recurso quando visível, o tempo decorrido, os indicadores de estado e a paginação. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que uma linha pode mostrar

A linha recolhida mostra o nome do autor da ação, uma descrição legível da ação, o nome de um recurso acessível e o tempo decorrido. Conforme o evento, os indicadores podem acrescentar **failure** ou **denied**, a identidade em nome da qual a ação foi feita, uma origem diferente de web, os nomes antigo e novo, um e-mail, a quantidade de arquivos ou um valor `via`.

Os detalhes expandidos podem mostrar:

- **Quando**, com data e hora locais e o tempo decorrido;
- **Onde**, com IP de origem e cidade ou país aproximados, quando registrados;
- **Aparelho**, com o navegador e o sistema operacional extraídos da identificação do cliente (user-agent);
- **Origem**, **Resultado** e um motivo disponível;
- **Recurso**, que pode ter um link para uma página que você pode abrir; e
- **Sessão**, quando o evento inclui um identificador de sessão.

Os limites de privacidade são aplicados antes de a resposta chegar à página. Proprietários e administradores podem receber dados de investigação de todas as linhas visíveis. Uma função personalizada ou predefinida sem esses privilégios pode receber esses dados das próprias ações, mas os eventos de outros membros vêm sem IP, aparelho, localização, sessão ou identificador da requisição. Nomes de arquivos ou pastas que você não pode abrir também são removidos, mas o evento permanece.

O painel atual do navegador não exibe um campo **Request ID**, mesmo quando esse identificador está disponível para um cliente autorizado. Guarde os campos visíveis se precisar relatar um evento.

Novos eventos não entram automaticamente em uma lista já aberta. Recarregue a página do navegador, mude um filtro ou troque de página para buscar os eventos de novo antes de concluir que uma operação recente não foi registrada.

## Resultado esperado

Os eventos de auditoria permitidos do espaço de trabalho atual aparecem do mais recente ao mais antigo. O total inclui todas as linhas correspondentes, e a posição da página indica o trecho de 30 linhas exibido. Expandir um evento só acrescenta detalhes permitidos para o membro conectado e o recurso.

## Se o registro estiver indisponível

**A rota informa que você não tem acesso a esta página.** O app já verificou as permissões e não encontrou **Ver atividades**. Peça a um proprietário ou administrador do espaço de trabalho que atualize a função.

**O cartão de erro informa que não foi possível carregar as atividades.** Leia os detalhes abaixo, resolva o problema de conexão ou acesso e escolha **Tentar novamente**. Uma recusa da API pode incluir **You don't have permission to view the activity log** ou **Not a member**.

**A página carrega, mas não encontra atividades.** O espaço de trabalho não tem eventos correspondentes. Se houver filtros ativos, também aparece **Tente ajustar os filtros**. Selecione **Limpar filtros** antes de concluir que o registro está vazio.

**Falta o nome de um recurso ou um dado de investigação.** Isso pode ser um limite de acesso intencional, não uma falha nos dados de auditoria. Use a ação e a data e hora visíveis e peça a um proprietário ou administrador autorizado que investigue o contexto restrito.

## Guias relacionados

- [Consulte as evidências dos detalhes de atividades](/workspaces/activity)
- [Confira a permissão Ver atividades](/workspaces/roles)
- [Selecione categorias de atividade](/workspaces/activity-filter-category)
- [Identifique as ações de membros do espaço de trabalho](/workspaces/activity-filter-member)
