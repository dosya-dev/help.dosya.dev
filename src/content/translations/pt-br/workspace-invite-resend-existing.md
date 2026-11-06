---
{
  "articleId": "hc-workspace-invite-resend-existing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reenvie um convite pendente do espaço de trabalho",
  "summary": "Reenvie um convite ativo de sete dias sem mudar token, função ou validade. Respeite o intervalo de espera de cinco minutos e confira a linha pendente.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-resend-existing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/resend.ts, apps/api/src/pages/api/team.ts e packages/test-harness/tests/team.int.test.ts. Nenhum e-mail em produção foi enviado.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-correct-email",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "reenviar convite do espaço de trabalho",
    "e-mail de convite pendente para a equipe",
    "convite do dosya não recebido",
    "evitar convite duplicado",
    "convite de membro do espaço de trabalho",
    "armazenamento na nuvem para equipes",
    "ajuda do dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9fa268d7503a47a25d27171a96c7dd4d78edd7c9c591b8a8e4ae7f1bed6876c"
}
---
O reenvio usa o mesmo convite vinculado ao e-mail e o prazo de validade restante. Envia outra mensagem, sem criar uma segunda linha pendente, prorrogar a validade de sete dias ou mudar a função atribuída.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" alt="Mapa de reenvio em quatro etapas: e-mail pendente exato, convite ativo, confirmação Invite resent e aceitação pela mensagem mais recente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reenvie uma vez o convite ativo existente, mantenha a função e a validade e peça ao destinatário que use o e-mail mais recente com a conta correspondente. <a class="workflow-map-full" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Sua função precisa ter a permissão **Convidar membros**, e o envio de e-mail deve estar configurado.
- Confirme o destinatário exato, quem convidou, a função e a validade restante em **Convites pendentes**.
- Antes de enviar de novo, peça ao destinatário que confira spam, quarentena e filtros.

## Etapas

1. Abra **Equipe** e encontre o endereço de e-mail exato em **Convites pendentes**.
2. Leia a função e o valor **expires in**. Convites aceitos, revogados ou expirados não podem ser reenviados.
3. Selecione **Reenviar** uma vez nessa linha, sem criar outro convite.
4. Aguarde **Convite reenviado — O e-mail de convite foi reenviado para _endereço_.**
5. Confirme se a página ainda mostra uma só linha pendente, com função e validade originais.
6. Peça ao destinatário que use a mensagem mais recente e entre com o mesmo endereço de e-mail antes de aceitar.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Lista Pending invites em Team da dosya com destinatário, função e controles Copy link, Resend e Revoke." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Use <strong>Resend</strong> na linha existente já conferida. Criar outro convite é desnecessário e pode dificultar a revisão do acesso. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Entrega e prazos

O envio original e cada reenvio bem-sucedido iniciam um intervalo de espera de cinco minutos. Tentar antes retorna **This invite was just re-sent. Try again in … minute(s).** O servidor só atualiza `last_sent_at` após o envio do e-mail ter sucesso.

O reenvio mantém a mesma URL e validade. **Copiar link** revela essa URL acessível a quem a tiver. Compartilhe-a só por um canal direto confiável.

## Resultado esperado

O dosya informa **Convite reenviado**, um único registro continua pendente e o destinatário pode abrir o convite inalterado e vinculado ao e-mail antes do fim da validade original.

## Solução de problemas

**This invite has expired. Send a new one.** Crie outro após conferir de novo o endereço e a função.

**The email could not be sent. Try again later.** O envio falhou e a data e hora do intervalo de espera não avançaram. Aguarde antes de uma nova tentativa controlada.

**O destinatário vê uma divergência de e-mail.** Ele precisa entrar com o endereço exato do convite. Reenviar não muda o destinatário.

## Guias relacionados

- [Confira convites pendentes](/workspaces/workspace-pending-invites)
- [Corrija um convite enviado ao e-mail errado](/workspaces/workspace-invite-correct-email)
- [Crie e controle links de convite](/workspaces/invite-links)
