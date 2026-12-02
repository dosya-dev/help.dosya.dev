---
{
  "articleId": "hc-vpn-devices",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicionar, conferir e remover dispositivos da VPN",
  "summary": "Veja quais dispositivos usam seu dosya VPN, não ultrapasse o limite de 5 dispositivos, remova um celular ou computador que não usa mais e adicione-o de novo depois.",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/api/src/lib/vpn/devices.ts, apps/api/src/pages/api/vpn/devices/index.ts, apps/api/src/lib/vpn/peer-cache.ts, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs, apps/web/src/pages/vpn.tsx e apps/web/src/i18n/messages/en.json. Nenhum dispositivo foi adicionado ou removido para este guia.",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "dispositivos da VPN",
    "limite de dispositivos",
    "remover dispositivo",
    "celular perdido VPN",
    "5 dispositivos"
  ],
  "sourceRevision": 1,
  "sourceHash": "347964e490f9d4f7072181009921f66955c14157aaf45c84be9892a4e902200e"
}
---
Cada celular, tablet ou computador que você conecta se torna um dispositivo da VPN na sua conta. Você pode ter até 5. Um dispositivo é adicionado automaticamente na primeira vez que você conecta por um app do dosya VPN.

## Onde ver seus dispositivos

- **Em um app:** abra **Settings** e role até **Devices**. O título mostra quantos você tem, por exemplo **Devices · 2 of 5**.
- **Na web:** entre em [app.dosya.dev](https://app.dosya.dev), abra **VPN** na barra lateral e encontre **Your devices**.

Cada linha mostra o nome do dispositivo e quando ele conectou pela última vez: **Active now**, um tempo como **3 hours ago** ou **Not connected yet**. O app marca o que está nas suas mãos como este dispositivo.

## Etapas: remover o dispositivo que você está usando

1. Abra **Settings** no app dosya VPN.
2. Selecione **Remove this device**.
3. No aviso **Are you sure?**, selecione **Remove**.

A VPN desconecta e este dispositivo deixa de contar para seu limite. Você não sai da conta, e pressionar **Connect** depois adiciona o dispositivo de novo com uma chave nova.

## Etapas: remover um dispositivo que não está mais com você

Use estas etapas para um celular perdido ou um computador antigo.

1. Entre no app web e abra **VPN**.
2. Em **Your devices**, selecione **Remove** ao lado do dispositivo.
3. Confirme no aviso **Are you sure?**.

O dispositivo para de conectar em até 2 minutos, mesmo que esteja conectado naquele momento. Se ele foi configurado com perfis do WireGuard, esses perfis param de funcionar de vez.

Se o dispositivo foi perdido ou roubado, encerre também a sessão dele. Siga o [guia de sessões](/account/sessions) para sair da sua conta do dosya nesse dispositivo.

## Resultado esperado

O dispositivo removido some da lista, e a contagem no título **Devices** diminui em um.

## Quando você atinge o limite

A tentativa de adicionar um sexto dispositivo falha com a mensagem **You can have up to 5 devices. Remove one to add another.** Remova um que você não usa mais e conecte outra vez no novo dispositivo.

O limite conta os dispositivos da conta, não as conexões em uso. Cinco celulares e computadores podem estar configurados, e os cinco podem ficar conectados ao mesmo tempo.

## Desinstalar, sair da conta e apagar o app

- Desinstalar o dosya VPN no Windows remove esse PC da sua lista.
- Sair da conta não remove o dispositivo. Ele continua na lista até você removê-lo.
- Apagar o app em um celular também não remove o dispositivo. Remova-o pela web depois.

## Se a adição de um dispositivo for recusada

**You've added a lot of devices recently. Please try again later.** aparece quando dispositivos foram adicionados e removidos muitas vezes em um mês. Isso protege as contas contra o compartilhamento em larga escala. Espere alguns dias ou [contate o suporte](/troubleshooting/contact-support) se você tiver uma necessidade real, como substituir vários dispositivos de uma vez.

## Guias relacionados

- [Usar o dosya VPN com o app WireGuard ou um roteador](/vpn/wireguard-profiles)
- [Conferir sessões ativas](/account/sessions)
- [Sua cota mensal de dados da VPN](/vpn/monthly-data-allowance)
