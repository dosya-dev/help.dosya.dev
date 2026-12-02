---
{
  "articleId": "hc-vpn-privacy",
  "locale": "pt-br",
  "revision": 1,
  "title": "O que o dosya VPN registra sobre você",
  "summary": "Saiba exatamente o que o dosya VPN armazena quando você conecta, o que ele nunca vê nem guarda, onde fica sua chave e qual resolvedor de DNS a VPN usa.",
  "category": "vpn",
  "articleSlug": "what-we-record",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/pages/api/internal/vpn/node/sync.ts, apps/api/src/lib/audit/non-audited.ts, apps/api/src/pages/api/vpn/index.ts, apps/vpn-node/image/setup.sh e apps/vpn-node/README.md. Este guia descreve o serviço como ele estava construído nessa data. Ele não é aconselhamento jurídico e não substitui a Política de privacidade.",
  "related": [
    "hc-vpn-overview",
    "hc-vpn-fair-use",
    "hc-sessions"
  ],
  "keywords": [
    "registros da VPN",
    "sem registros",
    "privacidade da VPN",
    "quais dados a VPN guarda",
    "DNS"
  ],
  "sourceRevision": 1,
  "sourceHash": "fc58820727c9686a9ab7fbd9e4c804dc69d432c40a57155896c94f3e7a098746"
}
---
Criamos o dosya VPN para guardar o mínimo possível sem deixar de operar o serviço e de aplicar seus limites. Este guia mostra o que isso significa na prática.

## O que nunca registramos

- **Os sites e serviços que você usa.** Os servidores não registram destinos, e nada sobre eles é enviado aos nossos sistemas.
- **O conteúdo do seu tráfego.**
- **O endereço de onde você conecta.** Os servidores da VPN nos informam o uso apenas pela chave do dispositivo. Nossos sistemas recusam um relatório que inclua um endereço de cliente.
- **Sua chave privada.** Ela é gerada no seu dispositivo, ou no seu navegador no caso dos perfis do WireGuard, e nunca sai dele.

## O que guardamos

| O quê | Por quê | Detalhe |
| --- | --- | --- |
| Dados usados por mês | Para aplicar a cota de uso justo | Um total por conta para cada mês, envio mais download. Sem separação por site, app ou local. |
| Seus dispositivos da VPN | Para que os servidores possam reconhecê-los | O nome e o tipo que você informou, a chave pública, quando foi adicionado e quando foi removido. |
| Quando cada dispositivo conectou pela última vez | Para mostrar isso na sua lista de dispositivos | Uma data e hora por dispositivo, atualizada enquanto ele está conectado. |
| Quem iniciou um servidor | Para limitar quantos servidores uma conta inicia | Quando seu **Connect** inicia um local inativo, registramos que sua conta iniciou esse local e quando. Conectar a um local que já está em execução não gera esse registro. |

Não guardamos um histórico das suas conexões. Com exceção dos dois registros acima (o horário da última conexão de cada dispositivo e as inicializações de servidor), não há lista de sessões, horários ou durações.

## Etapas: ver o que guardamos sobre sua conta

1. Entre no app web e abra **VPN** na barra lateral.
2. Veja **Your devices**. Cada linha é um dispositivo armazenado, com o horário da última conexão.
3. Veja **This month**. Esse número é o total armazenado do mês atual.

## Resultado esperado

Uma lista de dispositivos e um total mensal são os dados da VPN vinculados à sua conta que você mesmo pode conferir. Remover um dispositivo ali faz com que ele pare de conectar em até 2 minutos.

## O que um servidor da VPN sabe enquanto você está conectado

Para encaminhar o tráfego, um servidor em execução necessariamente mantém na memória o endereço atual e a chave pública do seu dispositivo. Nossos servidores são configurados para que os registros do sistema fiquem só na memória, não em disco. Quando um servidor é excluído depois que seu local fica inativo, essa memória deixa de existir.

## Consultas de DNS

Enquanto você está conectado, seu dispositivo envia as consultas de DNS pelo túnel para o Quad9 (9.9.9.9 e 149.112.112.112), um resolvedor público independente. O Quad9 vê as consultas vindas do servidor do dosya, não do seu endereço. Nós mesmos não resolvemos nem registramos essas consultas.

## Sua conta do dosya é separada

Entrar em um app da VPN é um login normal no dosya. Como qualquer outra sessão, ele aparece na lista de sessões da sua conta com o dispositivo e a localização aproximada. Esse registro é sobre o login, não sobre o que você faz pela VPN. Consulte o [guia de sessões](/account/sessions).

Os pagamentos de um plano ou de uma assinatura da VPN são processados pelo nosso provedor de pagamentos, pela Apple ou pelo Google, e ficam registrados como compras.

## O que terceiros ainda podem ver

- **Seu provedor de internet** vê que você envia tráfego criptografado para um servidor do dosya VPN, e quanto.
- **Os sites** veem o endereço do servidor do dosya e ainda podem identificar você por contas, cookies ou pela identificação por características do navegador.
- **A empresa que hospeda nossos servidores** pode ver o tráfego que sai do servidor em direção aos sites, como acontece com qualquer VPN.

Uma VPN melhora a privacidade em redes não confiáveis e esconde seu endereço dos sites. Ela não torna você anônimo.

## Guias relacionados

- [Como o dosya VPN funciona](/vpn/how-it-works)
- [Sua cota mensal de dados da VPN](/vpn/monthly-data-allowance)
- [Conferir sessões ativas](/account/sessions)
