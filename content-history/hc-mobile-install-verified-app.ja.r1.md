---
{
  "articleId": "hc-mobile-install-verified-app",
  "locale": "ja",
  "revision": 1,
  "title": "確認済みのdosyaモバイルアプリをインストール",
  "summary": "管理されているiOS、Google Play、AppGallery、直接配布のAPKからdosyaをインストールし、パッケージの識別情報を確認して署名の競合を防ぎます。",
  "category": "account",
  "articleSlug": "mobile-install-verified-app",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にsrc/pages/mobile.astro、src/lib/store-links.ts、apps/mobile/app.config.ts、apps/mobile/eas.json、apps/mobile/src/update/sideloadUpdate.tsとストアリンク・更新テストを使ってローカルでソースを確認しました。ストア、APK、本番エンドポイントは開いていません。",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイル 確認済みアプリ インストール",
    "モバイルの設定と権限の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "8bb56e3fcd1b45e4dc171aa60880edcaa25609d680ea498b9941622516e4fa4d"
}
---
名前が似ているアプリや再パッケージされたアプリを避けるため、管理されているdosyaモバイルページを使用してください。ストアの画像やバージョン番号が変わっても、公式の識別子は固定されています。

<figure class="help-screenshot"><a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp" alt="dosyaが管理するストアの識別子またはチェックサム付きAndroid APKを使った、確認済みのモバイルアプリのインストール経路。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>インストール前にプラットフォームの識別子を照合し、Androidでは1つの署名チャネルを使い続けてください。<a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 手順

1. インストールする端末で`https://dosya.dev/mobile/`を開きます。
2. iPhoneまたはiPadではApp Storeボタンを選び、掲載ID **6796702157**、iOSバンドルID `dev.dosya.app`、表示される製品名**Dosya: Cloud Backup & Storage**を確認します。対応する最低バージョンは**iOS 15.1**です。
3. Google PlayからAndroid版を入手する場合はパッケージ`dev.dosya`を確認します。Huaweiの端末では管理されているAppGalleryリンクから掲載`C119259287`を開けます。Androidは**7.0**以降に対応しています。
4. Androidの直接配布版はdosyaのページで**Download .apk**を選びます。表示されたSHA-256をmacOS/Linuxでは`shasum -a 256 <file>`、Windowsでは`certutil -hashfile <file> SHA256`の結果と比較します。
5. ダウンロードしたファイルを開き、Androidに求められたらChromeまたはFilesにその提供元からのインストールを許可して戻り、**インストール**を選びます。Play Protectがファイルをスキャンする場合があります。
6. dosyaを起動し、サインイン後に**設定**を開きます。フッターの**バージョン**の値はインストール済みのバイナリから取得されます。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="管理されているiPhoneとAndroidのインストール方法を示すdosyaモバイルページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>公式ページではストア版と直接署名されたAndroid APKが分けて表示されています。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

Google Play版と直接配布のAPK版では署名証明書が異なります。Androidでは一方を他方に上書きインストールできず、**App not installed**または`INSTALL_FAILED_UPDATE_INCOMPATIBLE`が表示されることがあります。チャネルを切り替えるには先にアンインストールする必要があり、端末内のトークン、キャッシュ、待機中の処理、バックアップ設定が削除されます。クラウドのファイルはアカウントに残ります。

直接配布のAPK版は、dosya APIで新しいAndroid `versionCode`を確認します。リクエストのタイムアウトは**8秒**です。確定した結果は**6時間**キャッシュされます。新しい版がある場合、設定に**Version X is available**と表示され、ダウンロードページが開きます。アプリがAPKをダウンロードしたり、利用者に知らせずインストールしたりすることはありません。ストア版ではこの直接配布チャネルの確認は行われません。

## 実行後の状態

インストールされたアプリはdosya.devとして表示され、サインアウト状態のウェルカム画面または認証画面が開きます。設定には実行中のバージョンが表示されます。インストール自体ではサインイン、写真へのアクセス要求、クラウドストレージの変更は行われません。

## トラブルシューティング

**チェックサムが一致しない場合** APKを削除し、管理されているページから再度ダウンロードしてください。SHA-256が一致しないファイルはインストールしないでください。

**ストアに端末が非対応と表示される場合** 最低OSバージョンのiOS 15.1以降またはAndroid 7.0以降を確認してください。このリポジトリには対応するiPhone向け直接配布パッケージはありません。

**Androidで現在のアプリを置き換えられない場合** 配布チャネルを1つに統一してください。アップロードを完了し、署名の異なる既存アプリをアンインストールしてからPlayまたは直接配布ページからインストールし、端末を再設定してください。

## 関連ガイド

- [モバイルアプリのインストールガイド](/account/mobile-install)
- [確認済みのインストール後に権限を設定する](/account/mobile-permissions)
