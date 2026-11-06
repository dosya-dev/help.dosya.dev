---
{
  "articleId": "hc-activity-filter-category",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtre as atividades por categoria",
  "summary": "Escolha categorias de atividade, conheça os eventos de cada grupo e confira o total de resultados e a volta à primeira página após mudar a seleção.",
  "category": "workspaces",
  "articleSlug": "activity-filter-category",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com base na interface local de atividades do navegador, no catálogo compartilhado de atividades, nos filtros e na paginação da API, nas verificações de permissão e nos testes de atividades em apps/web/src/pages/activity.tsx, packages/shared/src/activity/catalog.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts e apps/api/src/pages/api/activity.*.unit.test.ts. Não houve verificação em produção.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-action",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "filtrar registro de auditoria por categoria",
    "categorias de auditoria do espaço de trabalho",
    "eventos de atividade de arquivos",
    "categoria de atividade do dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e629197f0c8c67d3282318e85aa4cb05eb6fbc636d5d1aab93bede62c3232a13"
}
---
Use **Categoria** quando souber qual parte do espaço de trabalho está envolvida, mas não o nome exato do evento. O app web pode mostrar várias categorias ao mesmo tempo e combinar essa seleção com **Membro** ou **Ação**.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp" alt="Fluxo da dosya em quatro etapas para filtrar atividades por categoria, conferir o total filtrado e voltar à primeira página de resultados." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Fluxo por categoria, de abrir All categories até conferir a lista atualizada de eventos e o número da página. <a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que cada categoria inclui

O menu **Categoria** contém seis grupos:

- **Arquivos** reúne envios, downloads, versões, exclusão e recuperação de arquivos, renomeações, movimentações, cópias, bloqueios e mudanças de visibilidade.
- **Pastas** reúne criação, renomeação, movimentação e exclusão de pastas.
- **Compartilhamento** inclui compartilhamentos de arquivos ou pastas, links revogados e criação, envio ou revogação de solicitações de arquivos.
- **Membros** reúne convites, entradas, remoções e saídas de membros, convites revogados, mudanças de proprietário, mudanças de função e de acesso a pastas.
- **Espaço de trabalho** reúne criação ou atualização de espaços de trabalho, mudanças de configurações e atualização ou exclusão de funções.
- **Comentários** limita a lista a comentários adicionados e excluídos.

Esses grupos abrangem os IDs de ação do catálogo de atividades do dosya. Um evento com um ID de ação mais recente, ainda sem grupo atribuído, pode aparecer na lista sem filtros, mas não nos resultados de uma seleção por categoria.

É preciso ter **Ver atividades** para acessar a página. Um membro restrito a uma pasta não pode abrir este registro de todo o espaço de trabalho, mesmo que sua função tenha essa permissão. A rota não verifica o nível da assinatura: o acesso depende do alcance da participação no espaço de trabalho e das permissões da função. O filtro por categoria só consulta registros de auditoria. Ele não altera, desfaz nem exclui itens do espaço de trabalho.

## Etapas

1. No app web, selecione o espaço de trabalho ativo que deseja investigar.
2. No **Painel**, encontre o cartão **Atividade** e escolha **Tudo**. Você também pode digitar `Activity` no campo de busca no topo e abrir o resultado **Atividade**.
3. Confirme se o título é **Atividades** e anote o total exibido abaixo dele.
4. Abra **Categoria**. Sem filtros, o valor é **Todas as categorias**.
5. Marque uma ou mais categorias. Cada marcação busca novos resultados imediatamente; não há um botão separado para aplicar.
6. Confira a contagem de novo. O dosya acrescenta **(com filtros)** e volta o controle de paginação à **Página 1** sempre que a seleção de categorias muda.
7. Se necessário, restrinja também por **Membro** ou **Ação**. O evento pode corresponder a qualquer categoria selecionada, mas também precisa atender às condições dos outros menus. Por exemplo, **Arquivos** com o membro Ada mostra eventos da categoria de arquivos atribuídos a Ada.

Mudar as categorias desmarca todas as opções atuais de **Ação**, pois a lista de ações disponíveis é refeita a partir dos grupos escolhidos. Se for usar os dois menus, escolha as categorias primeiro.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Atividades da dosya no navegador: Category, Member e Action sobre os eventos do espaço de trabalho, dos mais recentes aos mais antigos, e controles de página." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>No registro do navegador, All categories fica ao lado dos outros filtros, e o total de resultados aparece acima das páginas de 30 linhas. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cabeçalho mostra o número de eventos que atendem à combinação completa de filtros, seguido de **(com filtros)**. As linhas continuam em ordem da mais recente à mais antiga. Mais de 30 linhas geram **Página 1 de N**, com controles para avançar e voltar.

## Se o resultado parecer incorreto

**Uma categoria não retorna linhas.** A página mostra **Nenhuma atividade encontrada** e **Tente ajustar os filtros**. Remova uma condição de Membro ou Ação, ou escolha **Limpar filtros** para devolver os três menus ao estado `All`.

**A ação desejada desaparece após escolher uma categoria.** Abra Categoria e acrescente o grupo dessa ação, ou desmarque todas as categorias para **Ação** oferecer todos os tipos do catálogo.

**As atividades não estão disponíveis.** Quando a verificação de permissão termina, aparece **Você não tem acesso a esta página.** Peça a um proprietário ou administrador que conceda **Ver atividades**. Esta tela não permite ampliar um acesso restrito a uma pasta.

**A requisição falha em vez de retornar zero eventos.** O cartão de erro mostra **Não foi possível carregar as atividades** e inclui **Tentar novamente**. Confira a conexão e tente novamente. Uma consulta bem-sucedida sem resultados usa o estado distinto **Nenhuma atividade encontrada**.

## Guias relacionados

- [Conheça os campos dos eventos e os limites de privacidade](/workspaces/activity)
- [Entenda as permissões das funções](/workspaces/roles)
- [Filtre o registro por ações específicas](/workspaces/activity-filter-action)
- [Confira eventos de membros selecionados](/workspaces/activity-filter-member)
