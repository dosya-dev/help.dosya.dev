---
{
  "articleId": "hc-request-remove-uploader",
  "locale": "ja",
  "revision": 2,
  "title": "アップロード担当者のファイルリクエスト招待の利用を止める",
  "summary": "今後の招待メールを止め、受信者を外した場合の影響を確認し、既存のアップロードURLを使えなくする必要がある場合はリクエストを無効化します。",
  "category": "sharing",
  "articleSlug": "request-remove-uploader",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14時点のソースの動作とローカルで照合しました。本番環境へのデプロイは確認していません。参照元：apps/web/src/pages/file-requests.tsx、apps/api/src/pages/api/file-requests/[id]/recipients.ts、apps/api/src/pages/api/upload-request/[token].ts、apps/api/src/pages/api/upload-request/[token]/upload.ts。",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "リクエスト アップロード担当者を外す",
    "ファイルリクエストのオーナー操作",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "d9722cb9c8e90564f759438dcb8c12557c35560cb105cff79e70025e8b25458a"
}
---
ファイルリクエストからアドレスを外すと**宛先**に表示されなくなりますが、その人がすでに持っているURLは無効になりません。URLを持つ人からのアップロードを受け付けないようにするには、リクエスト全体を無効化してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" alt="受信者の行を探して招待記録を外し、URLを持つ人は引き続き利用できることを確認し、必要に応じてリクエストを無効化する4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>対象の受信者記録を外してください。古いアップロードURLを持つ人からのファイルを受け付けないようにする必要がある場合は、リクエスト全体を無効化してください。<a class="workflow-map-full" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Webアプリにサインインし、**ファイルリクエスト**を開いて対象のリクエストを選択します。`view_all_shares`権限があれば管理できます。`view_own_shares`権限の場合は、自分が作成したリクエストのみ管理できます。フォルダー範囲が制限されたメンバーは、許可されたフォルダー階層内のリクエストのみ管理できます。
2. **宛先**を選択し、正確なメールアドレスを探して、その行が**保留中**か**アップロード済み**かを確認します。この行を外しても、受信済みのファイルは削除されません。
3. その行の赤いゴミ箱ボタンを使います。受信者はすぐに消えます。確認ダイアログは表示されず、別のセッションですでに行が削除されていてもAPIは成功を返します。
4. この操作を受信者ごとの無効化と考えないでください。メールで送られた`?r=`トークンではアドレスを識別できなくなりますが、元のリクエストトークンは所持者が使えるアップロードURLのままで、匿名アップロードを受け付けることがあります。
5. 古い招待を使えなくする必要がある場合は、リクエストの行に戻り、**無効化**を選択します。これによりすべての受信者と今後の訪問者に対してリクエスト全体が閉じられ、公開ページに**This request was closed**と表示されます。
6. プライベートウィンドウで古い招待を開きます。一覧から外した受信者も有効なリクエストにはアクセスできますが、無効化されたリクエストでは終了した状態が返されます。引き続きアクセスが必要な全員のために新しいリクエストを作成してください。

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="リクエストの行と、招待記録の管理に使う受信者の操作を示すファイルリクエストの概要画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>**File requests**を開き、招待記録には**Recipients**を使います。所持者が使えるアップロードURLを無効にする必要がある場合は、リクエスト単位の**Revoke**操作を使います。<a href="/screenshots/file-request-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

受信者を外すと、追跡されている招待だけが消えます。無効化すると、すべてのアップロード担当者に対してリクエストが閉じられ、受信済みファイルは保持されます。この操作は元に戻せません。

**受信者の削除で`file_request_recipient_removed`が発行されるのは、行が存在した場合だけです。**
**公開リクエストには、無効化後も送信済みファイルがリクエスト作成者のもとに残ることが明記されています。**

## 関連ガイド

- [ファイルリクエストを作成する](/sharing/file-request)
- [リクエストを管理する](/sharing/manage-file-request)
