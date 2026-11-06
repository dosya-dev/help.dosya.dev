---
{
  "articleId": "hc-workspace-resend-invite",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reenvie um convite do espaço de trabalho",
  "summary": "Reenvie um convite ativo do espaço de trabalho, entenda o intervalo de espera de cinco minutos e confirme o que o destinatário recebe, sem prorrogar a validade.",
  "category": "workspaces",
  "articleSlug": "workspace-resend-invite",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em fontes locais em 2026-10-14: apps/web/src/pages/teams.tsx; APIs de Equipe, reenvio e aceitação de convites; apps/api/src/lib/workspace.ts; e testes do intervalo de espera para reenvio. Confirmado localmente, sem requisição em produção nem e-mail a um destinatário real.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "reenviar convite do espaço de trabalho",
    "reenviar convite para a equipe",
    "validade do convite",
    "equipe de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "372a7c941bb7a210d489dfe30e86a6aa392283ae869be78ad5ae2ad5baaf0a0c"
}
---
Reenvie o convite se o endereço e a função ainda estiverem corretos, mas o destinatário não encontrar o primeiro e-mail. O dosya reutiliza o convite vinculado ao e-mail e mantém a data de expiração original. Reenviar é diferente de revogar e criar outro convite.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" alt="Caminho de reenvio do convite pela página Team do espaço de trabalho, sem mudar destinatário, função, link ou validade." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A ação Reenviar envia de novo o convite existente, sem mudar destinatário, função atribuída, link de aceitação ou prazo. <a class="workflow-map-full" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de reenviar

Abra o espaço de trabalho desejado e selecione **Equipe**. Carregar a página exige **Acessar equipe** e **Ver membros da equipe**. Reenviar exige **Convidar membros**. Quem tem uma função personalizada pode fazer isso se ela tiver essa permissão habilitada.

A linha de **Convites pendentes** mostra e-mail do destinatário, quem convidou, validade restante e função atribuída. Não mostra a data e hora do último envio. Só aparecem convites ativos. Os aceitos, revogados ou expirados saem dessa lista.

Confira o e-mail e a função antes de enviar. O destinatário precisa entrar com o mesmo e-mail para aceitar. Se houver erro no endereço ou na função, escolha **Revogar** e crie outro convite. **Reenviar** não altera nenhum desses valores.

## Etapas

1. Em **Equipe**, encontre o endereço em **Convites pendentes**.
2. Leia a função indicada e o tempo restante de **expires in** nessa linha.
3. Selecione **Reenviar** uma vez. Durante a requisição, o botão fica desativado e mostra um indicador giratório.
4. Aguarde o aviso **Convite reenviado**, que informa o reenvio do e-mail de convite ao endereço.
5. Peça ao destinatário que abra o e-mail de convite mais recente do dosya e selecione **Accept invitation** antes do prazo exibido.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Convite pendente na página Team com e-mail, remetente, validade restante, função e controles Copy link, Resend e Revoke." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira o convite pendente antes de selecionar Reenviar. Use Copiar link se precisar entregar manualmente a mesma URL de aceitação. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que o destinatário recebe

O dosya envia outro e-mail de convite com o nome do espaço de trabalho, a função, os links para aceitar e recusar e a data de validade existente. Se o endereço já pertencer a uma conta do dosya, essa conta também recebeu o convite original como notificação no app com a ação **Accept invitation** e como notificação push, quando habilitada.

Reenviar não reinicia a validade de sete dias do primeiro convite. Token e função também não mudam. Entre envios do mesmo convite, há um intervalo de espera de cinco minutos, contado do envio original ou do último reenvio bem-sucedido.

Reenviar não reserva uma vaga de membro. Um espaço de trabalho no plano gratuito admite até cinco membros além do proprietário. O dosya aplica esse limite de novo na aceitação. Se o espaço lotar antes, aceitar retorna **Free plan workspaces can have at most 5 members. Upgrade to add more.**

## Se não conseguir reenviar

- **This invite was just re-sent. Try again in N minutes.** Aguarde o fim dos cinco minutos. Clicar várias vezes não encurta o intervalo.
- **This invite has expired. Send a new one.** Abra **Convidar para o espaço de trabalho**, use **Convidar por e-mail** e crie outro convite. O link expirado não pode ser reativado.
- **This invite was already accepted** ou **This invite was revoked** indica que o convite salvo não pode mais ser reenviado. Atualize **Equipe** para carregar os membros e convites pendentes atuais.
- **You don't have permission to resend invites** indica que sua função não tem **Convidar membros**. Quem gerencia funções precisa conceder essa permissão ou fazer o reenvio.
- **Email is not configured on this server** ou **The email could not be sent. Try again later.** Nenhum reenvio bem-sucedido foi registrado. Tente mais tarde ou use **Copiar link** para entregar a URL ativa por outro canal.

Revogar é imediato e não pode ser desfeito. O link revogado para de aceitar usuários, e o convidado que já tem conta no dosya recebe um aviso de cancelamento no app. Depois disso, é preciso criar outro convite.

## Resultado esperado

Quem enviou vê **Convite reenviado**, o destinatário recebe outro e-mail para o mesmo convite pendente, e a linha mantém a função e a contagem regressiva do prazo de validade originais. O reenvio também fica registrado como atividade do convite.

## Guias relacionados

- [Funções do espaço de trabalho](/workspaces/roles)
- [Convide membros para a equipe](/workspaces/invite-team)
