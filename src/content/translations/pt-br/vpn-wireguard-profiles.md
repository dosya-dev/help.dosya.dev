---
{
  "articleId": "hc-vpn-wireguard-profiles",
  "locale": "pt-br",
  "revision": 1,
  "title": "Usar o dosya VPN com o app WireGuard ou um roteador",
  "summary": "Crie perfis do WireGuard para o dosya VPN no app web, escaneie o código QR ou baixe os arquivos, inicie um local e ative o túnel.",
  "category": "vpn",
  "articleSlug": "wireguard-profiles",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/web/src/pages/vpn.tsx, apps/web/src/components/vpn/vpn-profiles.tsx, apps/web/src/components/vpn/vpn-dialogs.tsx, apps/web/src/lib/vpn-config.ts, apps/web/src/lib/vpn-guide.ts, apps/web/src/i18n/messages/en.json e apps/api/src/pages/api/vpn/index.ts. Nenhum perfil foi importado em um cliente WireGuard ou roteador para este guia.",
  "related": [
    "hc-vpn-devices",
    "hc-vpn-server-start",
    "hc-vpn-install-linux"
  ],
  "keywords": [
    "perfil WireGuard",
    "arquivo conf",
    "código QR",
    "VPN no roteador",
    "app WireGuard"
  ],
  "sourceRevision": 1,
  "sourceHash": "3d9518b5e1d6c70f0af84a8c99d8b56d2bddccdd343e1839978d86302774c6c6"
}
---
Você não precisa usar nossos apps. Qualquer cliente WireGuard pode conectar ao dosya VPN com um perfil do app web. Isso serve para roteadores, para dispositivos para os quais não temos app e para quem já usa o WireGuard.

A diferença em relação aos nossos apps: um cliente WireGuard não consegue iniciar um servidor sozinho. Você primeiro inicia o local na web e depois ativa o túnel.

## Etapas: criar um dispositivo e seus perfis

1. Entre em [app.dosya.dev](https://app.dosya.dev) e abra **VPN** na barra lateral.
2. Selecione **Add a device**.
3. Digite um **Device name** que você vá reconhecer, escolha o tipo de dispositivo e selecione **Create**.
4. Leve os perfis para o dispositivo:
   - **Celular ou tablet:** abra o app WireGuard, toque em **+**, escolha **Scan from QR code** e escaneie o código na tela. Use **Profile for** para trocar o código para outro local.
   - **Computador ou roteador:** selecione **Download all 20 locations**. Você recebe `dosya-vpn-profiles.zip`, com um arquivo `.conf` por local, com nomes como `dosya-de.conf`.
5. Selecione **I've scanned it** quando terminar.

Guarde o zip baixado em um lugar seguro. A chave deste dispositivo é gerada no seu navegador e nunca é enviada para nós, então não podemos mostrar esses perfis de novo.

## Etapas: conectar

1. Na página **VPN**, encontre o local na lista **Locations** e selecione **Start**. O rótulo dele muda para **Starting** com um cronômetro e depois para **Ready**. Um local que já está **Ready** mostra **Connect** e não precisa de espera.
2. Quando a página disser **Ready: turn the tunnel on in the WireGuard app**, ative o perfil desse mesmo local no seu cliente WireGuard.
3. Acompanhe a página. Ela muda para **Connected** com o nome do seu dispositivo assim que o servidor vê seu dispositivo.

Se a página mostrar **Not connecting?**, desative o túnel, espere alguns segundos e ative de novo.

## Resultado esperado

A página **VPN** mostra **Connected** com o nome do seu dispositivo. Seu cliente WireGuard mostra uma negociação inicial (handshake) recente e dados trafegando nos dois sentidos.

## Adicionar mais locais a um dispositivo existente

1. Em **Your devices**, selecione **Get profiles** ao lado do dispositivo.
2. Escolha um dos arquivos `.conf` que esse dispositivo já tem. O arquivo é lido no seu navegador e não é enviado.
3. Baixe ou escaneie os perfis dos outros locais.

Um arquivo de outro dispositivo é recusado com **This file belongs to a different device.**

## Roteadores e configurações sempre ativas

Importe o arquivo `.conf` de um local nas configurações do cliente WireGuard do seu roteador. Leve duas coisas em conta:

- Um servidor fica ligado enquanto há um dispositivo conectado a ele, então um roteador que mantém o túnel ativo mantém seu local em execução.
- Se o roteador ficar sem o túnel por tempo suficiente para o local ser desligado, inicie o local de novo na página **VPN** antes que o roteador possa reconectar.

Todos os dispositivos atrás do roteador ocupam juntos uma das suas 5 vagas de dispositivo e usam a mesma cota mensal de dados.

## Detalhes do perfil

Os perfis encaminham todo o tráfego IPv4 e IPv6 pelo túnel, usam a porta UDP 51820 e definem os servidores DNS como 9.9.9.9 e 149.112.112.112. Se você editar **AllowedIPs** para encaminhar só parte do tráfego, o restante usa sua conexão normal.

## Guias relacionados

- [Adicionar, conferir e remover dispositivos da VPN](/vpn/manage-devices)
- [Por que um local leva um ou dois minutos para iniciar](/vpn/first-connection-wait)
- [Configurar o dosya VPN no Linux](/vpn/install-linux)
