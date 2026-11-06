---
{
  "articleId": "hc-workspace-pending-invites",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira os convites pendentes do espaço de trabalho",
  "summary": "Confira destinatário, remetente, função e validade dos convites ativos do espaço de trabalho. Reenvie, copie ou revogue cada convite sem criar duplicatas.",
  "category": "workspaces",
  "articleSlug": "workspace-pending-invites",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em fontes locais em 2026-10-14: tela Equipe e endpoint de listagem, rotas de criação, reenvio, revogação e aceitação de convites, limite de membros do espaço de trabalho e testes de convites. Os convites em produção não foram consultados.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "convites pendentes do espaço de trabalho",
    "revisar convites para a equipe",
    "revogar convite do espaço de trabalho",
    "membros do armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "2cc886f78f3ee8286164c0d8e7163147335e5fd15c606a23ac60a51fc2bc1d6e"
}
---
A seção **Convites pendentes** reúne as ações para os convites por e-mail. Só mostra registros que não foram aceitos nem revogados e ainda não expiraram. Use-a para entregar um link não recebido, cancelar um acesso incorreto ou decidir quando é preciso substituir um convite.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" alt="Revisão de convites pendentes do espaço de trabalho: destinatário, remetente, função, validade e decisão de copiar, reenviar ou revogar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cada linha ativa tem as informações necessárias para manter, entregar, reenviar ou cancelar aquele convite por e-mail. <a class="workflow-map-full" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a lista contém

Abra o espaço de trabalho correto e selecione **Equipe**. O título **Convites pendentes · N** informa a quantidade de convites ativos por e-mail. Cada linha contém:

- o e-mail normalizado do destinatário;
- **Invited by**, seguido do nome de quem enviou, ou **Desconhecido** se não houver nome;
- **expires in**, seguido de dias, horas ou minutos;
- a função padrão ou personalizada atribuída na criação;
- as ações **Copiar link**, **Reenviar** e **Revogar**.

A página mostra o tempo até a expiração, não a data de envio. Convites por e-mail começam com validade de sete dias. A API de Equipe omite os expirados. Quando o destinatário aceita, passa para **Membros**.

Para ver a lista, são necessárias as permissões **Acessar equipe** e **Ver membros da equipe**. Enviar, reenviar e revogar exigem, separadamente, **Convidar membros**. Um botão visível não substitui a verificação de permissão no servidor.

## Etapas

1. Confira o indicador do espaço de trabalho perto do título **Equipe**.
2. Confira se cada e-mail em **Convites pendentes** pertence à pessoa que deve receber acesso.
3. Compare a função indicada com o acesso necessário para a pessoa. Não é possível editar a função de um convite pendente.
4. Leia **Invited by** e **expires in** para decidir se o pedido de acesso ainda é esperado.
5. Se o convite estiver correto, deixe-o pendente, use **Copiar link** ou selecione **Reenviar** após o intervalo de espera de cinco minutos.
6. Se houver erro no endereço ou na função, selecione **Revogar**, confira a caixa de diálogo **Revogar convite** e confirme **Revogar**.
7. Use **Convidar para o espaço de trabalho** só depois que o convite anterior for revogado ou expirar.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Área Pending invites da página Team com destinatários ativos, indicadores de função, tempo restante de validade e três ações para convites." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use Copiar link para entrega manual, Reenviar para enviar outro e-mail e Revogar para invalidar o convite imediatamente. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolha a ação correta

**Copiar link** coloca na área de transferência a mesma URL de aceitação acessível a quem a tiver. Qualquer pessoa pode abri-la, mas só a conta com o e-mail convidado pode aceitar. Quem entrar com outro endereço verá uma mensagem com as duas contas e terá de entrar com a correta.

**Reenviar** envia de novo o convite existente. Mantém token, e-mail, função e validade original. O mesmo convite não pode ser enviado por e-mail mais de uma vez a cada cinco minutos.

**Revogar** registra de forma permanente o horário da revogação. O link para de funcionar imediatamente e retorna **This invite has been revoked** se for aberto depois. Se o e-mail pertencer a uma conta existente do dosya, essa pessoa também recebe um aviso de cancelamento no app. Quem não tem conta não recebe outro e-mail de revogação.

Criar outro registro ativo para o mesmo espaço de trabalho e e-mail retorna **An invite is already pending for this email**. Convidar um endereço já em **Membros** retorna **This person is already a member**. Convites expirados, revogados ou já aceitos podem ser substituídos por um novo token depois que a pessoa deixar de ser membro.

Um convite pendente não reserva uma vaga. Espaços de trabalho no plano Free permitem cinco membros adicionais, sem contar o proprietário. O limite é verificado de forma atômica ao registrar a aceitação. Revise convites desnecessários, mas mude para um plano maior ou remova um membro se o destinatário aprovado receber **Free plan workspaces can have at most 5 members. Upgrade to add more.**

## Resultado esperado

Cada convite ainda pendente tem destinatário válido, função adequada e prazo conhecido. Todo link indesejado foi revogado antes da aceitação. Os convites corretos continuam únicos, sem duplicatas.

## Guias relacionados

- [Funções do espaço de trabalho](/workspaces/roles)
- [Convide membros para a equipe](/workspaces/invite-team)
