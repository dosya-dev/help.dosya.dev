---
{
  "articleId": "hc-signin-check-session-after-reset",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir suas sessões após redefinir a senha",
  "summary": "Confirme que a nova senha e o segundo fator funcionam. Depois, verifique se a redefinição removeu todas as sessões anteriores de navegador e celular.",
  "category": "account",
  "articleSlug": "signin-check-session-after-reset",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "O formulário web de redefinição de senha, a API, a revogação de credenciais de navegador e celular, o fluxo de verificação em duas etapas e a página Sessões foram revisados no código local e nos testes pertinentes em 2026-10-14. As capturas de tela usam uma conta isolada. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Foram qualificados a propagação do cache e o vínculo de credenciais preservadas, quando aplicável. As instruções de revogação web e contato sem login foram alinhadas. A janela TOTP de três intervalos foi distinguida da tolerância de diferença no relógio. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-password-reset",
    "hc-sessions",
    "hc-two-factor"
  ],
  "keywords": [
    "sessões após redefinir a senha",
    "sair dos dispositivos após mudar a senha",
    "proteger a conta do dosya",
    "revogação de sessões ao redefinir a senha",
    "recuperação da conta"
  ],
  "sourceRevision": 3,
  "sourceHash": "6f4ce5e23fc9334642eac3793f9a01d95863ada42339ecfb96c5e6473b79e305"
}
---
Redefinir a senha do dosya revoga as credenciais anteriores da conta em navegadores e celulares e inicia a invalidação do cache. Outra instância isolada do worker já em execução ou cache de borda pode reter brevemente a autorização em cache. O navegador da redefinição recebe uma nova sessão se não houver segundo fator configurado. Contas com verificação em duas etapas precisam concluir primeiro a verificação.

## Antes de começar

- Use o e-mail de redefinição mais recente e conclua a redefinição em um dispositivo confiável.
- Nunca envie a URL de redefinição, a nova senha ou o código de verificação em duas etapas a outra pessoa.
- Mantenha o acesso ao e-mail da conta e ao segundo fator configurado, seja o app de autenticação ou o e-mail.
- Se não solicitou a redefinição, pare e proteja a conta de e-mail antes de continuar.

## Passos: concluir a redefinição e conferir a sessão atual

1. Abra o link de redefinição e digite a nova senha duas vezes. Siga todas as regras exibidas pelo medidor de força da senha.
2. Selecione **Redefinir senha** uma vez. O link de redefinição é de uso único. Tentar usá-lo novamente após o sucesso informa que ele já foi usado.
3. Se o dosya abrir a página de verificação em duas etapas, digite o código esperado. A senha já mudou nesse ponto. O código controla o acesso à nova sessão de login.
4. Se o dosya informar que a senha mudou, mas não conseguiu enviar o código de verificação, volte ao login e use a nova senha para iniciar outra verificação.
5. Após recuperar o acesso, abra **Perfil → Sessões**.
6. Confirme que a sessão atual, criada após a redefinição, aparece e que os navegadores ou celulares anteriores não aparecem. A redefinição os revoga automaticamente.
7. Após a invalidação do cache se propagar, teste uma nova requisição autenticada em outro dispositivo ainda sob seu controle. A credencial antiga não deve manter o acesso autenticado. Deve ser necessário entrar novamente.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Página Set a new password do dosya com campos de senha e confirmação." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Conclua a redefinição em um dispositivo confiável. O envio da redefinição invalida as credenciais anteriores de navegador e celular. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A nova senha funciona, a verificação em duas etapas exigida é concluída e a página Sessões contém só sessões criadas após a redefinição. Após a invalidação do cache se propagar, qualquer nova requisição com uma credencial anterior de navegador ou celular exige nova autenticação.

## Limites e detalhes importantes

- Redefinir a senha revoga sessões de navegador e credenciais de renovação do celular, inclusive dos dispositivos que estavam desconectados da rede durante a redefinição.
- Uma conta com verificação em duas etapas só recebe uma sessão completa após confirmar o segundo fator.
- Mudar a senha não troca chaves de API nem credenciais de integrações de terceiros. Revise-as separadamente se puderem ter sido expostas.
- A sessão pode aparecer com um rótulo aproximado de dispositivo ou localização. Considere o horário e sua própria atividade.

## Solução de problemas

**A nova senha funciona, mas o dosya pede um código.** Isso é esperado com a verificação em duas etapas configurada. Conclua a verificação pelo método escolhido.

**Um dispositivo antigo ainda exibe conteúdo em cache.** Após a invalidação do cache se propagar, atualize a tela e tente uma nova ação autenticada. A credencial revogada deve ser recusada mesmo que a tela antiga siga visível.

**Uma nova sessão desconhecida ainda aparece.** Revogue-a imediatamente, proteja a conta de e-mail e o método de verificação em duas etapas. Depois, contate o suporte privado com datas, horas e rótulos dos dispositivos, sem enviar segredos.

## Guias relacionados

- [Redefinir sua senha](/account/reset-password)
- [Revisar sessões ativas](/account/sessions)
- [Usar a verificação em duas etapas](/account/two-factor)
