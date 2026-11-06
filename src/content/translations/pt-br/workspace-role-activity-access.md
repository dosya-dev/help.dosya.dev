---
{
  "articleId": "hc-workspace-role-activity-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conceda acesso às atividades em uma função personalizada",
  "summary": "Conceda a uma função personalizada acesso às atividades de todo o espaço de trabalho, confira a página e os dados de investigação e preserve a privacidade dos recursos ocultos.",
  "category": "workspaces",
  "articleSlug": "workspace-role-activity-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/role-create.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/team.ts e packages/test-harness/tests/activity.int.test.ts. Nenhuma função em produção foi alterada.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "acesso às atividades por função no espaço de trabalho",
    "funções personalizadas do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "9489c6e903aac10a16cd6f3824be44763a6b1d76e335a4dd5fb14b2a505e09e9"
}
---
**Ver atividades** concede acesso à auditoria de todo o espaço de trabalho. Sem essa permissão, o endpoint completo de atividades retorna 403, e a barra lateral de Equipe mostra apenas os eventos do membro atual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" alt="Mapa da função em quatro etapas: permissão da página, confirmação Role updated, acesso aos filtros Action e Member e proteção de nomes ocultos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>View activity log controla o acesso à página; Action funciona sem acesso à lista de membros, mas as opções de Member também exigem View team members. <a class="workflow-map-full" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Quem edita precisa de **Gerenciar funções** e só pode conceder **Ver atividades** se já tiver essa permissão.
- **Ver atividades** controla o acesso à página Atividade. Membros restritos a uma pasta continuam sem acesso à página de todo o espaço de trabalho.
- As atividades podem conter IP, aparelho, sessão e metadados operacionais que devem permanecer privados.

## Etapas

1. Abra **Configurações do espaço → Funções e permissões** e selecione **Editar** na função personalizada desejada.
2. Em **Geral do espaço de trabalho**, ative **Ver atividades** e confira se a função concede outras permissões sensíveis sem relação com esta tarefa.
3. Selecione **Salvar alterações** e aguarde **Função atualizada — A função e suas permissões foram salvas.**
4. Se necessário, atribua a função a um membro usado no teste, aguarde cerca de 60 segundos e recarregue a sessão dele.
5. Abra **Atividades** e aplique um filtro de **Ação**. Use **Membro** apenas se a função também tiver **Ver membros da equipe**.
6. Expanda um evento conhecido e confirme se o contexto permitido aparece e se nomes de recursos ocultos ou bloqueados continuam omitidos.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referência para conceder acesso às atividades em uma função personalizada: editor de funções da dosya com permissões do espaço de trabalho antes da atribuição." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para conceder acesso às atividades em uma função personalizada: editor de funções da dosya com permissões do espaço de trabalho antes da atribuição. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Efeitos sobre o acesso

Alterar a definição de uma função personalizada afeta todos os membros que a têm. Mudanças nas permissões geram avisos sobre os recursos concedidos e retirados. A página Atividade solicita 30 registros por vez e oferece os filtros Categoria, Membro e Ação.

A permissão de atividades não contorna a visibilidade de arquivos, os bloqueios ou a restrição a pastas. Fornece contexto de auditoria, sem autorizar a abertura ou restauração do recurso. **Ver membros da equipe** apenas preenche o filtro Membro; o filtro Ação continua disponível sem essa permissão.

## Resultado esperado

O membro usado no teste pode carregar e filtrar a página completa de atividades e consultar os detalhes permitidos, mas continua sem obter nomes ou conteúdos excluídos por outros controles de acesso.

## Solução de problemas

**Você não tem permissão para ver as atividades do espaço de trabalho.** A nova função ainda não entrou em vigor, a opção não foi salva ou o espaço de trabalho ativo está incorreto.

**A página Atividade continua indisponível.** Confirme se **Ver atividades** foi salva. Remova a restrição a pastas apenas se o membro precisar mesmo de auditoria de todo o espaço de trabalho.

**O filtro Membro não tem opções.** Adicione **Ver membros da equipe** só se quem investiga precisar da lista de membros do espaço de trabalho. Use Categoria e Ação sem essa permissão.

**Falta um campo.** Nem todo evento registra todos os dados de investigação, e os controles de privacidade do servidor podem removê-los de propósito.

## Guias relacionados

- [Entenda as funções](/workspaces/roles)
- [Altere a função de um membro](/workspaces/workspace-change-role)
