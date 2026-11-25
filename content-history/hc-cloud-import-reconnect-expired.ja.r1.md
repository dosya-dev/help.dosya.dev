---
{
  "articleId": "hc-cloud-import-reconnect-expired",
  "locale": "ja",
  "revision": 1,
  "title": "期限切れのクラウドインポートアカウントを再接続する",
  "summary": "リモートサービスに拒否されたプロバイダー接続を復旧します。OAuth認証をやり直し、同じアカウントで再び参照できることを確認します。",
  "category": "integrations",
  "articleSlug": "cloud-import-reconnect-expired",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/use-cloud-browser.ts、apps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/api/src/pages/api/cloud/browse.ts、apps/api/src/lib/cloud-import/tokens.ts、apps/api/src/pages/api/cloud/callback/[provider].tsを基にローカルで原文を確認しました。この記事の本番環境での動作は検証しておらず、この改訂は公開待ちです。2026-10-22にapps/web/src/pages/integrations/google.tsx、apps/web/src/pages/integrations/onedrive.tsx、apps/web/src/pages/integrations/dropbox.tsxを基にインポート操作のラベルを限定的に再確認しました。プロバイダーのページにはそれぞれ専用のインポートラベルが使われます。記事全体の最終確認日は変更していません。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "クラウドインポート 期限切れ 再接続",
    "クラウドインポートの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "fd35f3d0f0d9c53b7f27e612cfa9e2f6ae891c4defe892f47873d7f62ae3b3d0"
}
---
dosyaが再接続の状態を表示するのは、参照時に`RECONNECT_REQUIRED`を伴う401応答を受け取った場合だけです。通常のプロバイダーのレート制限では時間を置いた自動再試行が表示され、一時的な一覧取得エラーでは**再試行**が表示されます。どちらの場合もOAuthは必要ありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" alt="期限切れのクラウドインポートアカウントを再接続する4段階の手順図。再接続が必要というメッセージを確認し、Reconnectを選んでプロバイダーの認証をやり直します。Connected accountsに同じメールアドレスが1回だけ表示されることを確認し、既知の項目を参照して更新されたトークンが一連の操作で機能することを確かめます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図はインポート前に再接続が必要というメッセージの確認から始まり、既知の項目を参照して更新されたトークンが一連の操作で機能することの確認で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. プロバイダーのページにある専用のインポートボタンで選択画面を開き、正確なメッセージ**インポートするには、このアカウントを再接続する必要があります。**を確認してください。
2. **再接続**を選択してください。新規接続と同じ署名付きOAuthフローが始まります。
3. クラウドプロバイダーで、期限切れのdosyaアカウント行と同じメールアドレスを選び、読み取りアクセスを許可してください。
4. プロバイダーのページに戻り、コールバックだけで成功したと判断せず、**接続済みのアカウント**にそのメールアドレスが1回表示されていることを確認してください。
5. その行の**インポート**を選び、再接続の警告なしに**ホーム**の一覧が読み込まれるのを待ってください。
6. 既知のリモート項目を1件参照し、選択画面をキャンセルするか少量をインポートして、更新されたトークンが一連の操作で機能することを確認してください。

アカウントの保存では、プロバイダーの不変のIDを基に、更新されたアクセストークンとリフレッシュトークンを含む情報を挿入または更新します。そのため、同じプロバイダーアカウントの再接続では、意図的に重複を作成するのではなく既存の行を更新します。別のプロバイダーIDでは、別の接続済みアカウント行が作成されます。

## 期待される結果

選択画面に再認証したアカウントのルートが表示され、**再接続**は表示されなくなります。接続済みアカウントのメールアドレスは意図したアドレスのままで、参照またはテストインポートが成功します。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [インポートを確認する](/integrations/import-progress)
