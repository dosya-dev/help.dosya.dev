---
{
  "articleId": "hc-plan-verify-storage-upgrade",
  "locale": "ja",
  "revision": 1,
  "title": "アップグレード後のストレージを確認する",
  "summary": "アップロードを再試行する前に、完了画面、ストレージ台帳、合計上限を確認し、サブスクリプションの請求間隔とStripeの領収書を確認する方法を説明します。",
  "category": "account",
  "articleSlug": "plan-verify-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/checkout-success.tsx、apps/web/src/pages/billing.tsx、apps/api/src/pages/api/billing/sync.ts、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/receipt.tsをもとにローカルで検証しました。本番環境での決済は行っていません。",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "アップグレード後のストレージ確認",
    "プランとストレージの変更の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9aa88eeb5cf53cce6527a9214bca752accb86a8965c941f2d0635f65342ac0a5"
}
---
Stripeの決済処理が完了した後、請求画面で容量を確認してください。決済の確認画面だけでは、アカウントに付与された容量が同期されたかどうかを確認できません。


<figure class="help-screenshot"><a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp" alt="決済完了後の画面。購入完了またはプラン更新が表示された後、請求画面に新しいストレージ容量が表示されるまでの流れを示します。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>同期が完了するまで待ち、完了画面の容量欄を、請求画面の台帳に追加された行とTotal limitに照らし合わせます。<a href="/screenshots/plan-verify-storage-upgrade-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 完了画面に**購入完了**または**プラン更新済み**が表示されるまで待ちます。
2. 容量欄の追加量と合計、プランと請求間隔、領収書の行を確認します。
3. この画面はすぐに請求情報を同期し、サブスクリプションが表示されない間は2.5秒間隔で最大8回再試行します。
4. 請求画面を開き、**ストレージ台帳**に追加された基本プランまたはアドオンの行と、太字の**合計の上限**を確認します。
5. 領収書の金額、表示される場合は請求書番号、伏せ字のカード番号、請求先メールアドレスを比較します。以前ブロックされたアップロードは、新しい上限が表示されてから再試行してください。

有効なライセンスや紹介特典によって、合計容量が購入した項目の容量より大きくなることがあります。アカウントの容量が十分でも、ワークスペース固有の上限によってアップロードが拒否される場合があります。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="購入した基本プランまたはアドオンが、ライセンス、紹介特典、変更後の合計容量とともに表示されたストレージの内訳。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>容量不足で以前できなかったアップロードを再試行する前に、この台帳で実際に適用される容量を確認します。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

完了画面と請求画面のプラン、請求間隔、合計ストレージが一致し、請求書または領収書で今回の変更につながった取引を確認できます。

状態の定期確認が最大回数まで再試行しても完了しない場合は、画面の再試行操作を使うか、請求画面に戻って再読み込みしてください。**お支払いを処理中**が表示されたままの場合は、決済をもう一度始めずにStripeの処理を待ってください。

## 関連ガイド

- [アップグレードの決済を確認する](/account/plan-review-upgrade-checkout)
- [請求書とプランを照合する](/account/billing-reconcile-invoice-plan)
