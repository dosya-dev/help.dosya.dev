---
{
  "articleId": "hc-vpn-server-start",
  "locale": "pt-br",
  "revision": 1,
  "title": "Por que um local leva um ou dois minutos para iniciar",
  "summary": "Entenda por que um local inativo do dosya VPN precisa de cerca de 1 a 2 minutos para iniciar, quando os servidores são desligados de novo e como evitar a espera.",
  "category": "vpn",
  "articleSlug": "first-connection-wait",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/sweep.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/pages/api/vpn/locations/[code]/start.ts, apps/vpn-node/README.md, apps/web/src/pages/vpn.tsx e apps/vpn-android/app/src/main/res/values/strings.xml. Os tempos de inicialização vêm das nossas próprias medições em 2026-11-24 e 2026-11-25. Nenhum novo teste de tempo foi feito para este guia.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-connect",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Starting your server demora",
    "VPN demora para conectar",
    "espera de 1 a 2 min",
    "servidor sob demanda",
    "servidor ocupado"
  ],
  "sourceRevision": 1,
  "sourceHash": "5e357ef0fb8ca57b5b8330668b0c3e85de7ce6fd484df4da3bd5c387342559e2"
}
---
Quando você conecta a um local que ninguém está usando, o dosya VPN cria um servidor novo ali para você. Isso leva cerca de 1 a 2 minutos. Depois que o servidor está no ar, você e todas as outras pessoas que escolhem esse local conectam em segundos.

## O que você vê enquanto ele inicia

O botão mostra um cronômetro e o app lista três etapas:

1. O país que você escolheu.
2. **Starting your server in** seguido da cidade. Esta é a etapa demorada.
3. **Securing the connection**, que leva um ou dois segundos.

Você pode deixar o app aberto ou colocá-lo em segundo plano. Para parar de esperar, pressione o botão de novo para cancelar. Cancelar não custa nada.

Nos nossos testes, um servidor novo ficou pronto em aproximadamente 70 a 90 segundos. Se um servidor não estiver no ar depois de 10 minutos, desistimos dele e o app mostra **We couldn't start** com o nome do país. Pressionar **Connect** de novo inicia uma nova tentativa.

## Quando os servidores são desligados

Um servidor fica ligado enquanto houver algum dispositivo conectado a ele. Depois que o último dispositivo desconecta, nós o mantemos em execução por um tempo, caso alguém volte, e depois o excluímos. Na prática, isso acontece entre 30 e 90 minutos depois que o local fica inativo.

Assim, se você desconectar para almoçar e reconectar, o local em geral ainda estará **Ready**. Se reconectar na manhã seguinte, conte com a espera curta de novo, a menos que outras pessoas estejam usando essa cidade.

## Etapas: evitar a espera

- Escolha na lista um local marcado como **Ready**.
- Continue conectado. Uma conexão ativa mantém o servidor em execução.
- Abra o app um minuto antes de precisar dele e pressione **Connect** nesse momento.

## Resultado esperado

Um local inativo chega a **Connected** cerca de 1 a 2 minutos depois de você pressionar **Connect**. Um local **Ready** chega lá em segundos.

## Por que fizemos assim

Manter um servidor em cada uma das 20 cidades o tempo todo custa o mesmo, com ou sem alguém conectado. Iniciar os servidores sob demanda nos permite incluir a VPN em todos os planos pagos em vez de cobrar mais por ela. Isso também significa que cada servidor é novo: os registros dele ficam só na memória e desaparecem quando o servidor é excluído.

## Mensagens que você pode ver

- **All of our VPN servers are busy right now. Please try again in a few minutes.** Limitamos quantos servidores funcionam ao mesmo tempo. Tente um local marcado como **Ready** ou espere alguns minutos.
- **New VPN connections are paused for the rest of the month. Locations that are already running still work.** Atingimos nosso limite mensal para iniciar servidores novos. Escolha um local **Ready**.
- **You've started a lot of locations recently. Please try again in a while.** Uma conta pode iniciar um número limitado de servidores novos por hora. Espere ou use um local **Ready**.

## Um servidor reiniciou enquanto eu estava conectado

De vez em quando, um servidor é substituído enquanto há pessoas conectadas a ele. O app percebe, mostra **Reconnecting** e leva você para o substituto, em geral em menos de um minuto. Você não precisa pressionar nada.

## Guias relacionados

- [Escolher ou mudar o local da VPN](/vpn/choose-location)
- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Corrigir uma conexão do dosya VPN que não inicia](/vpn/cannot-connect)
