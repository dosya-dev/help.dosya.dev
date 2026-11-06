---
{
  "articleId": "hc-workspace-invite-revoke-stale",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revogue um convite antigo para o espaço de trabalho",
  "summary": "Revogue um convite pendente por e-mail, confira se a URL acessível a quem a tiver informa a revogação e entenda quais avisos e participações permanecem iguais.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-revoke-stale",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/revoke.ts, apps/api/src/pages/api/invite/[token].ts e packages/test-harness/tests/team.int.test.ts. Nenhum convite em produção foi revogado.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "revogar convite antigo do espaço de trabalho",
    "segurança dos convites do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c5796e2778a68c75863088887866adb1f3122cfde490f71d4eb8354bdeb8bc3"
}
---
A revogação torna um convite pendente por e-mail inutilizável na hora. Não remove membros que já aceitaram. Use o fluxo de trabalho de remoção de membros se a pessoa já entrou.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" alt="Mapa de revogação em quatro etapas: identificação da linha, caixa de confirmação, aviso Invite revoked e resposta de revogação da URL antiga." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revogue o convite pendente exato e confirme se a URL antiga retorna This invite has been revoked. <a class="workflow-map-full" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Sua função precisa ter a permissão **Convidar membros** no espaço de trabalho do convite.
- Salve a URL antiga só se precisar de um teste controlado após a revogação. Trate-a como credencial até a ação ter sucesso.
- Confirme se o destinatário ainda não aceitou.

## Etapas

1. Abra **Equipe** no espaço de trabalho indicado no convite.
2. Em **Convites pendentes**, confira o e-mail do destinatário, a função, quem convidou e o prazo de validade restante.
3. Selecione **Revogar** nessa linha e releia o endereço na caixa **Revogar convite**.
4. Confirme **Revogar** e aguarde **Convite revogado — O convite não é mais válido.**
5. Confira se a linha desaparece de **Convites pendentes** após a página recarregar os dados da equipe.
6. Abra a URL salva em uma sessão privativa e confirme se retorna **This invite has been revoked**, em vez de uma tela para entrar no espaço.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Referência para revogar um convite antigo do espaço de trabalho: lista de convites pendentes da dosya com destinatário, função e controles do convite." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Referência para revogar um convite antigo do espaço de trabalho: lista de convites pendentes da dosya com destinatário, função e controles do convite. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Efeitos e reversão

A API salva a data e hora da revogação, e consultas posteriores ao convite retornam HTTP 410. Uma conta existente do dosya associada ao e-mail convidado recebe um aviso de revogação no app. Um endereço sem conta não recebe outro e-mail.

Não é possível restaurar o mesmo convite após revogá-lo. Um convite posterior para o endereço recebe um novo identificador, token, função e validade de sete dias. A participação já aceita não muda.

## Resultado esperado

A linha antiga não aparece, a URL anterior é recusada como revogada e nenhum membro que já aceitou perde acesso ao espaço de trabalho como efeito da ação.

## Solução de problemas

**Already revoked**. Recarregue Equipe. Outro administrador concluiu a ação.

**Invite not found**. O registro foi substituído, removido ou pertence a outro espaço de trabalho.

**A pessoa ainda aparece em Membros.** O convite foi aceito antes. Use o controle de remoção de membros depois de conferir seus compartilhamentos ativos e solicitações de arquivos.

## Guias relacionados

- [Confira convites pendentes](/workspaces/workspace-pending-invites)
- [Use links de convite](/workspaces/invite-links)
