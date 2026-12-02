---
{
  "articleId": "hc-vpn-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conectar e desconectar o dosya VPN",
  "summary": "Ligue e desligue o dosya VPN, entenda os estados Connected, Starting e Reconnecting e confira se seu tráfego está passando pela VPN.",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-apple/App/Shared/HomeView.swift, apps/vpn-apple/App/Shared/Components.swift, apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw e apps/vpn-linux/src/display.rs. Nenhum teste em dispositivo foi feito para este guia.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "conectar VPN",
    "desconectar VPN",
    "tela You're protected",
    "VPN reconectando",
    "verificar se a VPN está funcionando"
  ],
  "sourceRevision": 1,
  "sourceHash": "0233890b0f5f6d706e713be16e3b8af1fd543c8d8b82002cc5925b2c36f6e287"
}
---
A tela inicial segue a mesma ideia em todas as plataformas: um botão grande e uma linha de status acima dele. Este guia explica o que cada estado significa.

## Etapas: conectar

1. Abra o dosya VPN.
2. Veja o cartão **Location**. Ele mostra o país e a cidade a que você vai se conectar. Toque ou clique nele para escolher outro local.
3. Pressione **Connect**.

Se o local já estiver em execução, você conecta em poucos segundos. Se estiver inativo, o app primeiro inicia um servidor e mostra o andamento.

## O que cada estado significa

| Linha de status | Título | O que está acontecendo |
| --- | --- | --- |
| **Not connected** | **Your connection is open** | O tráfego sai pelo seu próprio provedor de internet, como de costume. |
| **Starting** | **Starting your server** | Um servidor está sendo iniciado no seu local. O botão mostra um cronômetro. Pressione-o de novo para cancelar. |
| **Connected** | **You're protected** | Tudo no dispositivo passa pelo túnel. O cronômetro conta há quanto tempo você está conectado. |
| **Reconnecting** | **Moving you to a new server** | O servidor do seu local foi reiniciado. O app leva você para o novo, em geral em menos de um minuto, sem que você precise fazer nada. |

## Etapas: desconectar

Pressione o botão grande de novo. Enquanto você está conectado, ele mostra **Disconnect**. No Windows e no Linux, você também pode clicar com o botão direito no ícone da bandeja e escolher **Disconnect**.

Você pode fechar o app enquanto está conectado. O túnel continua ativo até você desconectar, sair da conta ou desligar a VPN nas configurações do sistema.

## Resultado esperado

Depois de conectar, a linha de status mostra **Connected** com um cronômetro e o título diz **You're protected**. Depois de desconectar, ela volta a **Not connected**.

## O que o cartão de conexão mostra

- **Websites see:** o endereço público do servidor do dosya. É o que os sites registram no lugar do seu próprio endereço.
- **Traffic leaves from:** a cidade e o país desse servidor.
- **This month:** os dados que você usou da sua cota mensal. Consulte [Sua cota mensal de dados da VPN](/vpn/monthly-data-allowance).

## Confira se funciona

1. Antes de conectar, pesquise na web por “qual é o meu IP” e anote o endereço.
2. Conecte, recarregue a página e compare.

O novo endereço deve ser igual ao de **Websites see** no app. Alguns sites mostram um endereço IPv6, que é diferente do endereço IPv4 do app, mas também pertence ao servidor do dosya.

## Quando a VPN se desliga sozinha

- Seu dispositivo foi removido da conta a partir de outro dispositivo ou do app web.
- Seu plano ou sua assinatura da VPN terminou.
- Outro app de VPN foi ativado, ou a VPN foi desligada nas configurações do sistema. O app respeita isso e não reconecta sozinho.
- O app não conseguiu se conectar a um servidor em funcionamento depois de cerca de uma dúzia de tentativas ao longo de vários minutos.

Em todos esses casos, a tela inicial volta a **Not connected**, em geral com uma mensagem curta explicando o motivo.

## Guias relacionados

- [Escolher ou mudar o local da VPN](/vpn/choose-location)
- [Por que um local leva um ou dois minutos para iniciar](/vpn/first-connection-wait)
- [Corrigir uma conexão do dosya VPN que não inicia](/vpn/cannot-connect)
