---
{
  "articleId": "hc-webhook-create",
  "locale": "ja",
  "revision": 1,
  "title": "Webhookエンドポイントを作成する",
  "summary": "アプリまたはRESTでワークスペースのWebhookを登録し、署名付きイベントを検証して配信をテストします。再試行、エンドポイントの上限、シークレットのローテーション、削除にも対応します。",
  "category": "developers",
  "articleSlug": "webhook-create",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。参照資料：apps/web/src/pages/integrations/webhooks.tsx、apps/web/src/router.tsx、apps/api/src/pages/api/webhooks/index.ts、apps/api/src/pages/api/webhooks/index.cap.unit.test.ts、apps/api/src/pages/api/webhooks/[id]/index.ts、apps/api/src/pages/api/webhooks/[id]/test.ts、apps/api/src/pages/api/webhooks/[id]/roll-secret.ts、apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts、apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts、apps/api/src/lib/webhooks/events.ts、apps/api/src/lib/webhooks/events.unit.test.ts、apps/api/src/lib/webhooks/guard.ts、apps/api/src/lib/webhooks/guard.unit.test.ts、apps/api/src/lib/webhooks/emit.ts、apps/api/src/lib/webhooks/deliver.ts、apps/api/src/lib/webhooks/deliver.unit.test.ts、apps/api/src/lib/webhooks/retry.ts、apps/api/src/lib/webhooks/retry.unit.test.ts、apps/api/src/lib/webhooks/sign.ts、apps/api/src/lib/webhooks/sign.unit.test.ts、apps/api/src/lib/ssrf-guard.ts、apps/api/src/lib/upload/finalize-session.ts、src/pages/developer/api.astro、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/webhooks/emit.unit.test.ts、apps/api/src/lib/webhooks/authz.ts、apps/api/src/lib/webhooks/authz.unit.test.ts。リポジトリの仕様とテストをローカルで確認し、本番環境のリクエストや認証情報は使用していません。",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "Webhook 作成",
    "Webhookエンドポイント",
    "Webhook シークレット",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d2863ef47edf10e8f68d198dfe07f5908d659eca9b637cdc13b7943d319fb84"
}
---
クラウドストレージのWebhookを設定すると、公開HTTPS受信サーバーで署名付きJSON通知を受け取れます。dosyaは`file.uploaded`、`file.deleted`、`share.accessed`に対応しています。エンドポイントは作成と同時に有効になるため、本番イベントに利用する前に受信サーバーとシークレットの非公開ストレージを用意してください。

## アクセスと受信サーバーの要件

サーバーにアクティビティを送るワークスペースを選択してください。Webhookの管理にはワークスペースのメンバーシップと**manage_settings**が必要です。標準のオーナーと管理者のロール、およびその権限を付与されたカスタムロールが該当します。REST認証情報にはさらに**フルアクセス**、REST APIプロトコルへのアクセス、そのエンドポイントと互換性のあるワークスペースへの固定が必要です。読み取り専用またはアップロード専用キーではWebhookを管理できません。

受信URLはHTTPSを使用し、公開アクセス可能なアドレスに解決される必要があります。localhost、プライベートネットワークの移動先、許可されないアドレスは、作成後にDNSが変わった場合も含めて拒否されます。公開HTTPSの開発トンネルは移動先が検証に通れば使用できます。`http://localhost`は登録できません。

エンドポイントの上限は無効なものを含めて**ワークスペースあたり16件**です。無料プランのユーザーは作成者ごとに、すべてのワークスペースで**合計3件**作成できます。ワークスペースの上限は無料プランの上限より先に確認されます。使用していないエンドポイントを削除する前に、配信履歴が必要か判断してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-create-workflow-map-2026-10-14.webp" alt="エンドポイントURLと説明されたイベントを入力し、無害なイベントを1件発生させて配信を確認するWebhookエンドポイント作成の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>エンドポイントURLと説明されたイベントを入力し、無害なイベントを1件発生させて配信を確認するWebhookエンドポイント作成の手順。<a class="workflow-map-full" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順：アプリで作成する

