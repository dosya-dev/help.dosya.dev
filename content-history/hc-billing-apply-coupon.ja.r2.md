---
{
  "articleId": "hc-billing-apply-coupon",
  "locale": "ja",
  "revision": 2,
  "title": "プロモーションやクーポンを適用する",
  "summary": "選択した請求間隔と残りの利用枠に対してプロモーションコードを検証し、購入前に適用期間、割引行、最終合計を確認します。",
  "category": "account",
  "articleSlug": "billing-apply-coupon",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "apps/web/src/components/billing/plan-chooser.tsx、apps/api/src/pages/api/billing/coupon/validate.ts、apps/api/src/lib/billing/promo-interval.ts、apps/api/src/lib/billing/promo-seats.tsを使って確認しました。実際のコードの引き換えや本番環境またはStripeへの照会は行っていません。",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "dosya プロモーションコード 適用",
    "クラウドストレージ クーポン",
    "請求 割引",
    "年払い プロモーションコード"
  ],
  "sourceRevision": 7,
  "sourceHash": "a92a1437342e368bce0badbac3e060a8976732c66c8616d7093bae4b113dcf5d"
}
---
プロモーションコードは支払いまたはサブスクリプションの更新前に、現在の**月払い**または**年払い**のカートに対して検証されます。有効な場合は**コード[CODE]を適用しました。**と表示され、**割引**の行が追加され、**合計**が再計算されます。検証だけではアカウントへの請求やコードの消費は行われません。

コードには請求間隔、有効期限、有効化の状態、利用可能な枠の総数、割引期間、通貨、対象商品による制限がある場合があります。チェックアウトまたは既存サブスクリプションの更新を送信すると、サーバーが再び検証します。手動で計算した割引額に頼らないでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" alt="請求間隔を選択してプロモーションコードを適用し、割引と合計の行を確認するプラン選択画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>コードを適用する前に請求期間を選択し、適用期間と再計算されたカートの合計を確認してください。<a class="workflow-map-full" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **請求**を開き、**プランを選択**または**プランを変更**を選択します。
2. 先に**月払い**または**年払い**を選択します。請求間隔が制限されたコードはこの選択に対して検証されます。
3. 希望する購入内容になるようにプランとアドオンを選択します。
4. **プロモーションコード**にコードを入力し、**適用**を選択します。
5. 適用されたことを示すメッセージを確認します。1回限りの割引では**割引は初回のお支払いにのみ適用されます。**と表示され、繰り返しのプロモーションでは適用月数が表示されます。
6. 緑色の**割引**の行が表示され、**合計**に希望する`/月`または`/年`の期間が表示されていることを確認します。
7. サブスクリプションを利用中の場合は、日割り計算の行も確認します。料金が上がる変更では**本日の請求額（日割り計算）**、料金が下がる変更では**次回の請求書の見積もり（日割り計算込み）**と表示されます。プロモーションの割引と日割り計算の金額は別々に算出されます。
8. チェックアウトまたは更新の概要に希望するプラン、請求間隔、ストレージ、割引後の金額が表示されていることを確認してから進みます。

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="請求プロモーションを適用する前に対象のストレージサブスクリプションを選択するためのプラン概要。" width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>まず変更先のプランを確認してください。クーポンは価格条件を変更しますが、選択したストレージプランを自動的に変更することはありません。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## エラーと制限

- **Enter a promo code**は前後の空白を取り除いた後、送信された欄が空だったことを意味します。
- **That promo code is invalid or expired**は不明または利用できないコードを示します。
- **This code is for yearly billing only.**または月払いに相当するメッセージは、カートの請求期間が適合していないことを示します。
- **This code cannot be used with this billing period.**は、コードに設定された請求間隔の一覧で選択した期間が許可されていないことを示します。
- **This code has no seats left.**は、キャンペーンのStripe上の引き換えと記録された手動引き換えの合計が上限に達したことを示します。
- **Too many promo code attempts. Try again in [n] minutes.**は、不明なコードの入力を繰り返した後にアカウントがロックされたことを示します。IPアドレスごとの制限でも、照会は毎分最大30回です。

年払いから月払い、またはその逆に切り替えると、もう一方の期間に制限されたコードは自動的に外され、理由が表示されます。適用可能な別のコードを使用するか、対応する請求間隔に戻してください。

## 確認できること

支払いやサブスクリプションの更新前に、選択した請求間隔にコードが適用されたままで、適用期間を確認でき、割引と合計の行が一致します。

## 関連ガイド

- [請求書と支払いを確認する](/account/invoices-and-payment)
- [プランを選択または変更する](/account/choose-plan)
