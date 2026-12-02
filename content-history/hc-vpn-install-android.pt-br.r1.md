---
{
  "articleId": "hc-vpn-install-android",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar o dosya VPN no Android",
  "summary": "Instale o dosya VPN pelo Google Play no Android 8.0 ou posterior, entre na conta, aceite a solicitação de conexão e conecte ao seu primeiro local.",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-android/app/build.gradle.kts, apps/vpn-android/app/src/main/AndroidManifest.xml, apps/vpn-android/app/src/main/res/values/strings.xml e nos arquivos Auth.kt, Home.kt, MainActivity.kt e MonitorService.kt em apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn. Nenhum teste em dispositivo físico foi feito para este guia.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "VPN no Android",
    "VPN Google Play",
    "solicitação de conexão",
    "notificação da VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "a52584b2991b3213c4397cadc1b3af1544d37f073ee49ec169903ba6d275c43a"
}
---
O app para Android funciona em celulares e tablets com Android 8.0 ou posterior. Instale-o pelo Google Play, entre na conta e aceite um aviso do sistema.

## Antes de começar

- Tenha sua conta do dosya à mão ou crie uma no app com Google ou GitHub.
- A VPN precisa de um plano pago do dosya ou de uma assinatura da VPN, que você pode comprar no app.
- Só um app de VPN pode ficar ativo por vez no Android. Antes, desligue qualquer outra VPN.

## Etapas: instalar e entrar

1. Abra o Google Play, pesquise **dosya VPN** e toque em **Install**. Você também pode seguir o link do Google Play na [página do dosya VPN](https://dosya.dev/vpn/).
2. Abra o app e passe pela introdução ou toque em **Skip**.
3. Toque em **I already have an account**. Escolha **Continue with Google** ou **Continue with GitHub**, que abrem seu navegador, ou toque em **Sign in with email** e informe seu e-mail e sua senha.
4. Informe o código de 6 dígitos do app de autenticação, se o app pedir.

Uma conta sem a VPN cai em **Get dosya VPN**. Escolha uma duração e toque em **Subscribe** para pagar com o Google Play, ou mude para um plano pago do dosya em um navegador e toque em **I've upgraded, check again**.

## Etapas: aprovar a solicitação de conexão

1. O app explica a permissão em uma tela com o título **One permission, then you're set**. Toque em **Continue**.
2. O Android mostra uma **Connection request** (solicitação de conexão) dizendo que o dosya VPN quer configurar uma conexão VPN. Toque em **OK**. O Android mostra esse mesmo aviso para todo app de VPN.
3. No Android 13 ou posterior, o app também pode pedir para enviar notificações. Permita se quiser ver o status da conexão na aba de notificações. A VPN conecta qualquer que seja sua escolha.
4. Toque em **Connect**.

## Resultado esperado

A tela inicial mostra **You're protected**. Um ícone de chave aparece na barra de status, e uma notificação com o título **dosya VPN** diz **Connected through** seguido do código do local, por exemplo DE. Toque na notificação para voltar ao app.

## Enquanto você está conectado

A notificação permanece enquanto a VPN está ligada. Ela permite que o Android mantenha a conexão ativa quando o app está fechado. Se o servidor em que você está reiniciar, o app leva você para o novo e a notificação muda para **Reconnecting**.

A VPN não inicia sozinha depois que o celular reinicia. Para que o Android a inicie para você, ative **Always-on VPN** conforme descrito em [Bloquear o tráfego se a VPN cair](/vpn/block-traffic-if-vpn-drops).

## Se você tocou em Cancel

Toque em **Connect** de novo e escolha **OK** na solicitação. Se outro app de VPN tiver assumido a conexão nesse meio-tempo, o Android volta a perguntar na próxima vez que você conectar com o dosya VPN.

## Guias relacionados

- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Bloquear o tráfego se a VPN cair](/vpn/block-traffic-if-vpn-drops)
- [Quem pode usar o dosya VPN e como obtê-lo](/vpn/plans-and-subscriptions)
