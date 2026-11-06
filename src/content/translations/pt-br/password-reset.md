---
{
  "articleId": "hc-password-reset",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entrar e redefinir uma senha esquecida",
  "summary": "Peça um link de redefinição, escolha uma nova senha e conclua a verificação em duas etapas se a conta exigir.",
  "category": "account",
  "articleSlug": "reset-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fluxos atuais de login, senha esquecida, redefinição de senha e 2FA após a redefinição revisados no app web local atual, na API e nos testes de redefinição de senha em 2026-10-12. A entrega de e-mail não foi testada em produção.",
  "related": [
    "hc-create-account",
    "hc-two-factor-recovery",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "esqueci a senha",
    "redefinir senha",
    "entrar",
    "e-mail de redefinição",
    "problema de login"
  ],
  "sourceRevision": 1,
  "sourceHash": "45f7af9afbb42e552beb33cdb78d1f90621eee6cb57a7d3b4abba3c0ad46a779"
}
---
Use **Redefinir senha** quando não conseguir entrar em uma conta com e-mail e senha. O link de redefinição muda a senha. Se a conta tiver verificação em duas etapas, ainda será preciso concluir a segunda etapa antes de criar uma sessão.

## Antes de começar

- Use o endereço de e-mail atualmente vinculado à conta dosya.
- Confira se normalmente entra com Google, GitHub ou Apple. Uma conta criada só com um provedor de identidade pode não ter senha até que você defina uma no Perfil.
- Mantenha acesso à caixa de e-mail e, se estiverem ativados, ao app de autenticação ou aos códigos de recuperação.
- Use um dispositivo privado e feche as páginas de redefinição de senha ao terminar.

## Passos: pedir e concluir uma redefinição

1. Abra a página de login do dosya e selecione **Redefinir senha**.
2. Informe o e-mail da conta e conclua a verificação contra abuso.
3. Selecione **Enviar link de redefinição**.
4. Confira a caixa de entrada e a pasta de spam. A confirmação não revela de propósito se existe uma conta para esse endereço.
5. Abra o e-mail de redefinição mais recente e acesse o link.
6. Digite e confirme uma nova senha que cumpra os requisitos exibidos.
7. Envie a redefinição. Após a troca bem-sucedida, os links anteriores deixam de funcionar.
8. Se solicitado, informe o código do app de autenticação, do e-mail ou de recuperação. Redefinir a senha não dispensa a verificação em duas etapas.
9. Depois de entrar, confira as sessões ativas e revogue as que não reconhecer.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Página de redefinição de senha do dosya com e-mail, verificação contra abuso e botão “Send reset link”." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Informe o e-mail da conta e selecione Send reset link. A resposta permanece genérica para proteger a privacidade da conta. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O link válido mais recente abre o formulário de redefinição. Após a nova senha ser aceita, o login é concluído normalmente nas contas sem verificação em duas etapas. Nas contas com a verificação ativada, você precisa concluir a segunda etapa antes que uma sessão seja criada.

## Limites e comportamento de segurança

- Links de redefinição expiram e têm finalidade única. Peça outro quando a página informar que o link é inválido ou expirou.
- Pedidos repetidos podem acionar um intervalo de espera ou um limite de requisições.
- O formulário não confirma se um e-mail pertence a uma conta.
- Mudar a senha não revoga chaves de API. Confira-as separadamente se suspeitar de invasão.
- Se sua conta só usa login social, entre pelo provedor ou defina uma senha no Perfil enquanto estiver conectado.

## Solução de problemas

**O e-mail não chega.** Confira o endereço e a pasta de spam. Aguarde o prazo normal de entrega. Se pediu mais de uma vez, use só o e-mail mais recente.

**O link expirou ou já foi usado.** Volte a **Redefinir senha** e peça um novo link.

**A nova senha funciona, mas a 2FA impede o login.** Se usa um app de autenticação, use um código de recuperação salvo. Veja o guia de recuperação abaixo.

**A conta usa login social.** Tente o provedor original. Se já tiver outra sessão ativa, abra **Perfil → Senha e 2FA** para definir uma senha.

**Você não pediu a redefinição.** Não abra o link. Em um dispositivo confiável já conectado, confira as sessões, a senha, as configurações da verificação em duas etapas e as chaves de API.

## Guias relacionados

- [Criar uma conta e verificar seu e-mail](/account/create-and-verify-account)
- [Recuperar o acesso quando a segunda etapa estiver indisponível](/account/two-factor-recovery)
- [Agir diante de atividades suspeitas na conta](/account/suspicious-activity)