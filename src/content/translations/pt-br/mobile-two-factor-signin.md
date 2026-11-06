---
{
  "articleId": "hc-mobile-two-factor-signin",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conclua o login com 2FA no celular",
  "summary": "Entre no dosya pelo celular com código por e-mail, de app de autenticação ou de recuperação ainda não usado. Saiba lidar com a validade e o limite de tentativas com segurança.",
  "category": "account",
  "articleSlug": "mobile-two-factor-signin",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14 com apps/mobile/app/(auth)/2fa.tsx, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/authStore.ts, apps/api/src/pages/api/auth/mobile/login.ts, apps/api/src/pages/api/auth/mobile/2fa.ts, apps/api/src/lib/totp.ts, apps/api/src/lib/totp-consume.ts e apps/api/src/lib/recovery.ts. Não foram testados e-mail real, aparelho de autenticação, celular físico nem sessão em produção.",
  "related": [
    "hc-mobile-signin",
    "hc-two-factor",
    "hc-sessions"
  ],
  "keywords": [
    "2FA do dosya no celular",
    "login com código de verificação por e-mail",
    "app de autenticação e armazenamento na nuvem",
    "entrar com código de recuperação",
    "limite de tentativas da verificação em duas etapas"
  ],
  "sourceRevision": 6,
  "sourceHash": "47a14fa7aedbd00446453010a992f9f86ada1f41e5e74079c54a4dd1da15340a"
}
---
O dosya pede um segundo fator após o login por senha ou provedor de identidade quando a conta tem verificação em duas etapas por e-mail ou app de autenticação. O primeiro fator aceito cria um desafio de **cinco minutos**. Ainda não cria uma sessão conectada no celular.

A tela do celular aceita o método definido na conta e oferece **Usar código reserva**. As funções nos espaços de trabalho e os planos de assinatura não mudam essa verificação de segurança da conta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" alt="Mapa do login com 2FA no celular: desafio de cinco minutos, escolha da verificação e nova sessão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conclua o método exigido pela conta antes de o desafio expirar ou use um código de recuperação salvo. <a class="workflow-map-full" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Comece em **Você está de volta** e conclua a etapa de senha, Google, GitHub ou Apple da conta desejada.
- Na verificação em duas etapas por e-mail, abra a caixa de entrada da conta do dosya e use a mensagem mais recente cujo assunto começa com o código de seis dígitos.
- Na verificação por app de autenticação, use os seis dígitos atuais de `dosya.dev`.
- Se nenhum método estiver disponível, localize um código de recuperação não usado, salvo ao ativar ou gerar novamente os códigos da verificação por app de autenticação.

## Passos

1. Aguarde a tela **Verificação em duas etapas**.
2. Leia o subtítulo. Na verificação por e-mail, aparece **Digite o código que enviamos para você**. Com app de autenticação, aparece **Digite o código do app de autenticação**.
3. Digite os seis dígitos em **Código** e toque em **Verificar**. Os códigos do app mudam a cada 30 segundos. O dosya aceita o intervalo atual, o anterior e o seguinte para tolerar diferenças no relógio.
4. Para recuperar o acesso, toque em **Usar código reserva**. O campo muda para **Código de recuperação** e a ação secundária vira **Usar código do app**.
5. Digite um código de recuperação salvo. Os códigos gerados têm oito caracteres no formato `XXXX-XXXX`. Espaços e hífen são ignorados na verificação.
6. Toque em **Verificar** uma vez. Um fator válido é consumido e o app abre as abas da conta conectada.
7. Acesse **Ajustes**, toque no cartão da conta, abra **Sessões** e encontre a nova linha com **Este aparelho**. Ela comprova a conclusão do segundo fator e a criação de uma sessão no celular.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Tela de perfil do dosya para confirmar a conta acessada após o desafio de verificação em duas etapas no celular." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Após a verificação, confirme o e-mail da conta antes de usar a sessão recém-criada. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A tela de verificação só fecha quando o servidor aceita o fator. O dosya salva um token de acesso do celular válido por uma hora e uma credencial de renovação que também pode ser renovada, com validade máxima de 60 dias. Mostra a conta desejada e lista o celular em **Sessões**.

## Limites e efeitos irreversíveis

- Durante um desafio válido, cada valor não vazio enviado consome uma das cinco tentativas. O erro informa quantas restam.
- Após o limite, o dosya retorna **Too many attempts. Please log in again.** É preciso refazer o login por senha ou provedor.
- O desafio expira cinco minutos após o primeiro fator. Não há botão de reenvio na tela de 2FA do celular. Reinicie o login para criar outro desafio e código por e-mail.
- Um código de app de autenticação aceito em uma ação protegida não pode ser reutilizado no mesmo intervalo.
- Códigos de recuperação só podem ser usados uma vez. Duas requisições simultâneas com o mesmo código salvo não podem ser ambas aceitas.
- Ativar TOTP cria dez códigos de recuperação. A contagem atual aparece em **Ajustes → Segurança**. Gerar novos códigos invalida o conjunto anterior.

## Solução de problemas

**A mensagem é “Invalid code. 4 attempts remaining.”** Confira o método exigido, use o e-mail mais recente ou aguarde o próximo intervalo do app de autenticação. Não continue tentando adivinhar: cada rejeição gasta uma tentativa.

**O dosya diz “This challenge has expired. Please log in again.”** Volte a **Você está de volta**, repita o primeiro fator e conclua o novo desafio em cinco minutos.

**Você vê “This challenge has already been used. Please log in again.”** Uma requisição anterior aceita consumiu o token. Inicie outro login em vez de reenviar os dados da tela.

**Um código do app de autenticação é recusado logo após outro login.** O servidor permite usar um intervalo TOTP aceito só uma vez. Aguarde o app mostrar os próximos seis dígitos.

**O e-mail não chega.** Confira o spam e o endereço da conta. Se a primeira etapa mostrar **Could not send verification email. Try again.**, refaça o login completo mais tarde. Nenhum desafio utilizável é salvo quando o envio falha.

## Guias relacionados

- [Entre no dosya pelo celular](/account/mobile-sign-in)
- [Configure a verificação em duas etapas](/account/two-factor)
- [Confira e revogue sessões](/account/sessions)
