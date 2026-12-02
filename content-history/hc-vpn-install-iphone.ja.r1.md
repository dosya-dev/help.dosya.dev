---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "ja",
  "revision": 1,
  "title": "iPhoneまたはiPadでdosya VPNを設定する",
  "summary": "iPhoneまたはiPadにdosya VPNをインストールし、dosyaアカウントでサインインしてVPN構成を許可し、最初の接続を行います。",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-apple/project.yml、apps/vpn-apple/App/Shared/OnboardingView.swift、apps/vpn-apple/App/Shared/SignInView.swift、apps/vpn-apple/App/Shared/PermissionView.swift、apps/vpn-apple/App/Shared/HomeView.swift、apps/vpn-apple/App/Shared/NoPlanView.swiftと照合してローカルで確認しました。このガイドのための物理デバイスでのテストは行っていません。",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "iPhone VPN",
    "iPad VPN",
    "iOSのVPN",
    "VPN構成の追加",
    "VPNのインストール"
  ],
  "sourceRevision": 1,
  "sourceHash": "f154d3532fcb280b6f2a2eede379faf5e4424d95922a4a28a3d19c6a656ca66a"
}
---
iPhoneとiPadのアプリには、iOSまたはiPadOS 16以降が必要です。設定は2分ほどで終わります。停止中のロケーションに初めて接続するときは、これに短い待ち時間が加わります。

## 始める前に

- dosyaアカウントが必要です。アプリ内で作成できます。
- VPNは、dosyaの有料プランまたはVPNサブスクリプションで利用できます。セットアップ中にアプリ内でサブスクリプションに登録できます。
- アカウントで2段階認証を使っている場合は、認証アプリを手元に用意してください。

## 手順：インストールとサインイン

1. App Storeを開いて**dosya VPN**を検索し、インストールします。[dosya VPNのページ](https://dosya.dev/vpn/)にApp Storeのページへのリンクがあります。
2. アプリを開きます。3ページの紹介画面をスワイプして進めるか、**Skip**をタップします。
3. **I already have an account**をタップし、**Continue with Google**、**Continue with Apple**、**Continue with GitHub**、**Sign in with email**のいずれかを選びます。ふだんdosyaで使っている方法を選んでください。
4. 求められた場合は、認証アプリの6桁のコードを入力して**Continue**をタップします。

サインイン後に**Get dosya VPN**が表示された場合、そのアカウントではまだVPNを利用できません。期間を選んで**Subscribe**をタップするか、Webでdosyaのプランをアップグレードしてから**Check again**をタップします。

## 手順：VPNを許可して接続する

1. **One permission, then you're set**という画面で、**Continue**をタップします。
2. iOSが、「dosya VPN」によるVPN構成の追加を許可するかどうかを確認します。**Allow**をタップし、Face ID、Touch ID、またはパスコードで承認します。この確認はすべてのVPNアプリで必要で、警告の文面はどのアプリでも同じです。
3. ホーム画面で**Location**カードを確認します。別の都市を選ぶには、カードをタップします。
4. **Connect**をタップします。

サーバーの起動中は、アプリに3つのステップとタイマーが表示されます。ステップは、選択した国、**Starting your server**、**Securing the connection**です。**Ready**と表示されているロケーションは数秒で接続されます。**about 1–2 min**と表示されているロケーションは、その程度の時間がかかります。

## 期待される結果

画面に**You're protected**と表示され、その上に**Connected**と動作中のタイマーが表示されます。下のカードには、Webサイトから見えるようになったアドレスと、通信が出ていく都市が表示されます。iOSのステータスバーまたはコントロールセンターにも**VPN**の表示が現れます。

## Don't Allowをタップした場合

VPN構成がないとアプリは接続できず、**We couldn't turn on the VPN on this device. Please try again.** と表示されます。もう一度**Connect**をタップし、iOSの確認で**Allow**を選んでください。

あとで構成を削除するには、iOSの**Settings**（設定）アプリを開き、**General → VPN & Device Management → VPN**に進んで、**dosya VPN**を削除します。アプリでサインアウトしても、構成は削除されません。

## 関連ガイド

- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)
- [第2の認証要素が使えないときにアクセスを復旧する](/account/two-factor-recovery)
