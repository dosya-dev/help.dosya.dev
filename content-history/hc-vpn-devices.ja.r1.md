---
{
  "articleId": "hc-vpn-devices",
  "locale": "ja",
  "revision": 1,
  "title": "VPNデバイスを追加、確認、削除する",
  "summary": "dosya VPNを使っているデバイスを確認して5台の上限内に収める方法と、使わなくなったスマートフォンやコンピューターを削除し、あとでもう一度追加する方法を説明します。",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/api/src/lib/vpn/devices.ts、apps/api/src/pages/api/vpn/devices/index.ts、apps/api/src/lib/vpn/peer-cache.ts、apps/vpn-apple/App/Shared/SettingsView.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt、apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs、apps/web/src/pages/vpn.tsx、apps/web/src/i18n/messages/en.jsonと照合してローカルで確認しました。このガイドのために、デバイスの追加や削除は行っていません。",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "VPNデバイス",
    "デバイスの上限",
    "デバイスを削除",
    "スマートフォン紛失 VPN",
    "5台のデバイス"
  ],
  "sourceRevision": 1,
  "sourceHash": "347964e490f9d4f7072181009921f66955c14157aaf45c84be9892a4e902200e"
}
---
接続したスマートフォン、タブレット、コンピューターは、それぞれアカウントのVPNデバイスになります。5台まで登録できます。デバイスは、dosya VPNアプリから初めて接続したときに自動で追加されます。

## デバイスを確認できる場所

- **アプリの場合：** **Settings**（設定）を開き、**Devices**までスクロールします。見出しに、**Devices · 2 of 5**のように現在の台数が表示されます。
- **Webの場合：** [app.dosya.dev](https://app.dosya.dev)でサインインし、サイドバーの**VPN**を開いて、**Your devices**を確認します。

各行には、デバイス名と、最後に接続したのがいつかが表示されます。**Active now**、**3 hours ago**のような経過時間、または**Not connected yet**のいずれかです。アプリでは、使用中のデバイスに、このデバイスであることを示す表示が付きます。

## 手順：使用中のデバイスを削除する

1. dosya VPNアプリで**Settings**を開きます。
2. **Remove this device**を選択します。
3. **Are you sure?** という確認が表示されたら、**Remove**を選択します。

VPNが切断され、このデバイスは上限の台数に含まれなくなります。サインインした状態は維持され、あとで**Connect**を押すと、新しい鍵でもう一度追加されます。

## 手順：手元にないデバイスを削除する

紛失したスマートフォンや古いコンピューターには、この方法を使います。

1. Webアプリにサインインし、**VPN**を開きます。
2. **Your devices**で、デバイスの横にある**Remove**を選択します。
3. **Are you sure?** という確認が表示されたら、確定します。

そのデバイスは、その時点で接続中であっても、2分以内に接続できなくなります。WireGuardプロファイルで設定していた場合、そのプロファイルは二度と使えなくなります。

デバイスを紛失した場合や盗まれた場合は、そのデバイスでのサインインも終了してください。[セッションのガイド](/account/sessions)に従って、そのデバイスをdosyaアカウントからサインアウトさせます。

## 期待される結果

削除したデバイスがリストから消え、**Devices**の見出しの台数が1台減ります。

## 上限に達した場合

5台を超えてデバイスを追加しようとすると失敗し、**You can have up to 5 devices. Remove one to add another.** と表示されます。使わなくなったデバイスを削除してから、新しいデバイスでもう一度接続してください。

上限の対象は、使用中の接続の数ではなく、アカウントに登録されたデバイスの数です。スマートフォンやコンピューターを5台設定でき、その5台すべてを同時に接続できます。

## アンインストール、サインアウト、アプリの削除

- Windowsでdosya VPNをアンインストールすると、そのPCがリストから削除されます。
- サインアウトしてもデバイスは削除されません。自分で削除するまでリストに残ります。
- スマートフォンでアプリを削除しても、デバイスは削除されません。あとでWebから削除してください。

## デバイスの追加が拒否された場合

**You've added a lot of devices recently. Please try again later.** は、ひと月のうちにデバイスの追加と削除が何度も繰り返されたときに表示されます。これは、アカウントが多くの人で共有されるのを防ぐための仕組みです。数日待ってください。複数のデバイスを一度に入れ替える場合など、正当な理由があるときは[サポートに連絡](/troubleshooting/contact-support)してください。

## 関連ガイド

- [WireGuardアプリまたはルーターでdosya VPNを使う](/vpn/wireguard-profiles)
- [アクティブなセッションを確認する](/account/sessions)
- [月間のVPNデータ容量](/vpn/monthly-data-allowance)
