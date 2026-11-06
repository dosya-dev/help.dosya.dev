---
{
  "articleId": "hc-activity-filter-member",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtre as atividades por membro do espaço de trabalho",
  "summary": "Escolha membros atuais do espaço de trabalho, combine a seleção com outros filtros e confira se o registro só mostra eventos atribuídos a essas pessoas.",
  "category": "workspaces",
  "articleSlug": "activity-filter-member",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com base nos controles locais de atividades do navegador, nas verificações de filtros por membro e acesso à lista de membros da API, nos limites de privacidade das respostas, no código de paginação e nos testes específicos em apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/activity.roster-gate.unit.test.ts, apps/api/src/pages/api/activity.gate.unit.test.ts e apps/api/src/pages/api/activity.confined.unit.test.ts. Não houve verificação em produção.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-open-log",
    "hc-activity-filter-action"
  ],
  "keywords": [
    "filtrar registro de auditoria por membro",
    "atividade de membros do espaço de trabalho",
    "filtro por autor da ação na auditoria",
    "quem alterou um arquivo do espaço de trabalho"
  ],
  "sourceRevision": 5,
  "sourceHash": "3bdec43e24838c2aa6dc9c60756be41cac1b4776f13f9b46aee1970028a6ffbb"
}
---
O filtro **Membro** restringe os registros de auditoria pelo autor da ação. Use-o para consultar as operações de uma pessoa no espaço de trabalho ou comparar um conjunto definido de membros atuais sem alterar funções, arquivos ou sessões.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas para escolher membros do espaço de trabalho na dosya, conferir o total filtrado e confirmar a autoria das ações nas linhas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Fluxo do filtro por membro, da lista de membros atuais à primeira página com apenas os registros correspondentes aos autores selecionados. <a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Permissões e membros disponíveis

Para abrir a página de auditoria, é preciso ter **Ver atividades**. Para preencher o menu Membro, também é preciso ter **Ver membros da equipe**, pois ele contém a lista do espaço de trabalho, com nomes e e-mails. Uma função com a primeira permissão, mas sem a segunda, ainda pode ler as atividades permitidas, porém o menu Membro abre com **Nenhuma opção**.

Nem o seletor de membros nem o registro verificam o nível da assinatura. As duas permissões e a ausência de restrição a uma pasta determinam se este fluxo está disponível.

As opções são os membros atuais, ordenados por nome. O dosya mostra o nome do membro ou, se estiver vazio, o e-mail. Quem saiu ou foi removido ainda pode ter eventos no histórico, mas deixa de aparecer na lista de seleção. Investigue essas linhas pelo horário, pela categoria e pela ação.

Uma requisição aceita no máximo 50 IDs de membros selecionados. Para conferir mais de 50 autores de ações em um espaço de trabalho grande, divida a análise em grupos menores, para que todos os IDs desejados cheguem ao servidor.

## Etapas

1. Escolha o espaço de trabalho desejado no app web.
2. Abra **Atividades**: selecione **Tudo** no cartão Atividade do Painel ou busque `Activity` na barra superior e abra o resultado de página.
3. Selecione **Membro**. Sem restrições, o botão mostra **Todos os membros**.
4. Marque as pessoas cujas ações deseja investigar. O menu continua aberto para várias seleções e mostra um nome ou `N selected` no botão.
5. Aguarde a atualização. Marcar ou desmarcar qualquer membro faz a lista voltar à **Página 1**, sem uma etapa para aplicar.
6. Em **Atividades**, confira se cada linha visível indica um dos autores escolhidos. Se Categoria ou Ação também estiver ativo, confira se a linha atende a essas condições.
7. Leia o total atualizado abaixo de **Atividades**. **(com filtros)** indica que pelo menos um dos três menus restringe os resultados.

Em Membro, basta que o evento seja de qualquer pessoa marcada. Entre menus, as condições se acumulam: dois membros com **Compartilhamento** mostram eventos de compartilhamento de qualquer um deles. Cada página do navegador contém até 30 linhas correspondentes.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Atividades do espaço de trabalho no navegador da dosya, com Member entre Category e Action e os nomes dos autores das ações nas linhas de eventos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O menu Member usa as identidades dos membros atuais. Os registros continuam do mais recente ao mais antigo, com detalhes limitados pelas permissões de acesso. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A contagem inclui todos os eventos de auditoria atribuídos a um dos membros atuais selecionados que também atendam às condições ativas de Categoria e Ação. Os resultados visíveis começam na página 1 e continuam em ordem decrescente de data e hora.

Filtrar por uma pessoa não amplia o acesso às informações dela. Proprietários e administradores podem ver os dados de investigação disponíveis. Outras funções com acesso às atividades recebem os eventos de outros membros sem IP de origem, aparelho, localização, sessão ou identificador da requisição. Nomes de arquivos ou pastas aos quais você não tem acesso também são ocultados.

## Membros ou eventos ausentes

**Membro abre sem opções.** Confirme se a função tem **Ver membros da equipe** e **Ver atividades**. Esse estado pode estar correto mesmo quando as linhas de atividade carregam normalmente.

**Um ex-membro não aparece.** O seletor usa os membros atuais do espaço de trabalho. Limpe Membro, restrinja por Ação ou Categoria e identifique o autor histórico nas linhas retornadas.

**A lista informa que nenhuma atividade foi encontrada.** Escolha **Limpar filtros**, selecione menos autores e acrescente outras condições uma por vez. A mensagem de lista vazia indica uma consulta bem-sucedida, não uma falha na requisição.

**Não foi possível carregar as atividades.** Confira a conexão e selecione **Tentar novamente**. Uma conta restrita a uma pasta recebe **Not a member** neste endpoint de todo o espaço de trabalho e precisa de uma participação sem essa restrição para usar a página.

## Guias relacionados

- [Entenda os metadados de auditoria visíveis](/workspaces/activity)
- [Configure o acesso das funções do espaço de trabalho](/workspaces/roles)
- [Abra o registro completo do espaço de trabalho](/workspaces/activity-open-log)
- [Limite os resultados a operações específicas](/workspaces/activity-filter-action)
