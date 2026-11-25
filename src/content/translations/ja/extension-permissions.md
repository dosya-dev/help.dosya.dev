---
{
  "articleId": "hc-extension-permissions",
  "locale": "ja",
  "revision": 1,
  "title": "Save to dosyaのブラウザ権限について",
  "summary": "許可するアクセスを決める前に、拡張機能のアカウントアクセス、組み込みのブラウザ権限、サイトごとの画像権限の確認画面を確認します。",
  "category": "extension",
  "articleSlug": "extension-permissions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/extension/wxt.config.ts、src/lib/manifest-hooks.ts、permissions.ts、popup/components/PermissionBanner.tsx、apps/web/src/pages/connect/extension.tsxを参照し、インストール時の権限、オリジンごとの任意のアクセス、同意の範囲を確認しました。ローカルリポジトリの情報のみで、本番環境へのリクエストは行っていません。2026-10-23の限定的なコード確認では、apps/extension/src/entrypoints/popup/components/PermissionBanner.tsxが表示中のパターンの配列全体をapps/extension/src/lib/permissions.tsのrequestOriginsに渡すことを確認しました。Allowは表示中のすべてのオリジンをまとめてリクエストし、Not nowは保存された一覧全体を削除します。本番環境での権限リクエストは行っていません。2026-10-23の限定的な目視確認では、既存のextension-permissions-workflow-map-2026-10-14.webpを確認し、代替テキストとキャプションのみを実際の管理画面、サイトアクセス、機能との対応、保存結果の4つのパネルに合わせました。画像は変更していません。",
  "related": [
    "hc-extension-connect",
    "hc-extension-page-permission-denied",
    "hc-sessions"
  ],
  "keywords": [
    "Save to dosya 権限",
    "ブラウザ拡張機能 サイトアクセス",
    "activeTab 権限",
    "任意のホスト権限",
    "拡張機能 プライバシー"
  ],
  "sourceRevision": 8,
  "sourceHash": "18ccde29c00dbf690f52f6256c3d91d535108e3e7677211d49c60ae3de5329fb"
}
---
Save to dosyaは3種類の異なるアクセスを使います。拡張機能に必要なブラウザの機能、dosyaで付与するアカウントへの同意、サイトが保存をブロックした場合に画像ホストへアクセスするための任意の権限です。1つを承認しても他の2つが自動的に許可されることはないため、それぞれ確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" alt="ブラウザの拡張機能管理画面を開き、有効化前にサイトアクセスと要求された権限を確認し、使用するキャプチャー機能と権限を照合し、画面を開き直して保存された設定を確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ブラウザの拡張機能管理画面を開き、有効化する前にサイトアクセスと要求された権限を確認してください。使う予定のキャプチャー機能と権限を照合し、画面を開き直して保存結果を確認してください。<a class="workflow-map-full" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 公開済み拡張機能のブラウザ機能

マニフェストは、製品の特定の機能のために次の権限をリクエストします。

| ブラウザ権限 | Save to dosyaでの用途 |
| --- | --- |
| **activeTab**と**scripting** | アクティブなタブで拡張機能を実行した後、選択した文章の読み取りや表示領域のキャプチャーを行います。 |
| **contextMenus** | 画像、選択したテキスト、表示中のスクリーンショットを保存するコマンドを追加します。 |
| **storage**と**unlimitedStorage** | 認可情報、保存場所の設定、キャプチャーしたデータ、再試行キューをブラウザに保持します。 |
| **identity** | ブラウザがこのAPIに対応している場合に、保護されたdosyaの認可の受け渡しを完了します。 |
| **notifications** | 拡張機能の通知に対応するプラットフォームで、保存の完了や失敗を通知します。 |
| **alarms** | キュー内のアップロードを毎分確認し、毎時クリーンアップを行います。 |
| **offscreen** | Chromiumではポップアップを離れてもアップロードを続行します。Firefoxではバックグラウンドで直接アップロードし、Safariでは対応する代替手段を使います。 |

必要なネットワークオリジンは`https://api.dosya.dev/*`と`https://app.dosya.dev/*`です。ストア配布版では、インストール時のホスト権限からウェブサイト全体へのアクセスが除かれています。その他の`http`または`https`オリジンへのアクセスは任意で、画像を他の方法で取得できない場合に該当するホストに対してのみリクエストされます。

Firefox版にはFirefox 140以降が必要です。拡張機能はセッショントークンを保持し、保存するよう選択したページのコンテンツだけをアップロードするため、Firefoxのストアでの開示には認証情報とウェブサイトのコンテンツが記載されています。

## アカウントへの同意で許可される操作

