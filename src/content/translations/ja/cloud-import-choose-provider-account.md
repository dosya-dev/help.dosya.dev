---
{
  "articleId": "hc-cloud-import-choose-provider-account",
  "locale": "ja",
  "revision": 1,
  "title": "正しいクラウドサービスのアカウントを選択する",
  "summary": "接続済みのサービスのアカウントをメールアドレスで特定し、以前の選択状態を引き継がずにアカウントを切り替え、インポート開始前に目的のインポート元を確認します。",
  "category": "integrations",
  "articleSlug": "cloud-import-choose-provider-account",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/connected-accounts-card.tsx、apps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/web/src/api/cloud-import.ts、apps/api/src/pages/api/cloud/accounts/index.tsを照合してローカルでコードを確認しました。「正しいクラウドサービスのアカウントを選択する」の本番動作は実行しておらず、この改訂は公開待ちです。2026-10-22にapps/web/src/pages/integrations/google.tsx、apps/web/src/pages/integrations/onedrive.tsx、apps/web/src/pages/integrations/dropbox.tsx、apps/web/src/components/cloud-import/connected-accounts-card.tsxを照合し、インポート操作のラベルを限定的に再確認しました。サービスのページではサービス固有のインポートラベルを使用し、アカウント行ではImportを使用します。記事全体のlastReviewed日は変更していません。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "クラウドインポート アカウント選択",
    "クラウドインポートのサービス操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "c85a235d2f45d78181b51de580f78fa9146a2bbe942fbdcfbb9fc248f68ff8ce"
}
---
dosyaは接続されたGoogle Drive、OneDrive、Dropboxの各アカウントを別々の行に保存します。同じサービスに複数のアカウントが接続されている場合にのみ、選択画面にメールアドレスの選択欄が表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" alt="正しいクラウドサービスのアカウントを選択する4段階の手順図。Connected accountsで目的のサービスのメールアドレスを確認します。選択画面のアカウント選択欄で同じメールアドレスを選びます。切り替え後にHomeに戻り、以前の選択が消えたことを確認します。インポートを開始し、通知に確認したメールアドレスが表示されることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は「接続済みアカウントを確認し、目的のサービスのメールアドレスを照合する」から始まり、「インポートを開始し、通知に確認したメールアドレスが表示されることを確認する」で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 手順

1. サービスの設定ページを開いて**接続済みのアカウント**を確認してください。各行にサービスのメールアドレスと接続してからの経過時間が表示されます。
2. 目的の行に**インポート**ボタンがある場合は、それを選択してください。選択画面でその行のアカウントIDがあらかじめ選択されます。
3. アカウント行の**インポート**ボタンではなく、サービスページの共通のインポートボタンを使った場合は、選択画面のアカウント選択欄で該当するメールアドレスを選んでください。
4. 切り替え後、パンくずリストが**ホーム**に戻り、一覧が再読み込みされ、別のアカウントのフォルダーIDを引き継がずに選択件数がリセットされたことを確認してください。
5. 選択したクラウドサービスのアカウントで、見覚えのあるフォルダー名またはファイル名を1つ確認し、必要なインポート対象のルートだけを選択してください。
6. **インポート**を選択し、**インポートを開始しました。**の通知に**から**と、先ほど確認したメールアドレスが表示されることを確認してください。

サービスから提供されたアカウント名も保存されますが、現在の選択画面では`account_email`を使用します。アカウントの特定にはこのメールアドレスを使ってください。アカウントはワークスペース単位ではなくユーザー単位で管理され、インポート先はdosyaで使用中のワークスペースです。アカウントを切り替えると、それまでのパンくずリストと選択は消去されます。

## 結果

開始通知と進行状況カードのインポート元メールアドレスが、連携ページで選択したアカウントと一致します。サービス側に表示される名前はそのアカウントのもので、切り替え前の別の接続済みアカウントの選択は残りません。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [サービスのファイルを参照する](/integrations/cloud-import-browse-provider)
