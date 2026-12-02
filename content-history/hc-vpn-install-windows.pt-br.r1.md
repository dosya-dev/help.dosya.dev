---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar o dosya VPN no Windows",
  "summary": "Instale o dosya VPN no Windows 10 ou 11 com o instalador MSI, entre pelo navegador, conecte e controle a VPN pelo ícone da bandeja.",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/installer/Package.wxs, apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj, apps/vpn-windows/src/DosyaVpn.App/Tray.cs e apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs. O instalador não foi executado em um PC com Windows para este guia.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN no Windows",
    "VPN Windows 11",
    "instalador MSI",
    "ícone da bandeja",
    "Windows em Arm64"
  ],
  "sourceRevision": 1,
  "sourceHash": "f1bed708b3826aed1f9be8256a239c065506c00c39b6453736cba3bf2cba69ab"
}
---
O dosya VPN para Windows funciona no Windows 10 versão 1809 ou posterior e no Windows 11. Há instaladores para PCs x64 e Arm64.

## Antes de começar

- Você precisa de direitos de administrador no PC. O instalador adiciona um serviço em segundo plano que mantém o túnel.
- O app para Windows faz login com **Google** ou **GitHub**. Ele não tem formulário de e-mail e senha. Se é assim que você entra no dosya, use o app WireGuard, conforme descrito em [Usar o dosya VPN com o app WireGuard ou um roteador](/vpn/wireguard-profiles).
- O app para Windows não tem tela de compra. Sua conta precisa de um plano pago do dosya ou de uma assinatura da VPN comprada em um celular ou Mac.

## Etapas: instalar

1. Abra a [página do dosya VPN](https://dosya.dev/vpn/) e baixe o `.msi` do Windows para seu PC. Escolha **x64** para a maioria dos PCs e **Arm64** para dispositivos com Snapdragon.
2. Execute o arquivo e aprove o aviso de administrador do Windows. Se o Windows alertar sobre o fornecedor, confira se o arquivo veio de dosya.dev antes de continuar.
3. Abra **dosya VPN** no menu Iniciar.

O instalador coloca o app em Arquivos de Programas para todos os usuários do PC e o configura para iniciar com o Windows, na bandeja.

## Etapas: entrar e conectar

1. Pule ou leia a introdução e escolha **I already have an account**.
2. Selecione **Continue with Google** ou **Continue with GitHub**. Seu navegador é aberto. Conclua o login nele, e a janela do app se atualiza sozinha.
3. Digite o código de 6 dígitos do app de autenticação, se o app pedir.
4. Confira o cartão **Location** e clique em **Connect**. O botão mostra um cronômetro e **Click to cancel** enquanto o servidor inicia.

## Resultado esperado

A janela mostra **You're protected** com **Connected** e um cronômetro. Ela também mostra o endereço que os sites veem, de onde seu tráfego sai e o uso deste mês. O ponto do ícone da bandeja fica verde.

## Usar o ícone da bandeja

Fechar a janela não desconecta você. O app continua em execução na bandeja, ao lado do relógio. Clique com o botão direito no ícone para ver **Open dosya VPN**, **Connect** ou **Disconnect** e **Quit dosya VPN**.

## PCs compartilhados

Só uma pessoa por vez pode usar o túnel. Se outra pessoa com sessão iniciada no mesmo PC estiver conectada, você vê **Someone else signed in to this computer is using dosya VPN right now**. Você pode conectar quando ela desconectar.

## Desinstalar

Abra **Settings → Apps → Installed apps**, encontre **dosya VPN** e escolha **Uninstall**. Isso interrompe e remove o serviço, apaga os dados do app no PC e remove este PC da sua lista de dispositivos da VPN.

## Guias relacionados

- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Bloquear o tráfego se a VPN cair](/vpn/block-traffic-if-vpn-drops)
- [Corrigir uma conexão do dosya VPN que não inicia](/vpn/cannot-connect)
