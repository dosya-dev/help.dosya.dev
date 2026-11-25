---
{
  "articleId": "hc-checkout-verify",
  "locale": "ja",
  "revision": 1,
  "title": "決済後にプランまたはストレージの変更を確認する",
  "summary": "完了画面、領収書、請求画面の台帳を照合して、プランやストレージの購入が完了したことを安全に確認し、重複する決済を防ぎます。",
  "category": "account",
  "articleSlug": "verify-plan-change",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/checkout-success.tsx、apps/web/src/lib/checkout-return.ts、apps/api/src/pages/api/billing/sync.ts、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/receipt.tsをもとにローカルで検証しました。本番環境での決済は行っていません。",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot",
    "hc-storage-usage"
  ],
  "keywords": [
    "決済完了",
    "アップグレードの確認",
    "ストレージの反映待ち",
    "請求情報の同期",
    "購入時の領収書",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a772641e252eb3a05420c05ce21c9299bd2f1ddb0c4315f1e5d9cc838a12be9"
}
---
決済完了画面ではStripeとすぐに照合が行われ、購入の領収書と、請求機能が最終的に適用するアカウントの利用権限を区別できます。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" alt="Purchase completeまたはPlan updatedの表示、Stripeの領収書の詳細、同期、請求画面での確認を示す英語版の完了画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>決済が完全に反映されたと判断する前に、完了バッジ、領収書、プランの請求間隔、容量を請求画面と照合します。<a class="workflow-map-full" href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-plan-change-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-plan-change-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 決済の場合は**購入完了**、アプリ内でのサブスクリプション変更の場合は**プラン更新済み**とバッジに表示されることを確認します。
2. 容量の数値、合計ストレージバー、プラン名、月額または年額のラベルを確認します。
3. **Order receipt · Stripe**または**Plan change · Stripe**の下で、請求書または次回請求書の詳細、金額、カード、メール、ストレージを照合します。
4. Stripeで決済が未払いの場合は**お支払いを処理中**と表示されます。支払いとストレージの反映が完了するまで待ってください。
5. 請求画面を開き、状態、ストレージ台帳、**合計の上限**、該当する請求書を確認します。照合が保留中の間は、別の支払いを開始しないでください。

この画面はすぐに1回同期し、サブスクリプションが表示されない場合は2.5秒間隔で最大8回、状態確認を再試行します。手入力した完了URLや古い完了URLに有効な決済セッションまたは最近の変更を示す情報がない場合は、請求画面に移動します。


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="購入した容量がTotal limitに表示された後、復旧の最終確認に使うストレージ容量のエラー。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>更新された上限でブロックされた操作を再試行します。再び容量不足で拒否された場合は、別のワークスペース上限が原因の可能性があります。<a href="/screenshots/storage-quota-error-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

領収書のデータ、サブスクリプションの状態、実際に適用される容量が一致し、以前容量不足でブロックされた操作を新しい上限で再試行できます。

領収書を読み込めなくても、請求画面から請求書にアクセスできます。定期確認が規定の回数を再試行しても完了しない場合は、画面から同期を再試行するか、請求画面を再読み込みしてください。サポートに問い合わせる際は、Stripeの請求書番号を控えてください。

## 関連ガイド

- [アップグレード後のストレージを確認する](/account/plan-verify-storage-upgrade)
- [請求書と支払い情報を確認する](/account/invoices-and-payment)
