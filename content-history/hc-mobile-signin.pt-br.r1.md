---
{
  "articleId": "hc-mobile-signin",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entre no dosya pelo celular",
  "summary": "Entre no iPhone ou Android com senha, Google, GitHub ou Apple. Conclua a verificação exigida e confira primeiro o espaço de trabalho correto.",
  "category": "account",
  "articleSlug": "mobile-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14 com apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/tokenStore.ts, apps/mobile/src/api/client.ts, apps/api/src/pages/api/auth/mobile/login.ts e apps/api/src/lib/auth-login.ts. Nenhum iPhone físico, aparelho Android, versão de loja ou conta em produção foi usado nesta revisão.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-two-factor-signin",
    "hc-sessions"
  ],
  "keywords": [
    "entrar no dosya pelo celular",
    "login no armazenamento na nuvem no iPhone",
    "login para compartilhar arquivos no Android",
    "verificação em duas etapas no celular",
    "espaço de trabalho do dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "cc6698e1b7e40b4dc1936621e4263fd0fb1ad6a0358bdb76b6e3ec4ddfbee87d"
}
---
O app do dosya para celular oferece login com e-mail e senha, Google, GitHub ou Apple. No iPhone, **Entrar com Apple** abre a janela nativa da Apple. No Android, usa o navegador. Google e GitHub usam o navegador nas duas plataformas. Essas opções funcionam no iOS 15.1 ou posterior e no Android 7.0 ou posterior.

A função no espaço de trabalho não define se você pode se autenticar. Sua participação define quais espaços e arquivos aparecem depois que a sessão da conta é aberta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" alt="Mapa de login no celular com credenciais, possível verificação em duas etapas e conferência do espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use o fator de autenticação solicitado. Conclua a verificação de segurança, se aparecer, e confira o espaço de trabalho antes de alterar arquivos. <a class="workflow-map-full" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Instale o dosya pelo canal da plataforma descrito no guia de instalação.
- Tenha o e-mail e a senha da conta ou acesso à identidade Google, GitHub ou Apple vinculada a ela.
- Se a verificação em duas etapas estiver ativada, tenha acesso ao app de autenticação, à caixa de e-mail ou a um código de recuperação não usado.
- Conecte o celular à internet. Abrir sem conexão pode restaurar uma sessão salva, mas um novo login exige conexão com a API.

## Passos

1. Abra o dosya. Uma instalação já usada mostra **Você está de volta** com **E-mail**, **Senha**, **Esqueceu a senha?** e **Entrar**.
2. Para fazer login com senha, digite o e-mail completo e a senha e toque em **Entrar**. O app remove espaços das extremidades do e-mail e normaliza maiúsculas e minúsculas antes de enviá-lo.
3. Ou escolha **Continuar com Google**, **Continuar com GitHub** ou **Entrar com Apple**. Conclua a autenticação na tela do provedor e volte ao dosya. O provedor usado mais recentemente recebe o selo **Anterior** neste celular.
4. Se a conta exigir outro fator, o dosya abre **Verificação em duas etapas**. Digite o código recebido por e-mail ou do app de autenticação, ou toque em **Usar código reserva**. Depois, pressione **Verificar**.
5. Quando a sessão abrir, escolha **Ajustes** e confira nome e e-mail no cartão da conta.
6. Abra **Arquivos** e leia o nome do espaço de trabalho no cabeçalho. Troque o espaço ali se os arquivos desejados estiverem em outro.
7. Abra uma pasta conhecida, sem dados sensíveis. O conteúdo deve corresponder à conta e ao espaço selecionados antes de ativar o backup ou enviar algo.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de disponibilidade do dosya para instalações compatíveis no iPhone e Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>A mesma conta dosya pode ser usada nos apps compatíveis para iPhone e Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O dosya abre as abas da conta conectada. **Ajustes** mostra a identidade desejada, e **Arquivos** mostra um espaço de trabalho dessa conta. Uma nova sessão no celular também aparece em **Perfil → Sessões**. O token de acesso dura uma hora e é renovado por uma credencial de sessão que pode valer por até 60 dias, a menos que seja revogada.

## Segurança e comportamento da sessão

- Um login bem-sucedido salva o par de tokens e o último perfil conhecido no armazenamento seguro do sistema. No iPhone, tarefas em segundo plano podem ler o token após o primeiro desbloqueio do aparelho depois de reiniciar.
- O app tenta renovar um token de acesso expirado pela sessão de renovação salva. Uma queda de rede ou erro do servidor não apaga a credencial por si só.
- Usar **Sair** explicitamente revoga a sessão no servidor quando ele está acessível, remove tokens locais, limpa dados da conta em cache e deixa o app sem conta conectada.
- O login com senha e todas as opções OAuth exigem o método de verificação em duas etapas configurado na conta. Concluir a tela do provedor não dispensa essa verificação.
- Acesso às fotos, permissão de push e escolhas de backup são configurações do aparelho. Entrar não as concede em silêncio.

## Solução de problemas

**O app diz “Email and password are required.”** Preencha os dois campos. Uma senha vazia ou um e-mail só com espaços é rejeitado antes da autenticação.

**Aparece “Invalid email or password.”** Digite as credenciais de novo ou use **Esqueceu a senha?**. Evite tentar adivinhar repetidamente. Falhas da mesma rede causam bloqueios de 15 minutos e uma hora nessa rede. Já 20 falhas consecutivas podem bloquear a conta por 24 horas.

**A resposta é “Please verify your email before signing in.”** Conclua a verificação desse e-mail e volte a **Você está de volta**.

**O dosya mostra “A solicitação de rede falhou”.** Confira a conexão e tente de novo. A mensagem indica que o app não recebeu resposta da API. Isso é diferente de credenciais rejeitadas.

**O retorno de autenticação do provedor é recusado.** Se o app mostrar **Este link de login não veio deste app. Tente entrar novamente.**, inicie o fluxo do provedor de novo pelo dosya, em vez de reabrir um link antigo.

**Aparecem os arquivos errados após o login.** Confira primeiro o cartão da conta e depois o cabeçalho do espaço de trabalho. Trocar de espaço é diferente de trocar de conta.

## Guias relacionados

- [Instale o app do dosya para celular](/account/mobile-install)
- [Conclua o login em duas etapas no celular](/account/mobile-two-factor-signin)
- [Confira e revogue sessões](/account/sessions)
