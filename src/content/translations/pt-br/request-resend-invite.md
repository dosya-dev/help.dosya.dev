---
{
  "articleId": "hc-request-resend-invite",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reenvie um convite de solicitação de arquivos",
  "summary": "Reenvie um ou todos os convites pendentes de solicitação de arquivos, confira as datas e horas de entrega e entenda o que o lembrete muda para cada destinatário.",
  "category": "sharing",
  "articleSlug": "request-resend-invite",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com base em apps/web/src/pages/file-requests.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts e apps/api/src/pages/api/file-requests/[id]/recipients.ts. O comportamento em produção não foi testado. Data e hora dos lembretes e tratamento de exceções conferidos no código em 2026-10-22 com base em apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts e apps/api/src/lib/email/send.retry.unit.test.ts. Envios suprimidos ou com falhas tratadas podem terminar antes de sent_at ser gravado. Esse registro não comprova aceitação pelo provedor nem entrega na caixa de entrada.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "reenviar convite da solicitação",
    "operações de solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "4e1df2c17fdc320849c35ed21eb01f79b3b945e8c6a3706b6db30ab72a6f546d"
}
---
Um lembrete ajuda quando um destinatário da lista ainda não enviou, perdeu a primeira mensagem ou precisa do convite novamente. O reenvio reutiliza sua URL individual existente da solicitação. Não cria outro destinatário, não redefine o acesso, não prorroga o prazo nem muda regras de envio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" alt="Mapa do fluxo de trabalho claro e escuro: encontre um destinatário pendente, reenvie o convite e confira seu horário de envio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use a linha existente do destinatário para enviar um lembrete. Depois, recarregue seu status em vez de presumir que a caixa de entrada aceitou a mensagem. <a class="workflow-map-full" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Acesso e disponibilidade nos apps

Os apps web, para computador e para celular permitem gerenciar destinatários. Na web, escolha **Destinatários** na linha da solicitação. Os apps nativos mostram a mesma lista nos detalhes. A linha fica **Pendente** até o primeiro envio verificado pelo token individual do destinatário. Passa a **Enviado** após esse primeiro arquivo aceito.

Para gerenciar, você precisa de **View all shares** ou de **View own shares** para uma solicitação que criou. Ela também deve estar no seu escopo de pastas. Um Proprietário e um Administrador normalmente gerenciam todas as solicitações, um Membro só as próprias e um Leitor não pode gerenciar. O reenvio não exige um plano pago separado na API.

## Etapas

1. Abra **Solicitações de arquivos**, selecione a solicitação e entre em **Destinatários**.
2. Confirme que ela está ativa. Não reenvie convites de solicitações expiradas ou revogadas.
3. Confira o e-mail completo na linha desejada. Na web, ela também mostra **Sent ...** ou **Não enviado** e **Pendente** ou **Enviado**.
4. Para um endereço que ainda não enviou, escolha **Reenviar**. Para enviar lembretes a todos os pendentes, escolha **Reenviar todos** ou **Reenviar todos (n)** em um app nativo.
5. Aguarde a ação terminar e atualize a lista. No celular, **Reenviado para X de Y** mostra sucesso parcial. A web pode mostrar a mensagem mais ampla **Invites resent**. Confira os horários individuais se algumas entregas forem importantes.
6. Peça ao destinatário que procure o lembrete e abra seu link individual. A aceitação pelo provedor de e-mail e um horário de envio registrado não garantem que a mensagem escapou do spam ou dos filtros.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Painel de destinatários com estados pending e uploaded, datas e horas de envio e a ação Resend nas linhas aptas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O estado por endereço distingue uma tentativa de lembrete de um envio real do destinatário. Só um envio verificado muda **Pending** para **Uploaded**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que o destinatário recebe

O lembrete contém o título da solicitação, a identidade do solicitante, as informações de validade, a identidade visual do espaço de trabalho e a URL individual de envio existente. Omite a mensagem opcional, mas a página pública mostra a mensagem atual ao abrir o link. O reenvio não cria outro token. Uma resposta de sucesso do código atualiza **sent_at** após a função auxiliar de e-mail terminar, inclusive para endereços suprimidos ou após falhas tratadas do provedor ou da rede. Nem a data e a hora nem a resposta provam aceitação pelo provedor ou entrega na caixa de entrada.

A senha, o destino, as extensões permitidas, o limite de tamanho por arquivo, as vagas da solicitação disponíveis e a validade atuais continuam regendo o link. Se essas configurações mudaram após o convite original, a página pública aplica os valores atuais. Um lembrete não reabre uma solicitação expirada ou revogada.

O reenvio nunca exclui arquivos enviados nem apaga o status do primeiro envio do destinatário. A ação individual fica indisponível após a linha chegar a **Enviado**. O reenvio em lote usa linhas cujo **uploaded_at** continua vazio.

## Resultado esperado

Cada lembrete bem-sucedido usa o endereço individual original do destinatário, registra um horário de envio mais recente e preserva as regras da solicitação e os arquivos armazenados. O destinatário fica **Pendente** até o dosya aceitar seu primeiro envio verificado.

## Solução de problemas

**Você vê “Request not found or revoked.”** Confira se a solicitação selecionada ainda existe e não foi encerrada. Crie outra solicitação se o acesso foi revogado de propósito.

**A API informa “Recipient not found.”** Atualize a lista. Outra pessoa com acesso de gerenciamento pode ter removido a linha. Adicionar o e-mail novamente cria outro destinatário e outro token individual.

**O reenvio retorna “Failed to send email.”** O código encontrou uma exceção genérica. A mensagem não prova rejeição pelo provedor. Confira o endereço e o horário de envio antes de tentar mais tarde ou compartilhar o link por um canal aprovado. Um horário inalterado não é comprovante de entrega.

**O destinatário nunca vê a mensagem.** Peça que confira o spam, a quarentena e os filtros da organização. Você pode copiar o link, mas lembre-se de que a URL pública base pode permitir envios anônimos se as regras da solicitação ativa permitirem.

**O controle não aparece.** O botão da linha não envia lembretes a quem já enviou. Para uma linha pendente, confira a permissão de gerenciar todos os compartilhamentos ou só os próprios e o escopo de pastas da solicitação.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação de arquivos](/sharing/manage-file-request)
