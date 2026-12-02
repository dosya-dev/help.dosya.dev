---
{
  "articleId": "hc-vpn-plans",
  "locale": "pt-br",
  "revision": 1,
  "title": "Quem pode usar o dosya VPN e como obtê-lo",
  "summary": "Veja quais planos do dosya incluem a VPN, em que a assinatura da VPN feita no app é diferente e o que acontece com o acesso à VPN quando um plano termina ou um pagamento falha.",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/store-products.ts, apps/api/migrations/0519_vpn_store_subscription.sql, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt e apps/vpn-android/app/src/main/res/values/strings.xml. Nenhuma compra foi feita para este guia.",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "plano com VPN",
    "assinatura da VPN",
    "VPN no plano pago",
    "VPN no plano Free",
    "compra no app"
  ],
  "sourceRevision": 1,
  "sourceHash": "4d35a66b9e27fa8667227ec020bf75cc8b7a754210538fceeb87aada039b6cc8"
}
---
Você pode usar o dosya VPN de duas formas: com qualquer plano pago do dosya ou com uma assinatura da VPN comprada dentro do app. O plano Free não inclui a VPN.

## Etapas: usar um plano pago do dosya

Todo plano pago do dosya inclui a VPN sem custo extra. Não há nada para ativar. Entre em um app da VPN com a mesma conta, e a linha **Plan** em **Settings** mostra **VPN included**.

Se você está no plano Free, mude para um plano pago no app web, em **Cobrança**. O [guia para mudar de plano](/account/upgrade-storage) mostra a finalização da compra passo a passo. Depois da mudança, volte ao app da VPN e selecione **I've upgraded, check again**. No iPhone, no iPad e no Mac, o botão se chama **Check again**.

## Etapas: assinar no app

Se você só quer a VPN, pode assinar dentro do app no iPhone, no iPad, na versão da Mac App Store e no Android. A tela tem o título **Get dosya VPN** e oferece quatro durações: **1 month**, **3 months**, **6 months** e **12 months**. Todas as durações incluem a mesma VPN. As durações maiores custam menos por mês, e o app mostra o preço na sua moeda antes de você confirmar.

O que você precisa saber sobre essa assinatura:

- A cobrança é feita pela Apple ou pelo Google, e a assinatura é renovada automaticamente pela mesma duração até você cancelar.
- Ela pertence à conta do dosya que você estava usando quando comprou, então a VPN também funciona nos seus outros dispositivos com essa conta, incluindo Windows e Linux.
- Ela adiciona apenas a VPN. Seu armazenamento de arquivos continua como estava.

O app para Windows, o app para Linux e o app para Mac baixado de dosya.dev não têm tela de compra. Neles, use um plano pago do dosya ou assine uma vez em um celular.

## Resultado esperado

Seja qual for o caminho, **Settings** no app mostra **VPN included** na linha **Plan**, e **Connect** funciona na tela inicial.

## Não pague duas vezes

Um plano pago do dosya já cobre a VPN. Se você mudar para um plano pago enquanto uma assinatura da VPN da App Store ou do Google Play ainda estiver ativa, a assinatura da loja continua sendo renovada até você mesmo cancelá-la. [Gerenciar ou cancelar uma assinatura da VPN](/vpn/manage-subscription) mostra onde.

## Quando o acesso termina

- **Plano cancelado ou reduzido para o Free:** a VPN para quando o período pago termina. Um dispositivo que estiver conectado nesse momento é desconectado em cerca de dois minutos.
- **Falha no pagamento de um plano do dosya:** a VPN é pausada na hora e o app diz **Your last payment didn't go through**. Atualize seus dados de pagamento em **Cobrança** no app web e selecione **I've upgraded, check again**. No iPhone, no iPad e no Mac, o botão se chama **Check again**.
- **Assinatura de loja cancelada:** a VPN continua funcionando até a data mostrada ao lado de **Ends** em **Settings**.

Seus dispositivos e as chaves deles continuam na conta enquanto o acesso está pausado, então nada precisa ser configurado de novo quando você voltar.

## Guias relacionados

- [Gerenciar ou cancelar uma assinatura da VPN](/vpn/manage-subscription)
- [Mudar para um plano maior ou adicionar armazenamento](/account/upgrade-storage)
- [Resolver uma falha no pagamento ou uma cobrança inesperada](/troubleshooting/billing)
