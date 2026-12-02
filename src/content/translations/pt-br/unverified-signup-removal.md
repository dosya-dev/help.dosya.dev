---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verifique seu e-mail em até 24 horas depois de criar a conta",
  "summary": "Contas criadas com e-mail que ficam 24 horas sem verificação são apagadas. Veja quem é afetado, como verificar a tempo e como começar de novo depois da remoção.",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/src/pages/api/internal/accounts/sweep-unverified.ts (prazo de 24 horas, lotes de hora em hora, contas OAuth fora da varredura), apps/api/src/pages/api/auth/signup.ts (reaproveitamento de um registro não verificado sem redefinir created_at), apps/api/src/lib/oauth.ts e apps/api/src/lib/mobile-oauth.ts (verifyAccountAndClearInheritedPassword), apps/api/src/lib/account/purge.ts, apps/api/src/lib/email/templates.ts e apps/help/src/content/articles/signin-complete-email-verification.md. Nenhuma conta ficou 24 horas sem verificação para observar uma remoção real.",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "conta não verificada",
    "prazo para verificar o e-mail",
    "conta removida após a criação",
    "código de verificação",
    "criar a conta de novo",
    "verificação de e-mail"
  ],
  "sourceRevision": 1,
  "sourceHash": "dfd40654abcb0608e6304d637760186cb54a560151f1e46ee31058d3c9dd14df"
}
---
Uma conta nova criada com endereço de e-mail e senha precisa provar que o endereço é seu. Até você digitar o código que enviamos por e-mail, a conta não consegue entrar. Se ela ficar 24 horas sem verificação, nós a apagamos.

Isso só afeta contas criadas com e-mail que nunca foram verificadas. Contas criadas com **Google**, **GitHub** ou **Apple** contam como verificadas desde o primeiro momento, porque o provedor já confirmou o endereço. Uma conta que já foi verificada uma vez nunca é removida por esta regra.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="Quatro painéis: criar a conta, digitar o código recebido por e-mail, reenviar ou trocar o endereço e verificar em até 24 horas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifique em até 24 horas. Depois disso, contas criadas com e-mail e não verificadas são apagadas. <a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Por que removemos contas não verificadas

Uma conta não verificada não consegue entrar, então não guarda arquivos e ninguém pode usá-la. A maioria vem de endereços digitados errado ou de tentativas abandonadas. Mantê-las também deixaria o endereço de e-mail preso: ninguém mais, nem o verdadeiro dono, conseguiria registrá-lo. Removê-las depois de um dia libera o endereço e tira dos nossos sistemas dados pessoais que não podemos usar.

## Passos: verifique antes do prazo

1. Crie a conta com seu endereço de e-mail e senha. Enviamos na hora um código de seis dígitos para esse endereço.
2. Abra o e-mail com o título **Your dosya.dev verification code** e confira o remetente e o endereço para o qual ele foi enviado.
3. Digite o código em **Verifique seu e-mail** e selecione **Verificar e-mail**. Um código vale por 10 minutos.
4. Se o código expirou ou nunca chegou, selecione **Reenviar código** e use só o e-mail mais recente. Procure também nas pastas de spam ou de quarentena.
5. Se você digitou o endereço errado, selecione **Usar outro e-mail** e crie a conta de novo com o endereço certo.
6. Quando o código é aceito, o dosya abre **Welcome** (ou o resgate de código pendente). A conta fica verificada, e a regra das 24 horas deixa de valer para ela.

O [guia de verificação de e-mail](/account/signin-complete-email-verification) explica em detalhes os limites de reenvio e os bloqueios de código.

## O que conta para as 24 horas

A contagem começa quando a conta é criada pela primeira vez. Enviar de novo o formulário de criação de conta com o mesmo endereço não reinicia a contagem: reaproveitamos a conta pendente e enviamos um código novo, mas o horário de início original continua valendo.

Procuramos contas com prazo vencido uma vez por hora, então a remoção pode acontecer até cerca de uma hora depois do prazo. Se você verificar a qualquer momento antes de a sua conta ser selecionada, ela é mantida.

Muitos códigos errados podem bloquear a verificação por até 24 horas. Se esse bloqueio durar mais que o prazo, a conta pode ser apagada antes de você conseguir tentar de novo. Nesse caso, basta criar a conta de novo quando o endereço estiver livre.

## Um jeito mais rápido: entre com um provedor

Se o endereço pertence a uma conta Google, GitHub ou Apple, você pode entrar com esse provedor em vez de esperar um código. Usar o mesmo endereço verifica a conta pendente na hora. A senha que você escolheu ao criar a conta é substituída, então a partir daí você entra com o provedor ou define uma nova senha mais tarde. Veja [métodos de login](/account/identity-and-sign-in).

## Resultado esperado

Uma conta verificada é mantida sem prazo. Uma não verificada é apagada depois de 24 horas, junto com o espaço de trabalho vazio que criamos para ela, e o endereço de e-mail fica livre para um novo registro.

## Se a sua conta foi removida

Você não perdeu nenhum arquivo: como não era possível entrar na conta, ela não tinha nada guardado. Para começar de novo, siga a [criação de conta](/account/create-and-verify-account). Você pode usar o mesmo endereço de e-mail, que será tratado como novo. Se você usou um código de licença ou promocional, digite-o novamente depois de verificar o e-mail.

## Guias relacionados

- [Concluir a verificação de e-mail](/account/signin-complete-email-verification)
- [Criar e verificar sua conta](/account/create-and-verify-account)
- [Entender os métodos de login](/account/identity-and-sign-in)
