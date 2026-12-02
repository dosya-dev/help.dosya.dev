---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "pt-br",
  "revision": 1,
  "title": "Sua cota mensal de dados da VPN",
  "summary": "Confira quantos dados do dosya VPN você usou neste mês, o que conta para a cota de uso justo de 500 GB e o que acontece se você a atingir.",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/constants.ts, apps/api/migrations/0518_vpn.sql, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw e apps/web/src/i18n/messages/en.json. O limite não foi atingido em uma conta de teste para este guia.",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "limite de dados da VPN",
    "uso justo",
    "500 GB",
    "uso da VPN",
    "uso deste mês"
  ],
  "sourceRevision": 1,
  "sourceHash": "376aa2ba7bd0725e6317de1666575bf726e7fb714d035ab9bc14604a5c2b12a8"
}
---
O dosya VPN inclui 500 GB de tráfego por mês-calendário, dentro do uso justo. A maioria das pessoas usa uma pequena parte disso. A cota existe para que algumas poucas conexões muito pesadas não deixem os servidores compartilhados lentos para todos os demais.

## Etapas: conferir seu uso

- **Em um app:** a tela inicial mostra um cartão ou uma linha **This month**, por exemplo **12.4 / 500 GB**.
- **Na web:** abra **VPN** no app web. O cartão **This month** mostra a quantidade usada e a data em que ela zera.

O número pode estar alguns minutos atrasado em relação ao seu uso real, porque os servidores informam os totais em intervalos.

## Resultado esperado

Você vê um único número para a conta inteira. Na web, o cartão também informa a data em que o número volta a zero.

## O que conta

- Os dois sentidos contam: o que você baixa e o que você envia pela VPN.
- Todos os dispositivos da sua conta somam em um único total.
- Os dispositivos atrás de um roteador que usa seu perfil também contam.
- O tráfego com a VPN desligada não conta.

Como referência aproximada, uma hora de vídeo em HD usa cerca de 3 GB e uma hora de vídeo em 4K, cerca de 7 GB. Navegação, e-mail e mensagens usam bem menos.

## Quando o uso zera

O uso volta a zero no início do dia 1º de cada mês, em UTC. Dependendo do seu fuso horário, isso pode cair na noite do último dia do mês ou na manhã do dia 1º.

Os dados não usados não passam para o mês seguinte.

## Se você atingir a cota

A VPN deixa de funcionar até o fim do mês e o app mostra:

> **You've used this month's fair-use allowance. The VPN is back on the 1st.**

Um dispositivo que estiver conectado nesse momento é desconectado em poucos minutos. Sua conta, seus arquivos, seu plano e seus dispositivos não são afetados, e nada é cobrado a mais. A VPN volta a funcionar automaticamente depois que o uso zera.

Não há como comprar mais dados da VPN para o mês atual. Se seu trabalho precisa regularmente de mais do que a cota, [contate o suporte](/troubleshooting/contact-support) e conte para que você a usa.

## Reduza seu uso

- Desconecte ao baixar arquivos grandes que não precisam da VPN, como atualizações de jogos.
- Diminua a qualidade do vídeo nos apps de streaming.
- Veja se há apps de backup ou sincronização enviando dados em segundo plano enquanto você está conectado.
- Remova dispositivos da VPN que você não reconhece mais. Consulte [Adicionar, conferir e remover dispositivos da VPN](/vpn/manage-devices).

## O que não contamos

Mantemos um único total por conta por mês. Não registramos para quais sites ou serviços os dados foram e não separamos o total por app. [O que o dosya VPN registra sobre você](/vpn/what-we-record) lista tudo o que guardamos.

## Guias relacionados

- [O que o dosya VPN registra sobre você](/vpn/what-we-record)
- [Quem pode usar o dosya VPN e como obtê-lo](/vpn/plans-and-subscriptions)
- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
