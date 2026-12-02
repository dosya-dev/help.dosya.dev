---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrigir uma conexão do dosya VPN que não inicia",
  "summary": "Veja o que verificar quando o dosya VPN fica em Starting ou mostra um erro: seu plano, o local, as permissões do sistema e sua própria rede.",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Client/Display.cs, apps/vpn-linux/src/display.rs, apps/api/src/lib/vpn/entitlement.ts e apps/api/src/pages/api/vpn/devices/index.ts. Os estados de erro foram lidos no código-fonte e não foram reproduzidos em um dispositivo.",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "VPN não conecta",
    "erro de VPN",
    "travado em Starting",
    "não foi possível ativar a VPN",
    "VPN não disponível"
  ],
  "sourceRevision": 1,
  "sourceHash": "4309a384e35ca00921c12be39d914bae8979876b6aca966a05e1c248b3aaede8"
}
---
Comece pela mensagem que o app mostra. Cada uma aponta para uma causa diferente.

## O app diz que a VPN não faz parte do seu plano

| Mensagem | O que fazer |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | A conta está no plano Free. Mude para um plano pago ou assine no app para iPhone, iPad, Mac ou Android. Consulte [Quem pode usar o dosya VPN](/vpn/plans-and-subscriptions). |
| **Your last payment didn't go through.** | Atualize seus dados de pagamento em **Cobrança** no app web e selecione **I've upgraded, check again**. No iPhone, no iPad e no Mac, o botão se chama **Check again**. |
| **You've used this month's fair-use allowance.** | A VPN volta no dia 1º. Consulte [Sua cota mensal de dados da VPN](/vpn/monthly-data-allowance). |
| **The VPN isn't available on your account yet.** | Confira se você entrou com a conta que tem o plano. Se for a conta certa, contate o suporte. |
| **We can't check your plan right now.** | É um problema temporário do nosso lado. Tente de novo em um minuto. |

Se você acabou de pagar, espere alguns segundos e use o botão de verificar de novo. Sair da conta e entrar de novo também atualiza o plano.

## Etapas: quando fica em Starting

Um local inativo leva cerca de 1 a 2 minutos para iniciar. Espere três minutos antes de concluir que há algo errado.

1. Pressione o botão para cancelar e conecte a um local marcado como **Ready** (pronto). Se funcionar, o primeiro local só estava demorando para iniciar.
2. Se aparecer **We couldn't start** seguido de um país, pressione **Connect** de novo. O app faz uma nova tentativa.
3. Se aparecer **All of our VPN servers are busy right now**, espere alguns minutos ou escolha um local **Ready**.

## “We couldn't turn on the VPN on this device”

O servidor está funcionando, mas seu dispositivo se recusou a abrir o túnel.

- **iPhone, iPad, Mac:** talvez você tenha recusado a configuração de VPN. Pressione **Connect** e escolha **Allow**. Na versão para Mac baixada diretamente, confira também se a extensão do dosya VPN está permitida em **System Settings** e, se ainda falhar, reinicie o Mac. Consulte [Configurar o dosya VPN no Mac](/vpn/install-mac).
- **Android:** aceite a **Connection request**. Se outro app de VPN estiver com **Always-on VPN** ativado, o Android bloqueia o nosso até você desativar essa opção.
- **Windows:** se aparecer **The dosya VPN service isn't running**, reinicie o PC. Se a mensagem voltar, reinstale o app.
- **Linux:** faça o que a mensagem indica. O snap precisa de `sudo snap connect dosya-vpn:network-manager`, e os outros pacotes precisam do NetworkManager em execução.

## “We couldn't reach dosya”

O app não consegue se comunicar de forma alguma com nosso serviço.

1. Confira se a internet funciona sem a VPN abrindo um site.
2. Em um Wi-Fi com página de login, como em hotel ou aeroporto, conclua o login primeiro.
3. Desative outros apps de VPN, proxy ou filtragem e tente de novo.

## A rede bloqueia VPNs

Algumas redes corporativas, escolares e públicas bloqueiam o WireGuard, que usa a porta UDP 51820. O app chega a **Securing the connection** e depois falha ou fica reconectando sem parar. Tente pelos dados móveis ou por outra rede para confirmar. Não podemos mudar a porta, então a VPN não funciona em uma rede assim.

## Este dispositivo foi removido

**This device was removed from your dosya VPN devices** significa que ele foi removido a partir de outro dispositivo ou do app web. Pressione **Connect** para adicioná-lo de novo. Se você estiver no limite de 5 dispositivos, remova outro antes.

## Resultado esperado

A linha de status muda para **Connected** e o título mostra **You're protected**.

## Ainda não funciona

[Contate o suporte](/troubleshooting/contact-support) e informe sua plataforma, a versão do app mostrada na parte inferior de **Settings**, o local que você tentou e a mensagem exata. Não envie arquivos de perfil nem chaves.

## Guias relacionados

- [Por que um local leva um ou dois minutos para iniciar](/vpn/first-connection-wait)
- [Sem internet com o dosya VPN conectado](/vpn/no-internet-while-connected)
- [Contatar o suporte com informações úteis](/troubleshooting/contact-support)
