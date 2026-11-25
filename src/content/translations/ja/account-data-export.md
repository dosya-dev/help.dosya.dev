---
{
  "articleId": "hc-account-data-export",
  "locale": "ja",
  "revision": 1,
  "title": "アカウントデータのエクスポートをリクエスト",
  "summary": "本人確認を行ってアカウントデータのコピーをリクエストし、7日以内にレポートとZIPの各パートをダウンロードします。コード、アーカイブ、保持期間、再試行の制限を確認してください。",
  "category": "account",
  "articleSlug": "account-data-export",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/account/privacy-section.tsx、apps/web/src/lib/data-rights.ts、apps/api/src/pages/api/me/data/index.ts、apps/api/src/pages/api/me/data/verify.ts、apps/api/src/lib/account/export/constants.tsとローカルで照合しました。本番環境のUIは操作していません。",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "アカウントデータのエクスポート",
    "アカウントのプライバシーとアクセス",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "8b36e26367ecb04636699785d4f2bc355a988a52ad829717934434e049a5b0bd"
}
---
ブラウザでサインインした状態で**プロフィール → プライバシー → データのコピーを取得**を開いてください。APIキーでは、このアカウント単位のリクエストを閲覧または開始できません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/account-data-export-workflow-map-2026-10-14.webp" alt="Request it、6桁のコードの確認、エクスポートの準備、7日間有効なレポートとZIPのダウンロードを示すプライバシー設定画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Privacyでは、Request itからConfirmを経て、7日後に期限が切れるレポート、マニフェスト、番号付きアーカイブへと進みます。<a class="workflow-map-full" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **リクエスト**を選択してください。dosyaは回答期限が30日のアクセスリクエストを記録し、6桁の確認コードをメールで送信します。
2. **コードをメールで送信しました。**にコードを入力し、**確認**を選択してください。コードの有効期間は15分です。再送信は60秒に1回までで、5回間違えるとそのコードは無効になります。
3. **Your code was accepted and we are putting your copy together**と表示されている間は、ページを開いたままにしてください。作成が15分間進まない場合は失敗と判定され、**再試行**を利用できるようになります。
4. 表示された読みやすい形式のレポート、マニフェスト、番号付きZIPアーカイブをすべてダウンロードしてください。これらのダウンロードは作成から7日後に期限が切れます。
5. 1時間以内に再度リクエストした場合、dosyaはアカウントを再走査せず、現在の同じコピーを返します。

レポートには、アカウントとワークスペースの記録、および構造化されたJSON/CSVが含まれます。アーカイブには、ダウンロード権限が許す場合に、アップロードしたファイルが含まれます。アーカイブの作成計画はファイル50,000件で打ち切られ、5,000項目または4 GiBごとにパートが分割されます。最近のアクティビティ記録は最大10,000件保持されます。一部が省略された提供は未完了のままとなり、残りの提供内容が説明されます。


<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="個人データのリクエストに使うサインイン中のアカウントを確認するための、プロフィールの識別情報欄。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>完成したエクスポートは認証済みのそのアカウントに属するため、コピーをリクエストする前にプロフィールのメールアドレスを確認してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作結果

Privacyパネルにリクエストと回答期限が記録されます。回答が完了すると、有効期限までレポートと利用可能なすべてのアーカイブパートにアクセスできます。コピーをリクエストしても、ファイル、設定、セッションは変更されません。

ページに**That code is not correct**と表示された場合は、5回目の入力を間違える前に現在のコードを再入力してください。**That code has expired. Request a new one.**と表示された場合は、カウントダウン後に**コードを送信**を使用してください。エクスポートの期限が切れた場合も、表示されたリクエスト記録を残してください。ダウンロードリンクは消えますが、法的な記録は残ります。

## 関連ガイド

- [有効なセッションを確認する](/account/sessions)
- [アカウントを削除する](/account/delete-account)
