---
{
  "articleId": "hc-signin-replace-expired-reset-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Substituir um link de redefinição de senha expirado",
  "summary": "Peça um novo link após o intervalo de espera, descarte mensagens antigas e use o link de uso único mais recente dentro da validade de 30 minutos.",
  "category": "account",
  "articleSlug": "signin-replace-expired-reset-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "As páginas atuais de recuperação e redefinição de senha, a validade do token de 30 minutos, o uso único, a invalidação de tokens antigos, o intervalo de espera de 10 minutos e a continuação para verificação em duas etapas foram revisados no código local e nos testes pertinentes em 2026-10-14. A captura de tela usa uma conta isolada. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Foram qualificados a propagação do cache e o vínculo de credenciais preservadas, quando aplicável. As instruções de revogação web e contato sem login foram alinhadas. A janela TOTP de três intervalos foi distinguida da tolerância de diferença no relógio. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-password-reset",
    "hc-signin-find-missing-reset-email",
    "hc-two-factor"
  ],
  "keywords": [
    "link de redefinição de senha expirado",
    "pedir novo e-mail de redefinição",
    "link de recuperação do dosya expirou",
    "redefinição de senha de uso único",
    "recuperação da conta"
  ],
  "sourceRevision": 3,
  "sourceHash": "f7fcaa62061d8f1bac11c6c52fc6cc777f3e12f42db7cd80823344153e6e131e"
}
---
Um link de redefinição de senha do dosya expira 30 minutos após a emissão e só funciona uma vez. Um novo token de redefinição também invalida os anteriores ainda não usados da mesma conta. Substitua o link expirado em vez de reabrir mensagens antigas repetidamente.

## Antes de começar

- Confirme que o erro veio de uma página de redefinição do `dosya.dev`.
- Mantenha disponível o e-mail correto e verificado da conta.
- Feche as abas antigas de redefinição e evite copiar suas URLs em conversas, notas ou chamados.
- Aguarde 10 minutos após o pedido de redefinição mais recente antes de pedir outra mensagem.

## Passos: pedir e usar um novo link

1. Na mensagem de link expirado, siga **Solicitar outro link** ou abra **Forgot password** diretamente.
2. Digite o e-mail exato da conta e conclua a verificação.
3. Selecione **Enviar link de redefinição** uma vez. Pedidos dentro do intervalo de espera de 10 minutos por conta retornam a mensagem normal de sucesso, mas não enviam outro e-mail.
4. Encontre a mensagem mais recente com o assunto **Reset your dosya.dev password**. Compare os horários de entrega e ignore todas as mensagens anteriores de redefinição.
5. Abra o link mais recente em um dispositivo confiável. O dosya carrega o token na memória e o remove da barra de endereços para reduzir a exposição acidental.
6. Digite e confirme uma nova senha forte e envie o formulário uma vez.
7. Conclua a verificação em duas etapas se solicitada. A redefinição já terminou antes dessa verificação. O segundo fator autoriza a nova sessão.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Página Set a new password do dosya aberta por um e-mail válido de recuperação." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O link válido mais recente abre este formulário. Conclua-o dentro de 30 minutos e envie-o só uma vez. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O link mais recente abre o formulário de senha, a nova senha é aceita e o token não pode ser reutilizado. O dosya inicia uma nova sessão na conta ou segue para a verificação em duas etapas.

## Limites e detalhes importantes

- Links expirados, já usados ou invalidados não podem ser reativados.
- Pedir outra redefinição cedo demais não prolonga o token existente nem envia uma segunda mensagem.
- Redefinir a senha revoga as credenciais anteriores de navegador e celular e inicia a invalidação do cache. Outra instância isolada do worker já em execução ou cache de borda pode reter brevemente a autorização. Após a invalidação do cache se propagar, confira a recusa de uma nova requisição autenticada em outro dispositivo sob seu controle.
- Se o envio do código de verificação em duas etapas falhar após a redefinição, entre normalmente com a nova senha para iniciar outra verificação.

## Solução de problemas

**A mensagem mais recente ainda indica link expirado.** Confira o horário de entrega e o relógio do dispositivo. Aguarde o intervalo de espera e peça um último link de redefinição.

**O link informa que já foi usado.** Tente entrar com a senha definida nessa tentativa. Se não funcionar, peça um novo link.

**O formulário diz que o link está ausente ou é inválido.** Abra o link completo diretamente no e-mail. Um produto de segurança ou uma cópia manual pode ter removido o fragmento do token.

## Guias relacionados

- [Redefinir sua senha](/account/reset-password)
- [Encontrar um e-mail de redefinição que não chegou](/account/signin-find-missing-reset-email)
- [Usar a verificação em duas etapas](/account/two-factor)
