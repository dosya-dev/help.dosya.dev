---
{
  "articleId": "hc-workspace-assign-custom-role",
  "locale": "pt-br",
  "revision": 1,
  "title": "Atribua uma função personalizada a um membro do espaço de trabalho",
  "summary": "Atribua uma função personalizada existente a outro membro do espaço de trabalho, respeite o limite de permissões e confira o acesso após a atualização dos caches.",
  "category": "workspaces",
  "articleSlug": "workspace-assign-custom-role",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/web/src/lib/role-grant.ts, apps/api/src/pages/api/team/members/[id].ts e packages/test-harness/tests/roles-enforcement.int.test.ts. Nenhum membro em produção foi alterado.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "atribuir função personalizada no espaço de trabalho",
    "funções personalizadas do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "d76ebfc99d27bf174ae1a9bc334750068a738d4526dd2180ec3e811ac0ca42ab"
}
---
Atribuir uma função personalizada substitui as permissões do membro, mas mantém a restrição a pastas existente. O autor da ação precisa de **Gerenciar funções** e de todas as permissões concedidas pela função de destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" alt="Mapa de atribuição de função em quatro etapas: membro elegível, revisão de permissões e condições, confirmação Role updated e teste de operações permitidas e negadas na sessão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Atribua só uma função dentro do limite de permissões que você pode conceder. Depois teste uma operação permitida e outra não concedida na sessão do membro. <a class="workflow-map-full" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra **Equipe** no espaço de trabalho desejado e identifique o membro pelo nome e e-mail.
- Primeiro confira a função personalizada em **Funções existentes**. Só o nome não descreve suas permissões.
- Garanta que outra pessoa de confiança mantenha **Gerenciar funções** se esta atribuição retirar acesso administrativo.

## Etapas

1. Encontre a pessoa em **Membros** e confirme se a linha não é a do proprietário atual nem a marcada como **você**.
2. Confira as permissões ativas, condições de acesso e limites de uso em **Ver permissões da função**.
3. Abra **Função de _nome do membro_** e escolha a função personalizada. Opções com permissões que você não tem ficam indisponíveis.
4. Aguarde **Função atualizada**, que informa que o membro nomeado recebeu a função selecionada.
5. Peça ao membro que recarregue o dosya. Os caches distribuídos de participação e permissões podem levar cerca de 60 segundos para refletir a mudança.
6. Na sessão desse membro, execute uma tarefa permitida e tente outra que não foi concedida de propósito, sem usar dados reais de clientes.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referência para atribuir uma função personalizada a um membro: editor de funções da dosya com permissões do espaço de trabalho antes da atribuição." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para atribuir uma função personalizada a um membro: editor de funções da dosya com permissões do espaço de trabalho antes da atribuição. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Efeitos da atribuição

A mudança de função não permite atribuir **Proprietário**, alterar sua própria linha ou rebaixar o proprietário atual. A propriedade muda pelo controle separado de transferência. Alterar só a função mantém **Limitar a uma pasta**. Assim, as permissões da função e a árvore da pasta valem em conjunto.

O membro afetado recebe um aviso com as funções anterior e nova e as permissões perdidas. Outro responsável que ainda respeite o mesmo limite de concessão pode reverter a operação.

## Resultado esperado

A linha em Equipe mostra a função personalizada. O membro continua dentro da restrição a pastas anterior, os controles permitidos funcionam e a operação não concedida de propósito fica ausente ou é recusada.

## Solução de problemas

**Você não tem permissão para gerenciar este membro.** Sua função não tem **Gerenciar funções**.

**Você não tem permissão para atribuir esta função.** A função tem ao menos uma permissão ativa que você não tem. Use uma função mais limitada ou peça ao proprietário.

**O acesso anterior ainda funciona.** Aguarde cerca de um minuto, recarregue a sessão do membro e repita a verificação controlada.

## Guias relacionados

- [Entenda as funções](/workspaces/roles)
- [Altere a função de um membro](/workspaces/workspace-change-role)
