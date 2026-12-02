---
{
  "articleId": "hc-vpn-overview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Como o dosya VPN funciona",
  "summary": "Saiba o que o dosya VPN faz, em quais dispositivos ele funciona, como os locais são iniciados sob demanda e o que a VPN pode e não pode proteger.",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/locations.ts, apps/api/migrations/0518_vpn.sql, apps/api/src/pages/api/vpn/index.ts, apps/vpn-android/app/src/main/res/values/strings.xml e apps/vpn-apple/App/Shared/OnboardingView.swift. Nenhum teste em dispositivo foi feito para este guia.",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "dosya VPN",
    "WireGuard",
    "localizações da VPN",
    "o que uma VPN faz"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec8fb970bdf01758bb519d2cfed6ad508ffdeac670b0f88cd7bf92886e518506"
}
---
O dosya VPN envia tudo o que seu dispositivo faz online por um túnel criptografado até um servidor do dosya na cidade que você escolher. Assim, os sites veem o endereço desse servidor em vez do seu endereço de casa ou da rede móvel, e seu provedor de internet vê apenas tráfego criptografado indo para o dosya.

## O que está incluído

- **Apps para seis plataformas.** iPhone, iPad, Mac, Android, Windows e Linux. Você também pode usar o app oficial do WireGuard ou um roteador com perfis do app web.
- **20 locais em 19 países.** Europa, Américas, Ásia-Pacífico, Oriente Médio e África. Os Estados Unidos têm dois: New Jersey e Los Angeles.
- **Até 5 dispositivos** em uma conta.
- **500 GB de tráfego por mês** dentro do uso justo.
- **WireGuard**, um protocolo de VPN moderno e aberto. O dispositivo inteiro passa pelo túnel, em IPv4 e IPv6.

A VPN faz parte de todos os planos pagos do dosya, e você também pode comprá-la separadamente dentro dos apps para celular e para Mac. Consulte [Quem pode usar o dosya VPN](/vpn/plans-and-subscriptions).

## Os servidores são iniciados quando você precisa

A maioria dos serviços de VPN mantém todos os servidores funcionando o dia inteiro. Nós iniciamos um servidor em um local quando a primeira pessoa pede e o desligamos de novo depois que ele fica um tempo sem uso. É por isso que cada local no app mostra um destes dois rótulos:

- **Ready** significa que já há um servidor em execução ali. Conectar leva alguns segundos.
- **about 1–2 min** significa que o local está inativo. O app inicia um servidor para você e conecta assim que ele fica pronto.

Todas as pessoas conectadas ao mesmo local compartilham esse servidor. [Por que um local leva um ou dois minutos para iniciar](/vpn/first-connection-wait) explica a espera com mais detalhes.

## O que é sua chave e onde ela fica

Cada dispositivo gera sua própria chave WireGuard na primeira vez que você conecta. A metade privada fica nesse dispositivo. Recebemos apenas a metade pública, e é por ela que o servidor reconhece o dispositivo. Ninguém no dosya consegue reconstruir sua chave nem conectar como se fosse você.

## O que uma VPN não faz

- Ela não torna você anônimo. Os sites ainda podem reconhecer você pelas contas em que você entra, por cookies e pela impressão digital do navegador.
- Ela não criptografa seus arquivos do dosya de outra forma. As transferências de arquivos já são criptografadas em trânsito, com ou sem a VPN.
- Ela não bloqueia anúncios, rastreadores nem malware.
- Ela não serve para enviar e-mails em massa. O envio de e-mails pela porta 25 é bloqueado nos nossos servidores.

## Etapas: começar

1. Confira se sua conta inclui a VPN. [Quem pode usar o dosya VPN](/vpn/plans-and-subscriptions) lista as opções.
2. Abra o guia de instalação do seu dispositivo: [iPhone e iPad](/vpn/install-iphone-ipad), [Mac](/vpn/install-mac), [Android](/vpn/install-android), [Windows](/vpn/install-windows) ou [Linux](/vpn/install-linux).
3. Entre na conta, escolha um local e pressione **Connect**.

## Resultado esperado

Quando o app mostra **You're protected** (você está protegido), todos os apps do dispositivo acessam a internet pelo local que você escolheu. Para ver o que registramos enquanto você está conectado, leia [O que o dosya VPN registra sobre você](/vpn/what-we-record).

## Guias relacionados

- [Quem pode usar o dosya VPN e como obtê-lo](/vpn/plans-and-subscriptions)
- [Por que um local leva um ou dois minutos para iniciar](/vpn/first-connection-wait)
- [O que o dosya VPN registra sobre você](/vpn/what-we-record)
