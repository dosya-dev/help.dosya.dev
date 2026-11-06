---
{
  "articleId": "hc-request-resend-invitation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recupere um convite de solicitação de arquivos que não chegou",
  "summary": "Reenvie um convite pendente de solicitação de arquivos, confira a data e a hora em Sent e diferencie um lembrete entregue de um problema no endereço ou na caixa de entrada.",
  "category": "sharing",
  "articleSlug": "request-resend-invitation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual do código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts. Data e hora dos lembretes e tratamento de exceções conferidos no código em 2026-10-22 com base em apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts e apps/api/src/lib/email/send.retry.unit.test.ts. Envios suprimidos ou com falhas tratadas podem terminar antes de sent_at ser gravado. Esse registro não comprova aceitação pelo provedor nem entrega na caixa de entrada.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "reenviar convite da solicitação",
    "controles do proprietário da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "beb70c9be9206cca1491426ff62482b792efd5d24e31eec64f6f808d07812286"
}
---
Use **Reenviar** só para um destinatário cuja linha ainda esteja **Pendente**. Um lembrete enviado com sucesso mantém a mesma solicitação e a mesma URL do destinatário. Não cria uma solicitação duplicada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: abra Recipients, encontre um endereço Pending, reenvie o convite existente e confira o horário Sent e a entrega na caixa de entrada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reenvie só um convite Pending e confira tanto o registro Sent atualizado no dosya quanto a mensagem mais recente do destinatário. <a class="workflow-map-full" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Solicitações de arquivos** no app web, identifique a solicitação ativa e escolha **Destinatários**. Valem as mesmas permissões de gerenciar compartilhamentos e regras de escopo de pastas usadas para remover destinatários.
2. Encontre a linha do e-mail desejado. **Reenviar** só aparece no estado **Pendente**. Uma linha **Enviado** já não oferece essa ação.
3. Confirme o endereço antes de reenviar. Se estiver errado, remova a linha e use **Adicionar endereço de e-mail…** e **Adicionar e enviar**. Endereços duplicados retornam **This email is already a recipient**.
4. Escolha **Reenviar** para um endereço ou **Reenviar todos** para tentar cada endereço pendente em sequência. O lembrete leva a mesma URL individual da solicitação e a validade atual.
5. Reabra **Destinatários** e veja se a linha mostra **Sent** com um horário relativo recente. O servidor grava essa data e essa hora após a função auxiliar de e-mail terminar, inclusive para endereços suprimidos ou após falhas tratadas do provedor ou da rede. O registro não prova aceitação pelo provedor nem entrega na caixa de entrada.
6. Peça ao destinatário que confira o spam e abra a mensagem mais recente. Mesmo se **Reenviar todos** indicar sucesso, confira cada linha e caixa de entrada. O controle em lote continua após falhas, e seu aviso temporário informa o número de tentativas.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Visão geral de File requests com o diálogo Recipients aberto para uma solicitação ativa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use a visão geral para abrir **Recipients**. Linhas pendentes oferecem **Resend**, e **Resend all** tenta reenviar cada convite pendente. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O destinatário pendente recebe outro lembrete da solicitação existente. Um envio bem-sucedido atualiza o horário Sent dessa linha sem criar outra solicitação.

A API pode retornar **Failed to send email** em um reenvio individual.
Uma solicitação revogada retorna **Request not found or revoked** e não permite reenviar lembretes.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação](/sharing/manage-file-request)
