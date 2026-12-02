---
{
  "articleId": "hc-vpn-kill-switch",
  "locale": "pt-br",
  "revision": 1,
  "title": "Bloquear o tráfego se a VPN cair",
  "summary": "Impeça que seus apps usem a internet aberta enquanto o dosya VPN se reconecta, com o kill switch no iPhone, no iPad, no Mac e no Windows ou com a opção Always-on VPN (VPN sempre ativa) no Android.",
  "category": "vpn",
  "articleSlug": "block-traffic-if-vpn-drops",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/TunnelController.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/DpapiVault.cs e apps/vpn-linux/ui/pages.slint. A configuração não foi testada em um dispositivo para este guia.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-no-internet",
    "hc-vpn-install-android"
  ],
  "keywords": [
    "kill switch",
    "VPN sempre ativa (Always-on VPN)",
    "bloquear conexões sem VPN",
    "queda da VPN",
    "proteção contra vazamentos"
  ],
  "sourceRevision": 1,
  "sourceHash": "597cf83f762235c60f32dcd42498226457cb1ae3575427c9d26f38fa55c19a4c"
}
---
Se a conexão da VPN cair por um instante, por exemplo enquanto um servidor reinicia, seus apps normalmente voltam a usar sua conexão comum. A configuração **Block traffic if the VPN drops** (bloquear o tráfego se a VPN cair) impede isso: nada sai do dispositivo até a VPN voltar. Esse recurso costuma ser chamado de kill switch. Ele vem desativado por padrão.

## Etapas: iPhone, iPad e Mac

1. Abra o dosya VPN e acesse **Settings**.
2. Em **Connection**, ative **Block traffic if the VPN drops**.
3. Desconecte e conecte de novo. A configuração vale a partir da próxima conexão.

Enquanto a VPN reconecta, seus apps não conseguem acessar a internet. Eles voltam a funcionar quando a conexão retorna.

## Etapas: Windows

1. Abra o dosya VPN e acesse **Settings**.
2. Em **Connection**, ative **Block traffic if the VPN drops**.

Enquanto a VPN está ligada, nada sai do PC a não ser pelo dosya VPN, mesmo durante a reinicialização de um servidor. Desligar a VPN remove o bloqueio, então você nunca fica preso sem internet depois de desconectar.

## Etapas: Android

O próprio Android oferece essa proteção. Por isso, a linha no app abre as configurações do sistema em vez de funcionar como um interruptor.

1. No app, abra **Settings** e toque em **Block traffic if the VPN drops**. O Android abre as configurações de VPN.
2. Toque na engrenagem ao lado de **dosya VPN**.
3. Ative **Always-on VPN** (VPN sempre ativa) e depois **Block connections without VPN** (Bloquear conexões sem VPN).

Com as duas opções ativadas, o Android inicia a VPN depois de reiniciar e bloqueia todo o tráfego sempre que a VPN não está conectada. Os nomes exatos dessas opções variam um pouco entre os fabricantes de celular.

Atenção: isso também bloqueia o tráfego quando você desconecta de propósito. Para usar a internet sem a VPN, desative **Block connections without VPN** de novo.

## No Linux

O app para Linux não tem essa configuração. Se você precisar dela no Linux, o caminho habitual é uma regra de firewall que só permita tráfego pela interface da VPN, e isso está fora do que o app gerencia.

## Resultado esperado

Com a configuração ativada, uma página que estiver carregando quando a VPN cair simplesmente fica em pausa. Ela continua quando a linha de status volta a **Connected** e, nesse intervalo, nunca carrega pela sua conexão comum.

## O que a configuração não cobre

- **Troca de local.** O app desconecta da cidade antiga antes de conectar à nova. No iPhone, no iPad e no Mac, o bloqueio só vale enquanto uma conexão está ativa ou reconectando, então pode haver um breve intervalo.
- **Antes de você conectar pela primeira vez.** Exceto com Always-on VPN do Android, o tráfego fica aberto até você pressionar **Connect**.
- **Dispositivos locais.** Com o bloqueio ativado, alguns dispositivos da sua própria rede, como impressoras ou aparelhos que recebem transmissão, podem ficar inacessíveis enquanto você está conectado.

## Se a internet parar de funcionar

Com essa configuração ativada, uma VPN que não consegue reconectar deixa você offline de propósito. No iPhone, no iPad, no Mac e no Windows, abra o app e pressione **Disconnect**, ou desative a configuração. No Android, desconectar não remove o bloqueio: desative **Block connections without VPN** (Bloquear conexões sem VPN) nas configurações de VPN do sistema. [Sem internet com o dosya VPN conectado](/vpn/no-internet-while-connected) traz mais verificações.

## Guias relacionados

- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Sem internet com o dosya VPN conectado](/vpn/no-internet-while-connected)
- [Configurar o dosya VPN no Android](/vpn/install-android)
