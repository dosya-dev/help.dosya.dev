---
{
  "articleId": "hc-signin-resolve-oauth-password-mismatch",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver divergências entre identidades OAuth e senha",
  "summary": "Resolva a confusão entre Google, GitHub, Apple e senha no login do dosya: identifique o método original da conta e adicione uma senha.",
  "category": "account",
  "articleSlug": "signin-resolve-oauth-password-mismatch",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/login.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/lib/oauth-accounts.ts e apps/api/src/pages/api/me/password.ts. Não houve tentativa de autenticação em produção. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Foram qualificados a propagação do cache e o vínculo de credenciais preservadas, quando aplicável. As instruções de revogação web e contato sem login foram alinhadas. A janela TOTP de três intervalos foi distinguida da tolerância de diferença no relógio. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "resolver divergência entre OAuth e senha no login",
    "detalhes da recuperação do login da conta",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "08979a56397571c48c4b666cd710887973a0c6ea2d9ac0a8a471a620f75aff31"
}
---
Uma conta criada com Google, GitHub ou Apple inicialmente não tem uma senha utilizável do dosya. Tentar adivinhar a senha do provedor gera a mesma resposta **Invalid email or password** de qualquer login com senha malsucedido.

<figure class="help-screenshot"><a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp"><img src="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp" alt="Mapa de login OAuth: Continue with Google, GitHub ou Apple, Password Not set e Set a password." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O fluxo volta primeiro ao provedor vinculado e depois adiciona uma senha do dosya em Password and 2FA, se desejado. <a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Em **Log In**, use o provedor escolhido originalmente: **Continuar com Google**, **Continuar com GitHub** ou **Continuar com Apple**. O selo **Último uso** reflete só a escolha salva neste navegador, não o histórico da conta confirmado pelo servidor.
2. Em erros do provedor, siga o aviso exato. Se faltar e-mail, ele pede um e-mail verificado ou público no provedor e acesso ao e-mail. O cancelamento informa que o login foi cancelado. Outras falhas oferecem outro método.
3. Após entrar pelo provedor, abra **Perfil → Senha e 2FA**. Uma conta só com OAuth mostra **Senha — Vazio** e **Definir senha**.
4. Defina uma senha com pelo menos 8 caracteres. Você não precisa informar a senha atual, pois ela não existe. O sucesso mostra **Senha definida — Agora você também pode entrar com e-mail e senha.**
5. Nas próximas visitas, você pode acessar a mesma conta do dosya tanto pela identidade vinculada do provedor quanto pelo e-mail e pela senha recém-definida.
6. Se o e-mail do provedor mudar, o identificador estável do provedor continua vinculado à conta existente. No primeiro vínculo, a correspondência canônica do e-mail pode associar o provedor a um usuário existente do dosya.
7. Contate o suporte antes de criar outra conta se o provedor retornar uma identidade diferente ou endereço de retransmissão inacessível.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Tela de recuperação de autenticação do dosya com campo de e-mail para voltar à conta desejada em vez de criar uma duplicata." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use a recuperação da conta ou o provedor original quando um endereço de retransmissão inacessível ou uma identidade diferente do provedor impedir o login. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Definir uma senha é uma mudança de segurança: a credencial de quem faz a requisição e as diretamente vinculadas no mesmo dispositivo seguem conectadas. As outras de navegador ou celular são revogadas e a invalidação do cache começa. Outra instância isolada do worker ou cache de borda pode reter brevemente a autorização. Após a invalidação do cache se propagar, confira a recusa de uma nova requisição autenticada em outro dispositivo sob seu controle. Isso não muda a senha do provedor.

## Resultado esperado

Você entra na conta desejada do dosya pelo provedor original. **Definir senha** adiciona um segundo método de login, se desejado. A participação nos espaços de trabalho e os arquivos ficam com a conta identificada, sem passar de uma identidade para outra.

## Guias relacionados

- [Redefinir sua senha](/account/reset-password)
- [Entender os métodos de login](/account/identity-and-sign-in)