**Sign in with dosya**を選択すると、**[browser]の「dosyaに保存」に接続**というタイトルのアカウントページが開きます。その**許可**ボタンにより、次の操作が可能なブラウザ拡張機能のセッションが発行されます。

- アクセスできるフォルダーへのファイルの保存
- ワークスペースのロールで許可されている場合のフォルダー作成
- 拡張機能で保存したファイルの共有リンクの作成

この範囲が限定された接続では、ファイルの削除、名前変更、移動はできません。アカウント設定の変更、チームメンバーの管理、請求の操作もできません。このインストールから接続する必要がなくなった場合は、後で**プロフィール → セッション**からブラウザセッションを無効化してください。

## サイト固有の確認画面が表示される場合

選択したテキストの保存と表示領域のスクリーンショットの撮影には、クリックまたはショートカットによって付与されるアクティブなタブへの権限を使います。すべてのウェブサイトへの常時アクセスは必要ありません。

画像は、それを表示するページとは別のオリジンに置かれている場合があります。バックグラウンドでのリクエストと現在のページを使う代替手段の両方がブロックされると、失敗した行は保持されます。ポップアップには保存されたブロック済み画像ホストがすべてカンマ区切りで次のメッセージに表示されます。

> 表示されるメッセージ：A site blocked saving an image. Allow dosya to read images from [hosts]?

**Allow**を選択する前に、表示されたすべてのホストを確認してください。この操作は、現在表示されているすべてのHTTP(S)オリジンパターンを1回のブラウザ権限リクエストでまとめて要求し、画像のオリジンが承認済みの一覧と一致するブロックされた行を自動的に再試行します。**Not now**は保存された一覧全体を閉じ、該当する行を失敗したままにして、後で手動で再試行できるようにします。表示されたオリジンへのアクセスを許可しても、無関係なドメインへのアクセスは許可されません。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="接続済みの拡張機能のポップアップ。スクリーンショットと選択範囲のボタンはアクティブなタブへのアクセスを使い、画像の保存は右クリックの案内から始まります。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>ポップアップの2つの操作は、アクティブなタブで動作します。画像のコマンドは別で、限定された範囲のホスト権限をリクエストする場合があります。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順：現在のアクセスを確認する

1. ブラウザの拡張機能管理ページを開き、**Save to dosya**を選択してください。
2. 権限またはサイトアクセスのセクションを確認してください。ブラウザによって表現は異なりますが、手動で許可したウェブサイトはすべて、心当たりのある画像ホストに対応している必要があります。
3. 必須のdosyaサービスの2つのオリジンと、任意のウェブサイトのオリジンを比較してください。
4. dosyaで**プロフィール → セッション**を開き、拡張機能のセッションがこのブラウザのインストールに属していることを確認してください。

任意のサイトへのアクセスが不要になったら、権限を外してください。後でそのホストの画像を保存すると再び失敗し、新たに**Allow**を選択できる場合があります。dosyaサービスの2つのオリジンを外すとサインインとアップロードができなくなり、ブラウザで再び許可するまで再接続もできません。

## 想定される結果

ブラウザはdosyaのアプリとAPIのオリジンへのアクセスを保持し、それ以外に許可されたオリジンには画像保存という明確な用途があります。アカウントセッションは引き続き保存、フォルダー作成、単一ファイルの共有に限定されます。

## 権限に関する問題の対処

**ファイルの保存にはapi.dosya.devへのアクセス権限が必要だとポップアップに表示される場合**は、ブラウザの確認画面でdosyaの両方の公式オリジンを許可し、もう一度**Sign in with dosya**を押してください。

**キャプチャー時にThis page cannot be capturedと表示される場合**は、通常のウェブサイトのタブを使ってください。ブラウザ設定、拡張機能ストアのページ、内部URL、一部の保護されたドキュメントでは、拡張機能のスクリプトの挿入や表示中のタブのキャプチャーが許可されません。

**Allowを選択した後に画像のバナーが再表示される場合**は、表示されたホストが引き続き画像を提供していることと、ブラウザにサイト権限が記録されていることを確認してください。ページが別のCDNホストから画像を読み込む場合があるため、取得元が変わると別途判断が必要になることがあります。

**ファイルはdosyaに届くがフォルダーを作成できない場合**は、ブラウザのアクセスは機能していますが、ワークスペースのロールに**フォルダーを作成**権限がありません。管理者にフォルダーの作成またはロールの調整を依頼してください。

## 関連ガイド

- [Save to dosyaをインストールして接続する](/extension/install-and-connect)
- [ページへの権限が拒否された場合の対処](/extension/extension-page-permission-denied)
- [有効なセッションを確認する](/account/sessions)
