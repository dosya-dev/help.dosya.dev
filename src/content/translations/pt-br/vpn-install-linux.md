---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar o dosya VPN no Linux",
  "summary": "Instale o dosya VPN no Linux como deb, rpm, AppImage ou snap, conceda ao snap a permissão de rede, entre na conta e conecte pelo NetworkManager.",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-linux/Cargo.toml, apps/vpn-linux/build/package.sh, apps/vpn-linux/snap/snapcraft.yaml, apps/vpn-linux/src/tunnel/nm.rs, apps/vpn-linux/src/display.rs, apps/vpn-linux/src/tray.rs, apps/vpn-linux/src/store.rs e apps/vpn-linux/ui/auth.slint. Os pacotes não foram instalados em um computador com Linux para este guia.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "VPN no Linux",
    "NetworkManager com WireGuard",
    "comando snap connect",
    "pacotes deb rpm AppImage",
    "VPN Ubuntu"
  ],
  "sourceRevision": 1,
  "sourceHash": "896338d13b86f03e58de47ed313f999be303a209f1c18cd72bc37ecf1316f4d7"
}
---
O app para Linux é uma pequena janela nativa que pede ao NetworkManager para manter o túnel WireGuard. Você não precisa da senha de root para conectar.

## Requisitos

- Ubuntu 22.04, Debian 12, Fedora 38 ou uma versão posterior de uma distribuição parecida.
- Um computador x64 ou Arm64.
- **NetworkManager** com suporte a WireGuard. A maioria das distribuições para desktop já o usa. Sistemas que gerenciam a rede de outra forma podem usar [perfis do WireGuard](/vpn/wireguard-profiles).
- Um plano pago do dosya ou uma assinatura da VPN na sua conta. O app para Linux não tem tela de compra.

## Etapas: instalar um pacote

Baixe o arquivo para seu sistema na [página do dosya VPN](https://dosya.dev/vpn/).

- **Debian, Ubuntu, Mint:** instale o `.deb` com seu instalador de programas ou execute `sudo apt install ./` seguido do nome do arquivo.
- **Fedora, openSUSE:** instale o `.rpm` com seu instalador de programas ou execute `sudo dnf install ./` seguido do nome do arquivo.
- **Qualquer distribuição:** baixe o AppImage, torne-o executável com `chmod +x` e execute-o.

## Etapas: instalar o snap

1. Execute `sudo snap install dosya-vpn`.
2. Dê ao snap permissão para gerenciar conexões de rede:

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

A etapa 2 só é necessária uma vez. Sem ela, a conexão falha com uma mensagem que repete esse comando.

## Etapas: entrar e conectar

1. Abra **dosya VPN** no menu de aplicativos.
2. Escolha **I already have an account** e depois **Continue with Google**, **Continue with GitHub** ou **Sign in with email**.
3. Clique em **Connect**. Antes disso, use **Change** no cartão **Location** para escolher outra cidade.

## Resultado esperado

A janela mostra **You're protected** e **Connected** com um cronômetro. No menu de rede do seu ambiente gráfico, uma conexão chamada **dosya VPN** está ativa.

## Bom saber

- O túnel só existe enquanto você está conectado. Sua chave fica na sua própria pasta de configuração (`~/.config/dosya-vpn`), legível apenas por você, e nunca é gravada nas configurações de rede do sistema.
- Se seu ambiente gráfico tiver uma bandeja do sistema, fechar a janela mantém a VPN funcionando. O menu da bandeja oferece **Open dosya VPN**, **Disconnect** e **Quit dosya VPN**. Sem bandeja, ao fechar a janela você sai do app.
- O app para Linux não tem uma configuração para bloquear o tráfego se a VPN cair e não conecta sozinho quando você inicia a sessão.

## Se a conexão falhar

- **dosya VPN needs NetworkManager with WireGuard support:** o NetworkManager não está instalado, está parado ou é anterior à versão 1.20. Instale-o ou inicie-o.
- **Your system didn't let dosya VPN add a network connection:** você provavelmente está conectado por SSH ou outra sessão remota. Conecte com a sessão iniciada diretamente no computador.

## Guias relacionados

- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Escolher ou mudar o local da VPN](/vpn/choose-location)
- [Usar o dosya VPN com o app WireGuard ou um roteador](/vpn/wireguard-profiles)
