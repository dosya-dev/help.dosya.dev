---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "pt-br",
  "revision": 2,
  "title": "Verificar um e-mail antes de entrar",
  "summary": "Conclua a verificação de e-mail do dosya com o código de seis dígitos mais recente. Entenda a validade, os limites de tentativas e como recuperar o acesso se o envio falhar.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificado localmente no código de apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts e apps/api/src/lib/verification-lockout.ts. Não houve tentativa de autenticação em produção.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "concluir verificação de e-mail para entrar",
    "recuperar acesso à conta",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "9961d4b9a7a704e72d32886b7fa3365ad6212a1029f6f7e4debb0d9b18e73c47"
}
---
Quem tenta entrar com senha em uma conta não verificada recebe a mensagem **Please verify your email before signing in.** A página de verificação aceita o código de seis dígitos enviado ao endereço pendente. Cada código expira após 10 minutos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Mapa de quatro passos: Verify your email, código de seis dígitos, Resend code após 30 segundos e destino após o login." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A imagem do fluxo de trabalho mostra a conferência do endereço, o código de seis dígitos mais recente, o intervalo de espera para reenviar e o destino final: Welcome ou o resgate pendente. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Acesse **Verifique seu e-mail** ao criar a conta ou pelo link de verificação e confirme o endereço exibido.
2. Digite exatamente seis dígitos e selecione **Verificar e-mail**. Qualquer outra entrada é recusada no próprio navegador com **Digite o código de 6 dígitos do seu e-mail.**
3. Use só a mensagem mais recente. **Reenviar código** invalida todos os códigos anteriores ainda não usados, cria um novo código válido por 10 minutos e mostra **Enviamos um novo código para o seu e-mail.**
4. Aguarde pelo menos 30 segundos entre reenvios. Pedir outro antes disso retorna **Please wait Ns before requesting another code.** O limite é de 5 reenvios por endereço IP por hora.
5. Cada código aceita até 5 tentativas. Verificações expiradas ou ausentes mostram **This code has expired. Request a new one.** ou **No active verification code. Request a new one.**
6. Os erros continuam contando mesmo quando você pede um código novo. O bloqueio vale para a conta inteira: 10 erros bloqueiam por 15 minutos, 20 por 1 hora e 30 ou mais por 24 horas.
7. Se o e-mail não chegar, confira spam ou quarentena. Depois, use **Falar com o suporte** ou **Usar outro e-mail**.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Tela Verify your email com código de seis dígitos, Verify email, Resend code, Contact support e Use a different email." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>O formulário mostra o endereço de destino e os links de recuperação abaixo do código e dos controles de verificação e reenvio. <a href="/screenshots/account-email-verification-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A verificação também tem limite de requisições: 20 por IP a cada 15 minutos. O código aceito é consumido e não pode ser reutilizado.

## Resultado esperado

O dosya marca o e-mail como verificado, zera o bloqueio por erros na verificação, cria uma sessão de navegador de 30 dias e limpa o cookie de e-mail pendente. A API de verificação retorna `/welcome`, mas a página web confere antes o caminho pós-autenticação salvo: um resgate pendente segue para `/redeem`. Sem ele, o navegador abre **Welcome**. Depois, o login com senha não retorna mais o erro de e-mail não verificado.

Conclua a verificação em até 24 horas depois de criar a conta. Contas criadas com e-mail que continuam sem verificação depois disso são apagadas, como explica [a regra de verificação em 24 horas](/account/unverified-signup-removal).

## Guias relacionados

- [Redefinir sua senha](/account/reset-password)
- [Entender os métodos de login](/account/identity-and-sign-in)
