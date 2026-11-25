---
{
  "articleId": "hc-api-key-expiry-rotation",
  "locale": "ja",
  "revision": 1,
  "title": "期限が近いAPIキーのローテーション",
  "summary": "期限が近いキーの複製できる設定をコピーし、省略された制限と有効期限を再設定して交換用キーを検証します。その後、停止時間を設けずに古いシークレットを無効化します。",
  "category": "developers",
  "articleSlug": "api-key-expiry-rotation",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルで照合しました。対象： apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-limits.unit.test.ts. 本番環境の状況： この交換と無効化の手順は実サービスで再実行していません。",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "APIキーの有効期限とローテーション",
    "開発者向け操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "80059b088ef1cd2eb98391e645608c5b0d9887e9cf244a4b9cb94dd942a41135"
}
---
ローテーションには両方のキーを使える期間が必要です。既存のキーが動作している間に交換用を作成して検証し、すべてのクライアントの移行後に古い認証情報を無効化してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" alt="4つのパネルで設定の複製、制限と有効期限の再設定、交換用シークレットの導入、5分待って失効したキーが拒否されることの確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルで設定の複製、制限と有効期限の再設定、交換用シークレットの導入、5分待って失効したキーが拒否されることの確認を示しています。<a class="workflow-map-full" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ローテーションの前に

`/profile/api`で**プロフィール → API（APIキー）**を開き、期限が近いキーを展開してください。画面では将来の日付が**有効期限：日付**と表示され、30日以内に期限が切れるキーが強調表示されます。期限切れのキーも無料プランの上限3件と絶対上限20件に含まれます。

キーは編集できません。**重複した設定を作成**で交換用の下書きが開きますが、有効期限は**有効期限なし**から始まります。また、一覧のエンドポイントが保存された使用量制限を返さないため、制限は空欄になります。S3シークレットはコピーされません。

## 手順

1. 古いキーを使用するすべてのクライアントを洗い出し、プロトコル、ワークスペース、フォルダーの範囲、IPまたは利用可能時間の制限、dosya以外に記録された使用量の上限を確認してください。
2. **重複した設定を作成**を選択し、ローテーションを識別できる名前に変更してください。すべての欄が複製されたと考えず、**制限と有効期限**を確認してください。
3. 1分あたりのリクエスト数、1日あたりのダウンロード量、最大ファイル容量、同時転送数の制限を再入力し、**30日後に有効期限切れ**、**90日後に有効期限切れ**、**有効期限なし**を意図的に選択してください。
4. **キーを生成**を押し、一度だけ表示される**「キー名」の準備ができました。**という見出しのダイアログから`dos_…`シークレットをコピーしてください。クライアントがS3ゲートウェイを使用する場合は、別途新しいS3認証情報を作成してください。
5. 交換用をクライアントに1つずつ導入し、以前のシークレットを削除する前に、実際に許可されたリクエストと想定どおりのアクセス範囲を確認してください。
6. 古い行を展開して**招待を取り消す**（この画面ではAPIキーを無効化する操作です）を選択し、元に戻せないことを示す警告を読んで確定してください。交換用が引き続き動作し、廃止した認証情報が拒否されることを確認してください。

## タイミングと復旧

認証時にはキーの読み込み時に有効期限を確認しますが、認証キャッシュは300秒間保持されます。表示された期限を停止時刻と考えて早めにローテーションし、キャッシュによるアクセス延長に依存しないでください。無効化すると行が元に戻せない形で削除され、RESTとS3のキャッシュ項目の削除が予約されます。古いクライアントを停止し、キャッシュされた認証が消えるまで最大5分待って拒否を確認してから、廃止したシークレットがどこでも使えなくなったと判断してください。

無料アカウントにキーが3件ある場合、未使用のキーを削除するかアップグレードすると空きができます。すべてのプランで絶対上限は20件のため、20件に達した場合は未使用と確認した認証情報を削除する必要があります。アップグレードしても上限は上がりません。安全な交換手順を確保するまでは、空きを作るためだけに使用中のキーを無効化しないでください。

## 結果の確認

連携が新しく生成したシークレットと再設定した制限で動作します。古いキーは使用されておらず、元に戻せない無効化の後は認証エラーを返します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「期限が近いAPIキーのローテーション」の参考画面。Get API KeyとView SDKsのリンクがあるDosya REST APIの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「期限が近いAPIキーのローテーション」の参考画面。Get API KeyとView SDKsのリンクがあるDosya REST APIの概要ページ。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [REST APIクイックスタート](/developers/rest-api-quickstart)
- [Webhookの配信を確認する](/developers/webhook-deliveries)
