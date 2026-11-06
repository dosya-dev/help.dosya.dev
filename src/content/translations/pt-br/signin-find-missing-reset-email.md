---
{
  "articleId": "hc-signin-find-missing-reset-email",
  "locale": "pt-br",
  "revision": 1,
  "title": "Encontrar um e-mail de redefinição de senha que não chegou",
  "summary": "Confira o endereço da conta e os e-mails filtrados, respeite o intervalo de espera e peça uma nova mensagem de recuperação do dosya. A resposta não revela se a conta existe.",
  "category": "account",
  "articleSlug": "signin-find-missing-reset-email",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "A página atual de recuperação de senha, a resposta genérica de sucesso, a exigência de e-mail verificado, o intervalo de espera de 10 minutos, a validade do token de 30 minutos e a geração do e-mail de redefinição foram revisados no código local e nos testes pertinentes em 2026-10-14. A captura de tela usa uma conta isolada.",
  "related": [
    "hc-password-reset",
    "hc-signin-replace-expired-reset-link",
    "hc-identity-methods"
  ],
  "keywords": [
    "e-mail de redefinição de senha não recebido",
    "link de redefinição do dosya não chegou",
    "e-mail para recuperar senha esquecida",
    "e-mail de recuperação da conta",
    "e-mail de redefinição no spam"
  ],
  "sourceRevision": 2,
  "sourceHash": "9dd365b24ed30effd7a6ed5908501222119f754ad5b9112a8823c3a11d370798"
}
---
O dosya sempre mostra a mesma mensagem de sucesso após um pedido de redefinição, mesmo com endereço desconhecido ou não verificado. Isso protege a privacidade da conta. A mensagem só confirma que o pedido foi aceito, não que um e-mail foi enviado.

## Antes de começar

- Anote o endereço exato que você costuma usar para entrar, com a grafia e o domínio corretos.
- Veja se a conta foi criada só com Google, Apple ou outro método de login.
- Mantenha acesso à caixa de entrada, ao spam, ao lixo eletrônico, à quarentena e às regras de encaminhamento.
- Não compartilhe capturas de tela com a URL de redefinição ou detalhes de segurança do e-mail.

## Passos: localizar ou substituir o e-mail de redefinição

1. Abra **Forgot password**, digite o e-mail exato da conta e conclua a verificação.
2. Selecione **Enviar link de redefinição** uma vez. A página diz que o link está a caminho se houver uma conta com esse endereço.
3. Aguarde alguns minutos. Depois, pesquise em todos os e-mails pelo assunto **Reset your dosya.dev password** e pelo domínio de remetente `dosya.dev`.
4. Confira spam, lixo eletrônico, promoções, abas de destaques ou outras abas da caixa de entrada, quarentena da organização e regras da caixa postal.
5. Confirme que o endereço é verificado. O dosya não envia redefinições de senha para endereços de conta não verificados.
6. Evite cliques repetidos. O dosya permite um e-mail de redefinição por conta a cada 10 minutos e ignora pedidos feitos antes desse prazo sem avisar, mantendo a mesma mensagem que protege a privacidade.
7. Após 10 minutos, peça uma nova mensagem se nenhuma chegou. Abra só a mais recente: um novo token emitido invalida os tokens de redefinição anteriores ainda não usados.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Página de recuperação de senha do dosya após abrir um e-mail de redefinição válido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Uma mensagem de recuperação válida abre o formulário de senha do dosya. Trate a URL como segredo e use a mensagem mais recente. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma nova mensagem de redefinição chega à caixa de e-mail correta e verificada e abre a página **Definir nova senha** do dosya. O link fica privado e é usado antes do fim da validade de 30 minutos.

## Limites e detalhes importantes

- Links de redefinição expiram após 30 minutos e são de uso único.
- A tela de sucesso não confirma se existe uma conta para o endereço informado.
- O provedor de e-mail pode atrasar ou colocar a mensagem em quarentena após o dosya aceitar o pedido.
- O suporte nunca deve pedir a URL de redefinição, a senha ou o código de verificação em duas etapas.

## Solução de problemas

**Você pode ter usado outro endereço de login.** Confira o gerenciador de senhas, as notificações anteriores do dosya e o provedor de identidade usado na criação da conta. Não teste endereços de outras pessoas.

**A mensagem chegou, mas o link expirou.** Aguarde o intervalo de espera, peça um novo link e use o e-mail mais recente.

**Nada chega com o endereço correto e verificado após uma nova tentativa cuidadosa.** Contate o suporte privado com o endereço, o horário aproximado do pedido e o provedor de e-mail. Não inclua a senha do e-mail nem links de redefinição.

## Guias relacionados

- [Redefinir sua senha](/account/reset-password)
- [Substituir um link de redefinição expirado](/account/signin-replace-expired-reset-link)
- [Entender os métodos de login](/account/identity-and-sign-in)
