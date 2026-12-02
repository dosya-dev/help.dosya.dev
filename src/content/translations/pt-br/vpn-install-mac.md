---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar o dosya VPN no Mac",
  "summary": "Instale o dosya VPN no macOS pela Mac App Store ou por download direto, aceite os avisos do sistema e conecte pela janela ou pela barra de menus.",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/vpn-apple/project.yml, apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift, apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift, apps/vpn-apple/scripts/direct-dmg.sh, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/SignInView.swift e apps/vpn-apple/App/Shared/AppModel.swift. O fluxo de aprovação da extensão do sistema não foi executado em um Mac para este guia.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN no Mac",
    "VPN macOS",
    "extensão do sistema",
    "extensões de rede do macOS",
    "VPN na barra de menus"
  ],
  "sourceRevision": 1,
  "sourceHash": "3671c7020788f3db086acbf13655fdaab1a1ee295980ba4113db6cf73f77ba3a"
}
---
O dosya VPN funciona no macOS 13 ou posterior, em Macs com chip da Apple e com Intel. Há duas versões. As duas conectam do mesmo jeito, mas a forma de instalar e de pagar é diferente.

| | Mac App Store | Download direto |
| --- | --- | --- |
| Onde obter | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/), como um `.dmg` |
| Login | Google, Apple, GitHub ou e-mail | Google, GitHub ou e-mail |
| Assinar no app | Sim | Não, use um plano pago do dosya |
| Aprovação extra | Nenhuma | Permitir uma extensão do sistema uma vez |

## Etapas: versão da Mac App Store

1. Instale o **dosya VPN** pela Mac App Store e abra-o.
2. Entre com sua conta do dosya.
3. Em **One permission, then you're set**, clique em **Continue**.
4. Quando o macOS pedir para adicionar configurações de VPN, clique em **Allow** e informe a senha do seu Mac.
5. Clique em **Connect**.

## Etapas: versão de download direto

1. Baixe o `.dmg` na página do dosya VPN, abra-o e arraste **dosya VPN** para **Applications**. O download é autenticado pela Apple.
2. Abra o app em **Applications**. Se você o abrir de outro lugar, ele oferece **Move to Applications**. O macOS só ativa uma VPN para apps que estão nessa pasta.
3. Entre na conta, clique em **Continue** na tela de permissão e clique em **Connect**.
4. O macOS abre **System Settings** para você permitir a extensão do dosya VPN:
   - **macOS 15 ou posterior:** acesse **General → Login Items & Extensions → Network Extensions** e ative **dosya VPN**.
   - **macOS 13 ou 14:** acesse **Privacy & Security** e clique em **Allow** ao lado de dosya VPN.
5. Volte ao app. Quando o aviso da VPN aparecer, clique em **Allow**. Se o app não continuar sozinho, clique em **Connect** de novo.

Você aprova a extensão uma vez. As conexões seguintes pulam essa etapa.

## Usar a barra de menus

Um ícone de ligar/desligar fica na barra de menus enquanto o app está em execução, e aparece preenchido quando você está conectado. Clique nele para abrir um pequeno painel com um botão de conexão, o estado atual, o endereço que os sites veem e o uso deste mês. **Open dosya VPN** traz a janela principal de volta e **Quit** fecha o app.

## Resultado esperado

A janela mostra **You're protected** e **Connected** com um cronômetro, e o painel da barra de menus mostra **Connected** seguido do país.

## Bom saber

- Sair da conta na versão de download direto também apaga a configuração de VPN, então o macOS pede sua permissão de novo na próxima vez.
- Se nada acontecer depois de você aprovar a extensão, reinicie o Mac e conecte de novo.
- Para desinstalar, saia do app e mova-o de **Applications** para o Lixo.

## Guias relacionados

- [Conectar e desconectar o dosya VPN](/vpn/connect-and-disconnect)
- [Bloquear o tráfego se a VPN cair](/vpn/block-traffic-if-vpn-drops)
- [Corrigir uma conexão do dosya VPN que não inicia](/vpn/cannot-connect)
