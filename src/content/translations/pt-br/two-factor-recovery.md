---
{
  "articleId": "hc-two-factor-recovery",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recuperar o acesso sem o segundo fator",
  "summary": "Use um código de recuperação salvo e de uso único se não puder acessar o aparelho com o app de autenticação. Depois, troque os códigos e revise a segurança da conta.",
  "category": "account",
  "articleSlug": "two-factor-recovery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "O fluxo atual de código de recuperação no login com verificação em duas etapas, o uso único dos códigos e os controles para gerá-los novamente foram revisados no app web local atual, na API e nos testes automatizados em 2026-10-12. Nenhum código de recuperação real foi digitado ou capturado. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Foram qualificados a propagação do cache e o vínculo de credenciais preservadas, quando aplicável. As instruções de revogação web e contato sem login foram alinhadas. A janela TOTP de três intervalos foi distinguida da tolerância de diferença no relógio. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-two-factor",
    "hc-password-reset",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "app de autenticação perdido",
    "código de recuperação",
    "recuperação da 2FA",
    "segundo fator",
    "celular perdido"
  ],
  "sourceRevision": 2,
  "sourceHash": "4eb96e1637004ea2b0356f652d4894f78346e5e98de08911edf631e455b4d4e2"
}
---
A verificação em duas etapas por app de autenticação fornece códigos de recuperação de uso único na configuração. Use um deles se souber a senha da conta, mas não puder acessar o dispositivo com o app.

A verificação em duas etapas por e-mail não usa códigos de recuperação do app de autenticação. Recupere o acesso ao e-mail ou contate o suporte privado com dados não secretos da conta.

## Antes de começar

- Primeiro, conclua o login normal com e-mail e senha.
- Encontre os códigos salvos ao configurar o app de autenticação. Nunca os envie ao suporte ou a outra pessoa.
- Use um dispositivo confiável e uma conexão privada.
- Cada código de recuperação só funciona uma vez.

## Passos: entrar com um código de recuperação

1. Em **Verificação em duas etapas**, selecione **Usar um código de recuperação**.
2. Digite um código não usado no formato exibido.
3. Selecione **Usar código de recuperação**.
4. Após entrar, abra **Perfil → Senha e 2FA**.
5. Confira a quantidade de códigos de recuperação restantes.
6. Se os códigos foram expostos ou restam poucos, use a opção de gerar novos códigos e confirme com a senha atual.
7. Guarde os códigos substitutos fora da internet. Gerar novos códigos invalida o conjunto anterior.
8. Configure um app de autenticação substituto se o dispositivo original estiver permanentemente indisponível.

<figure class="help-screenshot"><a href="/screenshots/account-two-factor-recovery-2026-10-12.webp"><img src="/screenshots/account-two-factor-recovery-2026-10-12.webp" alt="Página Two-factor authentication do dosya no campo Recovery code, com botão Use recovery code." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Selecione Use a recovery code instead, digite um código não usado e continue. Não inclua um código real em capturas de tela ou mensagens ao suporte. <a href="/screenshots/account-two-factor-recovery-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um código de recuperação válido e não usado conclui a verificação do segundo fator e cria uma sessão autenticada. O código é marcado como usado e não pode autenticar outro login.

<figure class="help-screenshot"><a href="/screenshots/two-factor-enabled-2026-10-10.webp"><img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Configurações de senha e verificação em duas etapas do dosya com proteção por app de autenticação ativa e códigos de recuperação restantes." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Após recuperar o acesso, volte a Password & 2FA para revisar o método e substituir códigos de recuperação quando necessário. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites e comportamento de segurança

- Códigos de recuperação se aplicam à verificação em duas etapas por app de autenticação e são de uso único.
- Gerar novos códigos invalida todos os não usados do conjunto antigo.
- Redefinir a senha da conta não remove a exigência do segundo fator.
- O suporte nunca deve pedir senha, código do app de autenticação ou código de recuperação.
- Perder o app de autenticação e todos os códigos pode exigir uma análise privada para recuperar a conta. Informações públicas não garantem a recuperação.

## Solução de problemas

**O código é recusado.** Confira se houve erro ao copiá-lo e tente outro código não usado do mesmo conjunto. Códigos já usados ou invalidados ao gerar novos não funcionam.

**A página espera seis dígitos.** Selecione **Usar um código de recuperação** antes de digitar o código alfanumérico de recuperação.

**A conta usa verificação em duas etapas por e-mail.** O método não usa códigos de recuperação. Recupere o acesso ao e-mail e peça um novo código por e-mail no fluxo de login.

**Não tenho mais os dados de recuperação.** Em uma sessão confiável ainda conectada, abra Senha e 2FA e gere novos códigos. Sem uma sessão confiável, use o [formulário público de contato](https://dosya.dev/contact/) e não compartilhe segredos.

## Guias relacionados

- [Ativar a verificação em duas etapas](/account/two-factor)
- [Entrar e redefinir uma senha esquecida](/account/reset-password)
- [Responder a atividades suspeitas na conta](/account/suspicious-activity)
