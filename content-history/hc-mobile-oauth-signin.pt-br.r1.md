---
{
  "articleId": "hc-mobile-oauth-signin",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entre no celular com Google, Apple ou GitHub",
  "summary": "Entre no celular com Google, GitHub ou Apple, conclua as verificações do provedor e de duas etapas e retome com segurança após retornos de autenticação cancelados ou rejeitados.",
  "category": "account",
  "articleSlug": "mobile-oauth-signin",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-14 com apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/ui/OAuthButton.tsx, apps/mobile/src/auth/oauth.ts, apps/mobile/src/auth/authStore.ts e rotas/testes de autenticação no celular. Nenhum provedor de identidade nem sessão em produção foi contatado.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "login OAuth no celular",
    "segurança da conta no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "eeacbb1a990c2a8f8eec104755559e28e0b136447d3fce396669f18371fc5d94"
}
---
O dosya para celular oferece **Continuar com Google**, **Continuar com GitHub** e **Entrar com Apple** no login e na criação da conta. O iOS usa a janela nativa da Apple. O Android usa um fluxo protegido no navegador.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" alt="Mapa de login OAuth no celular: escolha do provedor, validação do retorno de autenticação com PKCE, verificação em duas etapas opcional e conferência da conta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inicie cada tentativa com um provedor dentro do dosya para permitir a verificação do nonce e do retorno de autenticação de uso único. <a class="workflow-map-full" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Em **Você está de volta**, confira a marca opcional **Anterior** e escolha o provedor vinculado à conta dosya desejada.
2. Para Google, GitHub ou Apple no Android, conclua a página do provedor na sessão de autenticação do sistema. Para Apple no iOS, aprove a janela nativa da Apple.
3. Volte pelo link `dosya://auth/callback`. O app compara o nonce do retorno de autenticação com o do fluxo pendente e troca o código de uso único usando PKCE.
4. Se o dosya pedir verificação em duas etapas, digite o código do app de autenticação ou do e-mail, ou escolha a opção de código de recuperação. OAuth não dispensa a exigência de verificação em duas etapas da conta.
5. Quando a tela Arquivos abrir, confira o e-mail no cartão da conta em **Ajustes** e consulte **Meus espaços**.

Ao fechar o navegador ou cancelar a janela nativa da Apple, você volta ao app sem erro e sem criar uma sessão. A Apple pode fornecer o nome só na primeira autorização. As credenciais do provedor e o verificador PKCE não aparecem na interface do app.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Tela de identidade do perfil do dosya para conferir a conta retornada por um provedor OAuth no celular." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compare o e-mail autenticado com a identidade do provedor antes de acessar espaços de trabalho. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Um login bem-sucedido guarda um par de tokens de acesso e renovação do celular no armazenamento seguro. As sessões de renovação podem durar até o prazo previsto na política do servidor. Ao sair explicitamente, o app tenta revogar o acesso deste aparelho. Se outra conta substituir a identidade salva, o dosya limpa imediatamente as respostas em cache e remove os dados locais vinculados à conta.

## Resultado esperado

Você volta do provedor ao dosya, a verificação em duas etapas exigida é concluída e o cartão em Ajustes mostra a conta desejada. A autenticação por si só não altera arquivos do espaço de trabalho.

## Solução de problemas

**O navegador não abre.** O app mostra **Não foi possível abrir a página de login.** Confira o navegador padrão, a conexão e as restrições de conteúdo. Tente de novo.

**O retorno de autenticação foi interrompido.** Tente de novo após **O login foi interrompido. Tente novamente.** O código do provedor é de uso único. Após uma troca aceita, o envio duplicado pelo navegador Android e pelo link direto é ignorado.

**O app rejeita o link.** **Este link de login não veio deste app. Tente entrar novamente.** indica que o nonce salvo está ausente ou é diferente. Inicie um novo fluxo com o provedor no dosya, em vez de reabrir uma URL antiga de retorno de autenticação.

**Não é possível concluir com Apple.** A ausência de token gera **Falha ao entrar com Apple. Tente novamente.** Quando o login nativo não está disponível, aparece **Não é possível entrar com Apple neste dispositivo.**

## Guias relacionados

- [Siga o procedimento completo de login no celular](/account/mobile-sign-in)
- [Confira as sessões ativas](/account/sessions)
