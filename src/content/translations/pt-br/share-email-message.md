---
{
  "articleId": "hc-share-email-message",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um link de compartilhamento com mensagem por email",
  "summary": "Envie uma URL de compartilhamento do dosya e uma mensagem de até 500 caracteres a até 50 pessoas. Entenda os detalhes de entrega no app web e o resultado mais simples no celular.",
  "category": "sharing",
  "articleSlug": "share-email-message",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente no código em 2026-10-14 com apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/hooks.ts, apps/api/src/lib/share/email.ts, apps/api/src/pages/api/files/[id]/share-email.ts e apps/api/src/pages/api/files/share-message-cap.unit.test.ts. Nenhum email foi enviado em produção.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "link de compartilhamento com mensagem por email",
    "enviar arquivo da nuvem por email",
    "destinatários de compartilhamento de arquivos",
    "compartilhar por email no dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "874a252ad81f323f577bf9272123dddf4765654a136a06f9adaa54ac3b2e1f01"
}
---
O dosya pode criar uma URL de compartilhamento, enviá-la a uma lista de emails e incluir uma mensagem pessoal opcional no mesmo email com identidade visual. A mensagem dá contexto. Os controles de acesso continuam sendo validade, senha, só visualização, limite de downloads e verificação de destinatários específicos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-email-message-workflow-map-2026-10-14.webp" alt="Fluxo de envio por email: entrada de emails, mensagem pessoal com limite, regras do link e resultado do envio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dê contexto ao destinatário no campo de mensagem. Mantenha segredos sensíveis em outro canal e controle o acesso nas configurações do link. <a class="workflow-map-full" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites e comportamento da entrega

Um link aceita até 50 emails distintos após a normalização. A mensagem opcional aceita até 500 caracteres após remover espaços nas extremidades. A API recusa texto maior com **Message is too long (max 500 characters)** antes de criar o compartilhamento. Não inclua senha do link, código de verificação nem conteúdo confidencial. Todos os destinatários selecionados recebem a mensagem.

Enviar exige a permissão **Criar links de compartilhamento** e acesso ao item. As regras de compartilhamento do espaço de trabalho e os limites do plano grátis continuam valendo. Destinatários cadastrados podem receber um item na caixa de entrada do app e uma notificação push, além do email. Destinatários externos recebem o email com a URL.

## Etapas

1. Abra **Compartilhar** no arquivo ou pasta. No app web, você também pode selecionar vários arquivos antes para enviar um link de conjunto.
2. Escolha **Por e-mail** no diálogo web ou **Enviar por e-mail** no celular.
3. Adicione os emails desejados em **Destinatários** ou **A**. Remova qualquer email adicionado que não faça parte do público final.
4. Em **Mensagem**, escreva uma mensagem curta, como a ação desejada e o prazo. Use até 500 caracteres.
5. Decida se ativa **Só essas pessoas podem abrir.** Com a opção ativa, cada destinatário precisa verificar o email convidado. Desativada, quem receber a URL encaminhada pode usar o link.
6. Confira **Validade** ou **Expira** e configure a senha e as restrições de download desejadas.
7. Selecione **Enviar** no app web ou **Send to N people** no celular.
8. Leia o resultado antes de fechar. No app web, sucesso em todos os envios mostra **Shared with N recipients.** Resultados mistos listam emails que o dosya não alcançou. No celular, aparece **Enviado** após qualquer resposta HTTP de sucesso.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Tela de análises após enviar por email para ver verificação de destinatários, acessos e downloads, não o transporte de email." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>As análises começam na verificação do destinatário e no acesso ao link. Não são um comprovante de entrega por email da mensagem pessoal. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Entenda o resultado do envio

O app web mostra **Compartilhamento privado enviado** para uma entrega restrita e **Compartilhamento enviado** para uma entrega pública. Se só algumas mensagens falharem, informa **Sent to X of N. Could not reach: address...**. Essas falhas não cancelam emails enviados com sucesso nem removem o link já criado.

O celular descarta a contagem de envios e a lista de emails com falha da resposta. Mostra **Enviado** se a resposta HTTP indicar sucesso, mesmo com entrega parcial. Use o app web se precisar saber quais emails falharam. Se todos falharem, o servidor retorna **Could not send email** a qualquer cliente. Confira **Compartilhado** antes de enviar de novo, pois o link é criado antes do envio dos emails.

O **Registro de acessos** do proprietário registra acessos e downloads, não a entrega SMTP. Num link restrito, o painel **Convidados** muda de **Não aberto** para **Verificado** após o destinatário concluir a etapa de código. Um compartilhamento público por email não prova qual pessoa com acesso à caixa de entrada usou a URL encaminhada.

## Resultado esperado

Cada email alcançado recebe a mesma URL com as regras de acesso e a mensagem escrita. O app web mostra detalhes de entrega total ou parcial. O celular só confirma que a requisição deu certo. As análises posteriores começam quando os destinatários verificam, abrem ou baixam.

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Veja a atividade do link](/sharing/link-activity)