1. 目的のワークスペースを有効にして[連携 → Webhook](https://app.dosya.dev/integrations/webhooks)を開いてください。
2. **新規エンドポイント**を選択します。**新しいWebhookエンドポイント**に**エンドポイントURL**を入力してください。
3. **イベント**で**ファイルをアップロードしました**、**ファイルを削除しました**、**共有へのアクセス**のうち少なくとも1つを選択します。後で受信先を識別するのに役立つ場合は**説明（任意）**を追加してください。
4. **エンドポイントを作成**を選択します。HTTPS以外のアドレスは`URL must be a valid https:// address.`で、イベントの選択が空の場合は`Select at least one event type.`で拒否されます。
5. **署名シークレット**で**コピー**を選択し、ダイアログを閉じる前に`whsec_`の値を受信側のシークレット設定に保存してください。再表示されません。
6. エンドポイントカードに**有効**と購読イベント名が表示されることを確認します。**テストイベントを送信**を選択し、**配信**と受信側のログを確認してください。

テストボタンは`data.test: true`、`file_id: "test_file"`、`name: "test.txt"`、`size: 12`を持つ合成の`file.uploaded`イベントを送信します。実際のファイルは作成しません。エンドポイントが別のイベントだけを購読していてもこのテストは送られるため、受信側で意図どおりに処理してください。トーストの**テストイベントを送信しました。**はテストが開始されたことを示します。配信の成功と受信側の検証済みレコードで受信を確認してください。

## RESTで登録してテストする

権限のあるフルアクセスキーを`DOSYA_API_KEY`に非公開で設定してください。ワークスペースと受信先の例を実際の値に置き換えます。

```bash
set -e
umask 077
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/webhooks' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "workspace_id": "REPLACE_WITH_WORKSPACE_ID",
    "url": "https://receiver.example.com/dosya",
    "events": ["file.uploaded"],
    "description": "File processing receiver"
  }' -o webhook-created.json
```

`receiver.example.com`は動作しないプレースホルダーです。**201**レスポンスには`ok: true`と、`id`、`workspace_id`、`url`、`events`、`description`、`active: 1`、`source`、`secret`、`created_at`を含む`webhook`が含まれます。`webhook.secret`は受信側の非公開設定にコピーし、APIキー欄には入れないでください。Webhook署名シークレットは送信されるイベントを検証するもので、REST認証トークンではありません。

シークレットを保存してから`webhook.id`を読み、テストを送信します。

```bash
DOSYA_WEBHOOK_ID=$(python3 -c 'import json; print(json.load(open("webhook-created.json"))["webhook"]["id"])')
curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/test" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=10" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

テストレスポンスは`delivery_id`を返します。このレスポンスの時点では配信がまだ実行中の場合があります。一覧にはステータス、試行回数、レスポンスコード、記録されたエラーが表示されます。1回だけ表示されるシークレットの保存後、`webhook-created.json`を削除してください。`GET /api/webhooks?workspace_id=…`はシークレットを公開せずにエンドポイントを一覧表示します。

## 受信した各リクエストを検証する

受信側は`Content-Type: application/json`、`User-Agent: dosya-webhooks/1`と次のヘッダーを含むHTTP **POST**を受け取ります。

- `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`
- `X-Dosya-Event-Id`：変わらないイベントID
- `X-Dosya-Event-Type`：イベント名
- `X-Dosya-Delivery-Id`：配信レコードID

JSONエンベロープには`id`、`type`、Unix秒の`created`、`workspace_id`、`data`があります。ファイルのアップロードイベントは`file_id`、`name`、バイト単位の`size`、`folder_id`、`version`、`is_new_version`を提供します。受信側への通知であり、ファイルのバイトデータやダウンロード権限は含まれません。

署名シークレットを使い、`timestamp + "." + raw_body`に対するHMAC-SHA256を検証してください。JSONを解析する前に元のリクエストのバイトデータを保持します。JSONの再シリアライズによって署名が変わる場合があります。定数時間で比較し、時刻との差が**300秒**を超えるタイムスタンプを拒否してください。次のNode.js検証関数は組み込みのcryptoのみを使用します。

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

// rawBody must be a Buffer of the untouched HTTP request body.
export function verified(rawBody, signature, secret, now = Math.floor(Date.now() / 1000)) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signature ?? '');
  if (!match || Math.abs(now - Number(match[1])) > 300) return false;
  const expected = createHmac('sha256', secret)
    .update(match[1] + '.').update(rawBody).digest();
  const received = Buffer.from(match[2], 'hex');
  return received.length === expected.length && timingSafeEqual(expected, received);
}
```

検証に成功してからイベントを解析し、キューに追加してください。業務処理を適用する前に、エンベロープの`id`をキーとする重複排除レコードを永続化します。自動再試行はイベントと配信の識別情報を保持し、手動再配信は同じイベントとペイロードに対して新しい配信IDを使用します。永続的な受け入れ前に2xxを返すと、その後失われる作業に応答したことになる可能性があります。

## 配信のタイミングと復旧

**2xx**レスポンスはすべて配信成功とみなされます。受信側のタイムアウトは**10秒**です。素早く受け入れ、長い処理を永続キューに移してください。2xx以外のレスポンス、タイムアウト、URL検証の問題は失敗した試行としてカウントされます。許可されたリダイレクトは1回までで、2回目は失敗します。リダイレクトの連鎖より直接の安定した受信URLのほうが診断しやすくなります。

試行は**合計6回**であり、最初の試行後に6回再試行するわけではありません。最初は即時に実行され、その後の失敗ごとの待機時間は直前の失敗から**30秒、2分、10分、1時間、6時間**です。スケジュールやネットワーク処理によって遅延が加わるため、配信期限は保証されません。

エンドポイントは**イベントをまたいで15回連続で試行が失敗**すると自動的に無効化されます。試行が成功すると連続失敗のカウントはリセットされます。受信側を修正し、**配信**を確認してから、無効化されたカードの**再度有効化**を使用してください。再有効化すると失敗カウンターはクリアされます。問題が残ったまま再有効化しないでください。

保持された配信には、展開したログの**再配信**または`POST /api/webhooks/{id}/deliveries/{delivery_id}/redeliver`を使用してください。元のイベントIDとペイロードを保持した別の配信レコードが作成されます。通知を再試行してもジョブ、請求書、外部操作が重複しないよう、重複排除を維持してください。テストと再配信の各エンドポイントは**ユーザーごとに300秒あたり20回**までです。**429**レスポンスの`Retry-After`に従ってください。

## 設定エラーと元に戻せない変更

| 問題 | 対処 |
| --- | --- |
| **400**、`Endpoint URL not allowed: …` | HTTPS、DNS、または示されたアドレス検証の問題を修正してください。URLは登録時と配信時に確認されます。 |
| **400**、`events must be a non-empty array` | 対応するイベント文字列を少なくとも1つ送信してください。 |
| **400**、`unknown event type: …` | `file.uploaded`、`file.deleted`、`share.accessed`を正確に使用してください。 |
| **403**、`API key scope 'full' required` | 権限のあるフルアクセス認証情報を使用してください。ロールの変更だけでは制限付きキーの範囲は広がりません。 |
| **403**、`You don't have permission to manage webhooks` | ワークスペース管理者に**manage_settings**を依頼してください。 |
| **400**、`Webhook endpoint limit reached (16 per workspace). Delete an unused endpoint first.` | 無効なものも含め、ワークスペースのエンドポイントを確認してください。 |
| **403**、`The free plan allows 3 webhook endpoints in total. Delete one or upgrade for more.` | すべてのワークスペースで自分が作成したエンドポイントを確認してください。 |
| **404**、`Webhook not found`または`Delivery not found` | 再試行前にIDとエンドポイントの関連付けを確認してください。 |

**シークレットをローテーション**は新しい署名シークレットを生成し、猶予期間なしで古いシークレットを直ちに無効にします。受信側が代替値を速やかに受け入れられるよう準備し、新しく表示された値を保存して古いシークレットを削除してください。RESTでの対応操作は`POST /api/webhooks/{id}/roll-secret`です。`secret`を1回返し、**ユーザーごとに1時間あたり10回**まで許可します。表示を逃した場合は再度ローテーションする必要があります。

**編集**ではURL、イベント、説明、有効状態を変更できます。**削除**は確認を求め、エンドポイント**と配信履歴**を完全に削除します。元に戻すことはできません。削除すると以後そのエンドポイントへの配信は停止しますが、別のサーバーがすでに受信したイベントやデータは回収できません。

受信側のレスポンスの一部はログに最大**500文字**保持される場合があります。認証情報や機密データを含まない短い応答を返してください。シークレット、署名、機密性のあるペイロード全体ではなく、イベントID、配信ID、機密情報を除いたエラーをログに記録します。合成テストの後、本番の後続処理を有効にする前に、購読している無害な実イベントを送信し、1回だけ受け入れられたことを確認してください。

## 期待される結果

エンドポイントが選択したワークスペースで有効になり、受信側が署名を検証してイベントレコードを1件永続化します。配信一覧には合成テストと無害な購読イベントの成功が表示されます。エンドポイントのシークレットは受信側で非公開に保持され、エンドポイント一覧には表示されません。

## 関連ガイド

- [REST認証を設定する](/developers/rest-api-quickstart)
- [連携用APIキーを作成・失効する](/developers/api-key)
