---
{
  "articleId": "hc-vpn-locations",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher ou mudar o local da VPN",
  "summary": "Escolha um local do dosya VPN, pesquise na lista de 20 cidades, entenda os rótulos Ready e about 1–2 min e troque de cidade enquanto está conectado.",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/locations.ts, apps/vpn-apple/App/Shared/LocationPickerView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw e apps/vpn-linux/ui/pages.slint. Nenhum teste em dispositivo foi feito para este guia.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "localização da VPN",
    "mudar de país",
    "cidades da VPN",
    "lista de servidores",
    "local Ready"
  ],
  "sourceRevision": 1,
  "sourceHash": "f2f41af833e094e14118f89b78515171e9199831e1eea281c1aeec281f2b348b"
}
---
O dosya VPN tem 20 locais em 19 países. O app conecta ao último que você usou. Na primeira vez, é Frankfurt, na Alemanha.

## Etapas: escolher um local

1. Na tela inicial, toque ou clique no cartão **Location**. No Mac e no Linux, o cartão tem um botão **Change**.
2. Role a lista ou digite na caixa de pesquisa. Você pode pesquisar por país, cidade ou código de país de duas letras.
3. Selecione uma linha.

A lista fecha e o app conecta a esse local na hora. Se você já estava conectado a outro lugar, o app primeiro desconecta do local antigo e depois conecta ao novo. Nesse intervalo de alguns segundos, seu tráfego usa sua conexão normal, a menos que você tenha ativado [Bloquear o tráfego se a VPN cair](/vpn/block-traffic-if-vpn-drops).

## Entenda os rótulos

Cada linha mostra uma bandeira, o país e a cidade, e um rótulo:

- **Ready** com um ponto verde: um servidor está em execução. Você conecta em segundos.
- **about 1–2 min**: o local está inativo. Selecioná-lo inicia um servidor, o que leva mais ou menos esse tempo.

Seu último local aparece no alto, em **Recent**. Os demais são agrupados por região.

## Locais disponíveis

| Região | Cidades |
| --- | --- |
| Europa | London, Paris, Frankfurt, Amsterdam, Madrid, Stockholm, Warsaw |
| Américas | New Jersey, Los Angeles, Toronto, Mexico City, São Paulo, Santiago |
| Ásia-Pacífico | Mumbai, Tokyo, Seoul, Singapore, Sydney |
| Oriente Médio e África | Tel Aviv, Johannesburg |

## Qual local devo escolher?

- **Para ter velocidade,** escolha a cidade mais próxima de você. O app não escolhe automaticamente o local mais rápido.
- **Para um serviço de um país específico,** escolha uma cidade desse país. Não podemos prometer que todo serviço de streaming ou banco aceite conexões por VPN.
- **Para esperar menos,** escolha uma linha marcada como **Ready**.

## Limites ao iniciar locais

Iniciar um local inativo usa um servidor novo. Para manter o uso justo, cada conta pode iniciar apenas um pequeno número de servidores novos por hora. Se você alternar rapidamente entre muitos locais inativos, o app mostra **You've started a lot of locations recently. Please try again in a while.** Os locais marcados como **Ready** não são afetados, então você ainda pode conectar a eles.

## Resultado esperado

Depois que você seleciona uma cidade, a tela inicial mostra **Connected**, e **Traffic leaves from** indica a nova cidade. Em um site de consulta de IP, o país corresponde à sua escolha.

## Guias relacionados

- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Por que um local leva um ou dois minutos para iniciar](/vpn/first-connection-wait)
- [Como o dosya VPN funciona](/vpn/how-it-works)
