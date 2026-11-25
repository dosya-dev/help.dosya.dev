---
{
  "articleId": "hc-mobile-install",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaモバイルアプリをインストール",
  "summary": "iOS 15.1以降またはAndroid 7.0以降の端末に、公式ストアまたは対応するAndroid APKからdosyaをインストールし、サインイン前にビルドを確認します。",
  "category": "account",
  "articleSlug": "mobile-install",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にsrc/pages/mobile.astro、src/lib/store-links.ts、apps/mobile/app.config.ts、apps/mobile/eas.json、apps/mobile/src/lib/appVersion.tsとストアリンクのテストを使ってソースを確認しました。実機への再度のインストールや、公開ストアまたは本番ダウンロードへのリクエストは行っていません。",
  "related": [
    "hc-choose-app",
    "hc-mobile-signin",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "dosyaモバイルアプリのインストール",
    "iPhoneクラウドストレージアプリ",
    "Androidファイルバックアップアプリ",
    "dosya APKダウンロード",
    "Google Playクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab579627befd8b36fdbebcde601d29384a0df1cca390db7aef952ebd89008d65"
}
---
dosyaモバイルは**iOS 15.1以降**と**Android 7.0以降**に対応しています。iPhoneアプリはApp Storeで配布されています。AndroidではGoogle Play、Huawei AppGallery、またはdosyaがリンクする最新の直接配布APKからインストールできます。

名前で検索せず、`https://dosya.dev/mobile/`のボタンを使ってください。管理されているリンク先では、iPhoneの掲載ページはApp Store ID `6796702157`、Androidのストアパッケージは`dev.dosya`で、直接配布ビルドはdosya APIが提供する最新ファイルです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-install-workflow-map-2026-10-14.webp" alt="公式のモバイル入手先の選択、互換性の確認、dosyaの起動までの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>管理されているモバイルページからプラットフォームごとの入手方法を選び、インストールしたビルドを設定で確認します。<a class="workflow-map-full" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

### iPhoneまたはiPad

1. `https://dosya.dev/mobile/`を開き、**iPhone**のカードを探します。
2. 端末がiOS 15.1以降であることを確認し、**App Storeからダウンロード**をタップします。
3. リンク先のApp Store IDが`6796702157`で、**Dosya: Cloud Backup & Storage**と表示されていることを確認します。
4. Appleの通常の確認手順に従ってアプリをインストールします。
5. dosyaを開きます。最初の画面にサインアウト状態のウェルカム画面または認証画面が表示されます。インストールだけでは写真ライブラリへのアクセスは要求されません。

### ストアからAndroidにインストール

1. 同じモバイルページで、パッケージ`dev.dosya`の**Google Playで入手**を使います。PlayのないHuawei端末では、AppGalleryのバッジから掲載ページ`C119259287`を利用できます。
2. Android 7.0以降であることを確認し、選んだストアからアプリをインストールします。
3. Google PlayまたはAppGalleryからインストールした場合は同じ経路を使い続けてください。そのストアから今後のdosyaのアップデートが提供されます。

### 直接配布APKからAndroidにインストール

1. dosyaのモバイルページで**Download .apk**を選択します。SHA-256値が表示されている場合は、インストール前にmacOSまたはLinuxでは`shasum -a 256 <file>`、Windowsでは`certutil -hashfile <file> SHA256`で比較します。
2. ブラウザの通知または**ファイル → ダウンロード**からAPKを開きます。
3. Androidから不明なアプリのインストールを許可するアプリを尋ねられたら、ChromeやFilesなど、ファイルを開いた提供元を許可して戻ります。
4. **インストール**をタップし、Play Protectによるパッケージのスキャンが提示されたら許可します。
5. dosyaを開き、後で**設定**でインストール済みの**バージョン**の値を確認します。この値はインストールされたバイナリから読み取られます。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhoneとAndroidの提供状況が別々のカードに表示されたdosyaモバイルダウンロードページ。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>モバイルページには、App Store、Androidストア、直接ダウンロードの選択肢が分けて表示されます。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 実行後の状態

インストールしたアプリは**dosya.dev**として開き、モバイルのサインイン画面が表示されます。ビルド番号は**設定**で確認できます。認証して操作を行うまでは、クラウドファイル、アカウントのメンバーシップ、ワークスペースの内容は変更されません。

## Androidの配布経路に関するルール

- Google Play版と直接配布APKは異なる鍵で署名されています。Androidでは一方を他方に上書きインストールできず、**App not installed**または`INSTALL_FAILED_UPDATE_INCOMPATIBLE`が表示される場合があります。
- Play版と直接配布版を切り替えるには、先に既存のアプリをアンインストールする必要があります。端末上のローカルトークン、キャッシュされたファイル、キュー内の作業、バックアップ設定は削除されます。dosyaアカウントに保存済みのファイルはクラウドストレージに残ります。
- 直接配布APKはGoogle Playから更新されません。アプリは数時間ごとに新しい直接配布ビルドを確認し、利用可能な場合は**設定**に項目を表示します。
- 設定後に直接配布版のインストール元の権限を取り消しても、dosyaはアンインストールされません。その提供元から別のAPKをインストールする際にのみ、Androidが再度許可を求めます。
- このプロジェクトではiOSの直接パッケージ配布に対応していません。Apple端末ではApp Storeの掲載ページを利用してください。

## トラブルシューティング

**ストアで端末がサポート対象外と表示される。** OSのバージョンを確認してください。公開されている要件はiOS 15.1以降とAndroid 7.0以降です。

**Androidで「App not installed」と表示される。** Play版と直接配布版を混在させている場合は、クラウドへのアップロードを完了し、現在のアプリをアンインストールしてから、選んだ経路でインストールしてください。再度サインインし、バックアップを設定する必要があります。

**ダウンロードしたAPKのチェックサムが一致しない。** ファイルを削除し、公式モバイルページから新しいコピーをダウンロードしてください。SHA-256の結果が異なるファイルはインストールしないでください。

**設定にバージョンが表示されない。** インストール済みのリリースビルドを開き直してください。アプリは推測した設定値ではなく、実行時のパッケージバージョンを読み取ります。

## 関連ガイド

- [適切なdosyaアプリを選ぶ](/account/choose-app)
- [モバイルでdosyaにサインイン](/account/mobile-sign-in)
- [モバイルの権限を管理](/account/mobile-permissions)
