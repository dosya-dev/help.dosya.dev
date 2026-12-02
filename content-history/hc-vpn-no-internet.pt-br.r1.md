---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "pt-br",
  "revision": 1,
  "title": "Sem internet com o dosya VPN conectado",
  "summary": "Descubra por que os sites param de carregar ou ficam lentos com o dosya VPN conectado e resolva mudando o local, a rede ou a configuração de bloqueio.",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/api/src/pages/api/vpn/index.ts e apps/vpn-node/README.md. Os sintomas não foram reproduzidos em um dispositivo para este guia.",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN sem internet",
    "VPN lenta",
    "sites não carregam com VPN",
    "VPN reconectando",
    "e-mail não envia com VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "bf4883459eddf8af9b624ce2180e3442c9d8aa1a6005ad0c1179f1ccc2b14805"
}
---
O app mostra **Connected**, mas as páginas não carregam, ou tudo está lento. Faça estas verificações na ordem.

## Etapas: encontrar a causa

### 1. Desconecte e teste sem a VPN

Selecione **Disconnect** e carregue um site. Se ainda falhar, o problema está no seu Wi-Fi ou na sua conexão móvel, não na VPN.

Se você não conseguir acessar a internet nem depois de desconectar, a configuração de bloqueio pode estar segurando o tráfego. No Android, desative **Block connections without VPN** nas configurações de VPN do sistema. No iPhone, no iPad e no Mac, desative **Block traffic if the VPN drops** em **Settings**, no app.

### 2. Espere uma reconexão terminar

Se a linha de status mostrar **Reconnecting**, o servidor do seu local foi substituído e o app está levando você para o novo. Isso normalmente leva menos de um minuto. Com a configuração de bloqueio ativada, seus apps ficam offline de propósito durante esse tempo.

O app verifica a conexão mais ou menos a cada 20 segundos. Se ele não recebe resposta do servidor por alguns minutos, inicia uma recuperação sozinho e tenta de novo por vários minutos antes de desistir e desligar a VPN.

### 3. Reconecte ou mude de local

1. Desconecte, espere cinco segundos e conecte de novo.
2. Se isso não ajudar, escolha outro local, de preferência um marcado como **Ready**.

Se um local falhar várias vezes enquanto outros funcionam, informe ao suporte qual é.

### 4. Depois de mudar de rede

Alternar entre o Wi-Fi e os dados móveis, ou tirar um notebook do repouso, pode deixar o túnel travado por pouco tempo. Em geral, ele se recupera sozinho em um minuto. Desconectar e conectar de novo é mais rápido.

### 5. Um site ou app falha, o resto funciona

- **Sites de streaming, bancos e lojas** às vezes recusam conexões vindas de servidores de VPN. Tente outro local ou desconecte para usar esse site.
- **O envio de e-mail por um app de e-mail falha.** Nossos servidores bloqueiam o envio de e-mails pela porta 25 para evitar spam. Configure seu app de e-mail para usar a porta 587 ou 465, aceitas pela maioria dos provedores, ou use o webmail.
- **Impressoras, dispositivos de transmissão e outros dispositivos locais** podem ficar inacessíveis enquanto todas as conexões passam pelo túnel. Desconecte para usá-los.
- **Um sistema do trabalho ou da escola** pode aceitar conexões apenas de endereços que ele conhece.

### 6. Tudo funciona, mas está lento

Uma VPN acrescenta um desvio, então alguma lentidão é normal. Para reduzi-la:

- Escolha o local mais próximo de você. A distância pesa mais do que qualquer outro fator.
- Antes, teste sua velocidade sem a VPN. A VPN não consegue ser mais rápida do que a conexão que ela usa.
- Tente de novo em outro horário. Cada local é um único servidor compartilhado, e ele pode estar ocupado.
- No Wi-Fi, chegue mais perto do roteador ou experimente um cabo.

### 7. Procure uma segunda VPN ou um filtro

Outra VPN, um agente de segurança corporativo ou um app de filtragem de DNS pode entrar em conflito com o túnel. Desative-os e conecte de novo.

## Resultado esperado

Os sites voltam a carregar enquanto o app mostra **Connected**, e um site de consulta de IP continua mostrando o endereço do servidor do dosya.

## Ainda sem solução

[Contate o suporte](/troubleshooting/contact-support) informando sua plataforma, a versão do app, o local, o tipo de rede em que você está e o que acontece quando você desconecta. Isso basta para examinarmos o servidor em questão.

## Guias relacionados

- [Corrigir uma conexão do dosya VPN que não inicia](/vpn/cannot-connect)
- [Bloquear o tráfego se a VPN cair](/vpn/block-traffic-if-vpn-drops)
- [Resolva problemas de lentidão em envios e downloads](/troubleshooting/slow-transfer)
