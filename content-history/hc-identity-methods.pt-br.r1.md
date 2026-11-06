---
{
  "articleId": "hc-identity-methods",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar a identidade da conta e as formas de login",
  "summary": "Confirme o e-mail da conta, veja se há uma senha e adicione login por e-mail e senha a uma conta criada por OAuth com segurança, sem perder o acesso.",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me.ts, apps/api/src/pages/api/me/password.ts e apps/web/src/pages/login.tsx. Esta conferência apenas do código não fez login real nem requisição a provedores.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "formas de entrar no dosya",
    "definir senha da conta",
    "login com Google GitHub e Apple",
    "identidade da conta"
  ],
  "sourceRevision": 6,
  "sourceHash": "66735c4313bad699f6e05a4832995311f683919741e479d488dd760f46bf0c5f"
}
---
O dosya oferece e-mail e senha, além de **Continuar com Google**, **Continuar com GitHub** e **Continuar com Apple** na página de login. O perfil não lista provedores conectados nem oferece botão para desconectá-los. Ele mostra o e-mail verificado da conta e se ela tem uma senha utilizável.

Uma conta criada pelo Google, GitHub ou Apple pode mostrar **Senha — Vazio**. Nesse estado, **Definir senha** adiciona login por e-mail e senha à mesma conta, sem remover o login pelo provedor. A senha deve ter **8 a 256 caracteres**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="Revisão da identidade da conta, ligando o e-mail verificado ao status Password e a um teste seguro de login em janela privada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirme o e-mail em <strong>Identity</strong>, confira <strong>Password & 2FA</strong> e teste qualquer senha recém-adicionada em uma janela privada. <a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Identidade** e leia **Endereço de e-mail**. O selo **Verificado** indica que o endereço salvo já foi verificado. **Não verificado** indica que ainda não foi.
2. Abra **Perfil → Senha e 2FA**.
3. Se a linha **Senha** oferecer **Alterar senha**, a conta já permite login por e-mail e senha.
4. Se mostrar **Vazio**, selecione **Definir senha**. Preencha **Nova senha** e **Confirmar nova senha** com no mínimo 8 e no máximo 256 caracteres.
5. Selecione **Definir senha** na janela. A mensagem de sucesso diz **Senha definida — Agora você também pode entrar com e-mail e senha.**
6. Mantenha a sessão atual aberta. Use uma janela privada do navegador para entrar com o e-mail de **Identidade** e a nova senha.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Referência de Profile Identity com o e-mail que deve corresponder à conta usada em um teste de login." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ao testar a senha, use exatamente o <strong>Email address</strong> mostrado aqui. Alterar o nome de exibição não muda essa identidade. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras e efeitos

Contas criadas por OAuth não precisam de senha atual para definir a primeira. Contas que já têm senha devem usar **Alterar senha** e informar **Senha atual**. Uma atualização bem-sucedida mantém a credencial que fez a requisição e revoga as outras sessões de navegador e celular. Prepare-se para entrar de novo nesses dispositivos.

O perfil web não permite ativar a verificação em duas etapas sem senha, pois, para desativar essa verificação depois, é preciso confirmar a senha. Defina a senha primeiro. Depois, configure a verificação em duas etapas por e-mail ou app de autenticação.

O selo de último uso na página de login fica salvo naquele navegador e serve apenas como lembrete. Ele não é uma lista oficial dos provedores de identidade vinculados à conta.

## Solução de problemas

**As senhas não coincidem** indica que os dois novos valores diferem. **Senha muito curta** aparece abaixo de 8 caracteres. Se o teste na janela privada falhar, mantenha a sessão original aberta, confira o e-mail de novo e use [Redefinir uma senha](/account/reset-password) em vez de insistir em tentativas.

## Resultado esperado

Você sabe o e-mail verificado e o status da senha. A nova senha definida permite entrar na mesma conta, sem remover o acesso por Google, GitHub ou Apple.

## Guias relacionados

- [Atualizar as configurações do perfil](/account/profile-settings)
- [Redefinir uma senha](/account/reset-password)
- [Usar a verificação em duas etapas](/account/two-factor)
