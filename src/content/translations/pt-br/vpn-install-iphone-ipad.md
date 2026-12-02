---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar o dosya VPN no iPhone ou iPad",
  "summary": "Instale o dosya VPN em um iPhone ou iPad, entre com sua conta do dosya, permita a configuração de VPN e faça sua primeira conexão.",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-apple/project.yml, apps/vpn-apple/App/Shared/OnboardingView.swift, apps/vpn-apple/App/Shared/SignInView.swift, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/HomeView.swift e apps/vpn-apple/App/Shared/NoPlanView.swift. Nenhum teste em dispositivo físico foi feito para este guia.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "VPN no iPhone",
    "VPN no iPad",
    "VPN iOS",
    "adicionar configurações de VPN",
    "instalar VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "f154d3532fcb280b6f2a2eede379faf5e4424d95922a4a28a3d19c6a656ca66a"
}
---
O app para iPhone e iPad precisa do iOS ou iPadOS 16 ou posterior. A configuração leva cerca de dois minutos, mais uma espera curta na primeira vez que você conecta a um local inativo.

## Antes de começar

- Você precisa de uma conta do dosya. Dá para criar uma no app.
- A VPN funciona com um plano pago do dosya ou com uma assinatura da VPN. Você pode assinar no app durante a configuração.
- Se sua conta usa a verificação em duas etapas, deixe seu app de autenticação por perto.

## Etapas: instalar e entrar

1. Abra a App Store, pesquise **dosya VPN** e instale o app. A [página do dosya VPN](https://dosya.dev/vpn/) tem o link para a página do app na loja.
2. Abra o app. Deslize pelas três páginas de introdução ou toque em **Skip**.
3. Toque em **I already have an account** e escolha **Continue with Google**, **Continue with Apple**, **Continue with GitHub** ou **Sign in with email**. Use o método que você normalmente usa no dosya.
4. Se o app pedir, digite o código de 6 dígitos do seu app de autenticação e toque em **Continue**.

Se o app mostrar **Get dosya VPN** depois do login, sua conta ainda não inclui a VPN. Escolha uma duração e toque em **Subscribe**, ou mude para um plano pago do dosya na web e toque em **Check again**.

## Etapas: permitir a VPN e conectar

1. Na tela com o título **One permission, then you're set**, toque em **Continue**.
2. O iOS pergunta se “dosya VPN” pode adicionar configurações de VPN. Toque em **Allow** e confirme com Face ID, Touch ID ou seu código. Todo app de VPN precisa disso, e o texto do aviso é o mesmo para todos.
3. Na tela inicial, confira o cartão **Location**. Toque nele para escolher outra cidade.
4. Toque em **Connect**.

Enquanto o servidor inicia, o app lista três etapas e um cronômetro: o país escolhido, **Starting your server** e **Securing the connection**. Um local marcado como **Ready** conecta em segundos. Um marcado como **about 1–2 min** leva mais ou menos esse tempo.

## Resultado esperado

A tela mostra **You're protected**, com **Connected** e um cronômetro em andamento acima. O cartão abaixo mostra o endereço que os sites veem agora e a cidade de onde seu tráfego sai. Um indicador **VPN** também aparece na barra de status do iOS ou na Central de Controle.

## Se você tocou em Don't Allow

O app não consegue conectar sem a configuração de VPN e mostra **We couldn't turn on the VPN on this device. Please try again.** Toque em **Connect** de novo e escolha **Allow** quando o iOS perguntar.

Para remover a configuração depois, abra o app **Settings** do iOS, acesse **General → VPN & Device Management → VPN** e apague **dosya VPN**. Sair da conta no app não a apaga.

## Guias relacionados

- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Quem pode usar o dosya VPN e como obtê-lo](/vpn/plans-and-subscriptions)
- [Recuperar o acesso sem o segundo fator](/account/two-factor-recovery)
