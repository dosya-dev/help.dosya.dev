---
{
  "articleId": "hc-mobile-grant-photo-access",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルバックアップに写真へのアクセスを許可する",
  "summary": "モバイルバックアップに写真ライブラリ全体または選択した写真へのアクセスを許可し、各範囲で見える内容を確認して、OS設定の変更後にdosyaを更新します。",
  "category": "account",
  "articleSlug": "mobile-grant-photo-access",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/onboarding/steps/PhotoAccessStep.tsx、apps/mobile/src/onboarding/permissions.ts、apps/mobile/src/backup/scanner.ts、apps/mobile/app/(tabs)/backup.tsxと権限・スキャナーテストを使ってローカルで確認しました。端末のライブラリや本番バックアップは開いていません。",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイル 写真アクセス 許可",
    "モバイルの設定と権限の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae7f17991cc3ee188a5012408387f7518f30c1bd0a03bb3094e5849c484e13fd"
}
---
写真へのアクセス権限によって、dosyaがバックアップ対象として検出できる端末内の写真や動画が決まります。アクセスを許可しただけでは何もアップロードされません。端末から送信されるものは、バックアップの実行と保存先の設定によって決まります。

<figure class="help-screenshot"><a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp" alt="フルアクセス、選択範囲へのアクセス、拒否、更新後のバックアップ画面を区別する写真ライブラリの権限設定の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>権限によってdosyaがスキャンできる端末内のメディアが決まります。権限の付与だけではアップロードは始まりません。<a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 手順

1. 初回設定中に**写真のバックアップをオンにする**を読み、**続行**を選択します。この操作で実際のiOSまたはAndroidの権限ダイアログが開きます。説明画面が表示されただけでは、dosyaは写真へのアクセスを要求しません。
2. 対象となるすべての写真と動画を含める場合はフルアクセスを選びます。手動で選んだメディアだけをdosyaに表示する場合は、選択した写真へのアクセスまたは制限付きアクセスを選びます。
3. バックアップの設定を完了するか、後で**バックアップ**タブを開きます。拒否した場合は**写真へのアクセスを許可**が表示され、フル解像度のオリジナルには権限が必要だと説明されます。
4. バックアップページに**写真へのアクセスが制限されています**が表示された場合は選択して端末の設定を開きます。そこで許可する選択範囲を広げるか、変更します。
5. **バックアップ**に戻ります。画面がフォーカスされるたびに許可と制限の状態が再確認され、現在の写真・動画、フォルダー、日付のフィルターに基づいてライブラリの件数が再計算されます。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="iOSとAndroidの写真ライブラリのバックアップ権限に関するdosyaモバイルの対応状況。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>対応する両方のモバイルプラットフォームで、メディア全体または選択したメディアへのアクセスを許可できます。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

新しいiOSでは部分的なアクセスを**制限あり**と呼び、Android 14では**Select photos**が表示されます。ライブラリモジュールはどちらも制限付きアクセスとして扱います。スキャンは新しい順に**100件のアセット**をまとめて要求します。データ本体を取得する前にIDとメタデータを読み取り、アクセスできないiCloudや制限対象の項目は読み取り不可としてスキップするため、後の実行で再試行できます。

アクセスを変更してもクラウドストレージから何かが削除されることはありません。権限を外すと以後のスキャンが停止し、対象範囲の合計を表示できなくなる場合があります。アップロード済みのオリジナルは、保存先のワークスペースで削除しない限り残ります。

## 実行後の状態

バックアップ画面に**写真へのアクセスを許可**が表示されなくなります。フルアクセスでは許可されたライブラリ全体を数えられます。制限付きアクセスでも利用できますが、**選択した写真のみバックアップされます。タップして設定でフルアクセスを許可します。**が表示されます。

## トラブルシューティング

**システムダイアログが再表示されない場合** iOSとAndroidでは確認画面が一度しか表示されないことがあります。端末のdosya.devのアプリ設定を開き、写真または写真と動画の設定を変更してください。

**許可したメディアの一部で引き続き失敗する場合** iCloudのオリジナルをダウンロードできない、端末内のURIを読み取れない、またはファイルのサイズが0バイトと報告される場合があります。Androidは**1.5秒**待ってからサイズが0のアセットをもう一度確認します。解決しない項目は後の実行に残ります。

**権限の許可後に何も選択されていない場合** **バックアップ対象を選択**を確認してください。含めるモードのフォルダーフィルターでフォルダーが選ばれていない状態は、空の選択として有効です。実行時にメディアを見つけるには1件以上のフォルダーが必要です。

## 関連ガイド

- [写真のバックアップに対応したビルドをインストールする](/account/mobile-install)
- [モバイルの各権限を比較する](/account/mobile-permissions)
