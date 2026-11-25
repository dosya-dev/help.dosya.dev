---
{
  "articleId": "hc-webhook-rotate-secret",
  "locale": "ja",
  "revision": 1,
  "title": "Webhook署名シークレットをローテーションする",
  "summary": "Webhook署名シークレットを更新し、1回だけ表示される代替値をすぐにコピーして受信側を更新し、古いキーが使えなくなった後に新しい署名を検証します。",
  "category": "developers",
  "articleSlug": "webhook-rotate-secret",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/integrations/webhooks.tsx、apps/api/src/pages/api/webhooks/[id]/roll-secret.ts、apps/api/src/lib/webhooks/deliver.ts、apps/api/src/pages/api/internal/webhooks/retry.tsを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook シークレット ローテーション",
    "Webhookエンドポイントの管理",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "557f905a376f769b4e9775c78fbc4dfdfaf0742d410f59556ceb4ddd97fec6bf"
}
---
Webhookシークレットのローテーションは即時に切り替わります。dosyaでは古いシークレットと新しいシークレットの併用期間はありません。**シークレットをローテーション**が成功すると以前の値ではすぐに検証できなくなり、代替値は1回だけ表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" alt="即時切り替えの警告を確認し、更新して1回だけ表示される代替値をコピーし、新しいシークレットをデプロイして、新しい署名付きテストを検証する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>即時切り替えの警告を確認し、更新して1回だけ表示される代替値をコピーし、新しいシークレットをデプロイして、新しい署名付きテストを検証する4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. dosyaで変更する前に、受信側のシークレットストアとデプロイ方法にアクセスできるよう準備してください。代替値は事前に知ることができないため、無関係な受信側の変更を一時停止し、通信の少ない時間帯を選びます。
2. **連携 → Webhook**を開き、エンドポイントURLを照合して**シークレットをローテーション**を選択します。ワークスペースのロールに`manage_settings`が含まれることを確認してください。API認証情報には**フルアクセス**が必要です。
3. **署名シークレットをローテーション**で`The old secret stops working immediately - update your receiver before rolling.`を読んでください。今すぐ切り替えられる場合にのみ**シークレットをローテーション**を選択します。
4. **署名シークレット**で新しい`whsec_…`の値をコピーし、安全に保存してください。dosyaは`Store it securely - you won't see it again.`を表示し、ダイアログを閉じた後は値を取得できません。
5. 受信側を更新してデプロイし、設定から古い値を削除します。保留中の再試行は次の試行時にエンドポイントの現在のシークレットを読み取るため、代替値で署名されて届きます。
6. **テストイベントを送信**を選択し、**配信**を開いて、受信側で**成功**と有効な新しい署名の両方を確認してください。通常の操作を再開する前に、短いローテーション期間中に届いたリクエストを調べてください。

シークレットの更新はユーザーごとに毎時10リクエストに制限されます。監査履歴と連携通知にはエンドポイントと操作した人が示されますが、どちらのシークレットも保存されません。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Webhook署名シークレットのローテーションに関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Webhook署名シークレットのローテーションに関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

受信側は1回だけ表示された代替値で署名された配信を受け入れ、廃止されたシークレットを拒否します。新しいテストと後の再試行は現在のシークレットを使用し、サポートされない複数のシークレットの併用期間はありません。

**署名シークレットを更新できませんでした。**は確定した代替値が返されなかったことを意味します。現在の受信側設定を維持し、エンドポイントを再読み込みして、回数制限を確認してから再試行してください。

**コピー前にダイアログを閉じました。** 値は復元できません。再度ローテーションして新しく発行されたシークレットをコピーし、受信側を速やかに更新してください。途中のシークレットはすでに無効です。

## 関連ガイド

- [Webhookを作成する](/developers/webhook-create)
- [配信を確認する](/developers/webhook-deliveries)
