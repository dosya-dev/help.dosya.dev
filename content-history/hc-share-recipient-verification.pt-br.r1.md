---
{
  "articleId": "hc-share-recipient-verification",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use um código de verificação de destinatário",
  "summary": "Use o código de seis dígitos enviado por email para um compartilhamento privado, considerando os 10 minutos citados no email e os 15 minutos reais aceitos pelo servidor.",
  "category": "sharing",
  "articleSlug": "share-recipient-verification",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código em 2026-10-14 com apps/mobile/app/s/[token].tsx, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/email.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/request-code.ts e apps/api/src/pages/api/share/[token]/verify-code.ts. Em produção: nenhum código foi solicitado.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "verificação de destinatário do compartilhamento",
    "código de acesso a arquivo compartilhado",
    "código de compartilhamento privado",
    "compartilhamento seguro de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "3713bf8eacac70188d6c0619652d3379e485f96ea9a26dc0f8bfca0149916204"
}
---
Um compartilhamento privado do dosya só abre após o visitante comprovar acesso a um email convidado para aquele link. O servidor mantém o código de seis dígitos válido por 15 minutos. A verificação bem-sucedida dá acesso ao navegador ou app por 30 minutos. Não exige uma conta do dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" alt="Fluxo de link privado: digitar o email convidado, informar o código de seis dígitos e acessar o arquivo compartilhado desbloqueado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use logo o email convidado e o código mais recente. O email cita 10 minutos, mas a validação no servidor permite 15. <a class="workflow-map-full" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de digitar um código

Esta etapa só aparece para um link criado com **Só estas pessoas podem abrir**. Digite o email exato do convite. O dosya compara o valor normalizado em minúsculas. A resposta sempre diz **If that address was invited, a code is on its way.**, esteja o email na lista ou não, sem revelar a lista do remetente.

Pedir um novo código substitui o anterior pendente. Cada código permite cinco tentativas incorretas. Pedidos têm limite de cinco por link e IP do visitante em 15 minutos. Verificações têm limite de dez no mesmo intervalo. Esses limites dos endpoints são separados do teto de cinco erros por código.

## Etapas

1. Abra a URL privada. No celular, a tela diz **Este link é só para você**.
2. Digite o email para o qual o remetente enviou o compartilhamento e escolha **Enviar código**.
3. Procure o email com o assunto **Your dosya.dev access code**. Ele cita o remetente ou o item quando a informação está disponível. A mensagem diz que o código vence em 10 minutos, mas o servidor armazena o código e o aceita por 15 minutos.
4. Volte à mesma página e digite os seis dígitos atuais no campo do código.
5. Selecione **Verificar**. O dosya recarrega o compartilhamento após conceder ao destinatário acesso àquela URL específica.
6. Se o link também tiver senha, conclua a etapa separada **Senha necessária**.
7. Abra ou baixe o arquivo conforme permitido. Compartilhamentos de só visualização omitem downloads mesmo após a verificação de identidade.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Atividade do link restrito com convidados marcados como Verificado ou Não aberto após o uso do código por email." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O código verificado marca o email convidado como verificado para o proprietário. Registros individuais de acesso continuam anônimos. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resolva problemas de verificação

- **That code is not correct** consome uma das cinco tentativas. Confira a mensagem mais recente e digite de novo os seis dígitos.
- **That code has expired. Request a new one.** indica que passaram mais de 15 minutos. Volte à etapa do email e solicite outro código.
- **Too many incorrect codes. Request a new one.** aparece após o quinto erro e exige emitir outro código.
- **Request a new code to continue** indica que não há código ativo salvo para aquele destinatário.
- **Could not send the code. Try again shortly.** indica falha na entrega do email. Espere antes de pedir de novo.
- Uma resposta de limite de requisições exige a espera informada. Cliques repetidos não prolongam o código antigo.

A verificação bem-sucedida marca o email como verificado e envia ao criador do link um evento no app que identifica o email convidado aprovado. O acesso vence em 30 minutos. Uma visita posterior pode exigir outro código, mesmo que a lista do proprietário ainda mostre **Verificado**.

Os 10 minutos citados no email e os 15 minutos de validade no servidor não coincidem. Entre os minutos 11 e 15, o código mais recente ainda pode funcionar se restarem tentativas e o link estiver disponível. Pedir outro código o substitui imediatamente. Após os 15 minutos do servidor, aplica-se o erro de código vencido.

## Resultado esperado

O item compartilhado só carrega após verificar o código atual de uma caixa de entrada convidada. Emails não convidados não recebem acesso. Códigos vencidos ou sem tentativas restantes falham, e só encaminhar a URL continua insuficiente.

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Leia a atividade do link](/sharing/link-activity)
