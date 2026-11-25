---
{
  "articleId": "hc-webhook-events",
  "locale": "ja",
  "revision": 1,
  "title": "Webhookで購読するイベントを選ぶ",
  "summary": "ファイルのアップロード、削除、共有アクセスのイベントを選び、それぞれのペイロードを理解して、受信側が処理する変更をテストします。",
  "category": "developers",
  "articleSlug": "webhook-events",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。apps/api/src/lib/webhooks/events.ts、apps/api/src/lib/webhooks/emit.ts、apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts、apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/download.ts、apps/api/src/pages/api/share/[token]/download-all.ts、apps/api/src/pages/api/webhooks/[id]/index.ts、apps/web/src/pages/integrations/webhooks.tsx、src/pages/developer/api.astroで受け付ける名前、選択欄のラベル、ペイロード項目、更新の動作、配信ヘッダーを検証しました。ローカルのリポジトリ資料のみを確認し、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-signature"
  ],
  "keywords": [
    "Webhook イベント",
    "ファイル アップロード Webhook",
    "ファイル 削除 Webhook",
    "共有アクセス Webhook",
    "Webhook ペイロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "6ca4d4fb060cbf874876c76d207a27b49971ada26fe65b07663be65020b020b2"
}
---
dosyaは1つのエンドポイントに`file.uploaded`、`file.deleted`、`share.accessed`の3種類のイベントを通知できます。受信側が認証して処理できる変更だけを購読してください。イベントの選択はそのエンドポイントの以後の通知を絞り込みます。購読の保存前に発生したアクティビティは再送しません。

## 各イベントの意味

| イベント | 発生するタイミング | `data`内の項目 |
| --- | --- | --- |
| `file.uploaded` | 新しいファイルのアップロード、または既存ファイルを置き換える新しいバージョンのアップロードが完了したとき。Webアプリ、CLI、WebDAV、SFTP、S3ゲートウェイ経由のアップロードを含みます。 | `file_id`、`name`、バイト単位の`size`、nullを取り得る`folder_id`、数値の`version`、`is_new_version` |
| `file.deleted` | ファイルがゴミ箱に移動されたとき、または完全に消去されたとき。フォルダーを削除すると影響を受ける子孫ファイルごとにイベントが発生します。 | `file_id`、`name`、真偽値の`permanent` |
| `share.accessed` | 公開共有の閲覧、共有ファイルのダウンロード、共有フォルダーのアーカイブのダウンロードが行われたとき。 | `share_id`、`token`、`access_type`、`accessed_at`、該当する`file_id`または`folder_id` |

`file.uploaded`は「新規ファイル」と「新しいバージョン」の両方として扱ってください。`data.is_new_version`で処理を分け、イベント名から違いを推測しないでください。削除では`permanent: false`はゴミ箱への移動、`permanent: true`は完全消去され復元できないことを意味します。共有アクセスは`view`、`download`、`download_all`などの`access_type`値を使用します。閲覧ではファイル、フォルダー、バンドルを識別できます。

すべてのペイロードには最上位のイベント`id`、`type`、Unix秒の`created`時刻、`workspace_id`、`data`もあります。リクエストヘッダーはイベントの識別情報を`X-Dosya-Event-Id`、選択された名前を`X-Dosya-Event-Type`として繰り返します。最上位の`id`を永続的な重複排除キーに使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-events-workflow-map-2026-10-14.webp" alt="dosyaのWebhookイベントを選択し、購読する各ペイロードの例を検証する判断手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>後続の各ジョブを説明されたイベントに対応させ、本番の処理を有効にする前に代表的なペイロードをテストします。<a class="workflow-map-full" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. エンドポイントのワークスペースを有効にして[連携 → Webhook](https://app.dosya.dev/integrations/webhooks)を開いてください。
2. エンドポイントURLを探し、**編集**を選択します。
3. **イベント**で**ファイルをアップロードしました**、**ファイルを削除しました**、**共有へのアクセス**を選択します。少なくとも1つを選択したままにする必要があります。そうでない場合は`Select at least one event type.`が表示されます。
4. ダイアログで**エンドポイントURL**、**説明（任意）**、**有効**を確認し、**変更を保存**を選択してください。
5. エンドポイントカードに目的のイベント名がバッジとして表示されることを確認します。

Webhookの管理にはワークスペースのメンバーシップと`manage_settings`権限が必要です。スコープ付きREST認証情報でエンドポイントを管理するには**フルアクセス**が必要です。APIにサポートされない文字列を送ると`unknown event type: VALUE`、空のリストを送ると`events must be a non-empty array`が返されます。

RESTでの対応操作は`PATCH /api/webhooks/{endpoint_id}`です。`events`は既存リストへの追加項目ではなく、エンドポイントの保存済み購読を表すため、置換後のリスト全体を送信してください。

```bash
curl --fail-with-body --silent --show-error --request PATCH \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{"events":["file.uploaded","file.deleted"]}'
```

`share.created`、`folder.created`、`member.joined`は現在のAPIで受け付けるWebhookイベントの種類ではないため、使用しないでください。

## 実際の操作で購読を確認する

**テストイベントを送信**はエンドポイントが別のイベントだけを購読している場合でも、常に`data.test: true`を含む合成の`file.uploaded`ペイロードを送信します。URLへの到達性と署名処理の確認に使用し、その後、選択した種類ごとに無害な実操作を1回行ってください。

- 使い捨ての小さなファイルをアップロードし、`is_new_version: false`を確認します。
- そのファイルの新しいバージョンをアップロードし、バージョン番号が増えた`is_new_version: true`を確認します。
- テストファイルをゴミ箱に移動し、`permanent: false`を確認します。完全消去はテストデータが使い捨ての場合にのみ行ってください。
- テスト用の共有を開いてからダウンロードし、受信側が`view`と`download`を区別することを確認します。

エンドポイントカードで**配信**を開き、`event_type`、作成時刻、ステータス、イベントIDを受信側のログと照合します。受信側は生の本文を認証し、イベントIDを永続化して、永続的に受け入れた後にのみ2xxレスポンスを返す必要があります。同じイベントを2回受信しても外部操作を繰り返してはいけません。

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosyaのZapier設定ページ。連携のWebhookにあるカスタムWebhookイベントの選択欄とは別です。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapierの設定はZapierの認証情報と招待を管理します。カスタムの送信購読は代わりに**Integrations → Webhooks**で選択してください。<a href="/screenshots/zapier-setup-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

エンドポイントカードには必要なイベント名だけが表示されます。制御された各製品操作は対応する署名付き配信を作成し、受信側は説明されたペイロード項目を含むイベントを1回記録します。選択されていないイベントの種類はそのエンドポイントの配信を作成しません。

## 関連ガイド

- [Webhookエンドポイントを作成する](/developers/webhook-create)
- [Webhookの配信試行を確認する](/developers/webhook-deliveries)
- [Webhook署名を検証する](/developers/webhook-signatures)
