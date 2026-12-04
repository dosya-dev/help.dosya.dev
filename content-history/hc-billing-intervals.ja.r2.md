---
{
  "articleId": "hc-billing-intervals",
  "locale": "ja",
  "revision": 2,
  "title": "月払いと年払いを比較する",
  "summary": "月払いと年払いのカートについて、正確な合計額、プランやアドオンの提供状況、プロモーションの条件、既存サブスクリプションの日割り見積もりを比較します。",
  "category": "account",
  "articleSlug": "billing-intervals",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "apps/web/src/components/billing/plan-chooser.tsx、apps/web/src/components/billing/plan-selector.tsx、apps/web/src/lib/billing/cart-math.ts、apps/api/src/lib/billing/cart.tsを確認しました。比較にはリポジトリのデータのみを使用し、本番環境やStripeには何も送信していません。年払いの説明は2026-11-02にapps/web/src/components/billing/plan-chooser.tsxとapps/api/migrations/0495_pricing_2026_11.sqlの原文で確認しました。",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "月払い 年払い 比較",
    "dosya 年間プラン",
    "クラウドストレージ プラン 価格",
    "請求間隔"
  ],
  "sourceRevision": 8,
  "sourceHash": "9f93dfed1bfc5be5d71ff17494f923d84666c923252439d79c66845cf014a6dc"
}
---
**月払い**と**年払い**のボタンは、基本プラン、アドオン、プロモーションの適用条件、合計を含むプラン変更のカート全体に適用されます。年額が設定されている場合、**年払い**ボタンには選択した容量の年間料金がどれだけ安くなるかが割合で表示されます。ほとんどの容量では16%、Businessでは22%です。比較にはカートの正確な合計額を使用してください。

プランやアドオンによっては一方の請求間隔でのみ販売されます。期間を切り替えると、利用できないアドオンが外れたり、請求間隔が制限されたプロモーションコードが無効になったり、選択したプランが利用できなくなる場合があります。送信前にすべてのメッセージを確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" alt="プラン選択画面で月払いと年払いの合計、ストレージ、アドオンの提供状況、日割り見積もりを比較する画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>同じプランを選択したまま請求間隔を切り替え、<strong>合計</strong>、<strong>新しいストレージ</strong>、アドオンやプロモーションの警告を比較してください。<a class="workflow-map-full" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **請求**を開き、**プランを選択**または**プランを変更**を選択します。
2. **月払い**を選択し、検討中のプランを選びます。
3. 各明細の価格、表示されている場合は**割引**、**合計 …/月**、**新しいストレージ**を控えます。サブスクリプションを利用中の場合は日割り計算の行も控えます。料金が上がる変更や月払いと年払いの切り替えでは**本日の請求額（日割り計算）**、料金が下がる変更では**次回の請求書の見積もり（日割り計算込み）**と表示されます。
4. プランを変えずに**年払い**を選択し、**合計 …/年**と手順3と同じ補足項目を控えます。
5. すべてのアドオンの行を確認します。利用できないアドオンには販売対象外の請求間隔が表示され、カートから除外されます。
6. 請求間隔の変更時にコードが外れた場合は、プロモーションコードを再適用するか適用条件を再確認します。
7. サブスクリプションを利用中の場合は、日割り計算の金額と、毎回の請求で支払う金額を比べます。月払いと年払いを切り替えると、新しい期間の料金から現在の期間の未使用分を差し引いた額が本日請求されます。この金額は通常の年額や月額とは異なります。
8. 選択した請求間隔、ストレージの合計、最終的なカートが希望どおりであることを確認してから送信します。

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="カートを開いて月額と年額のサブスクリプション料金を比較する前のプラン概要。" width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>請求画面に表示された現在のプランを確認し、実際のプラン選択画面で利用可能な各請求間隔の料金を比較してください。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 同じ条件で比較する

年額は1年ごと、月額は1か月ごとに請求されます。同じ条件で比較するには、年額の合計を12で割って平均月額を求めるか、月額の合計を12倍して1年間の見込み額を求めます。税金や決済事業者が計算する調整によって最終請求額が変わることがあるため、カートとチェックアウトの概要を基準にしてください。

より小さい基本プランを選択すると、アドオンによってストレージの合計が大きく保たれていても現在のプランが置き換わります。基本プランをダウングレードするには**変更を確定：[プラン]**のチェックボックスを選択する必要があります。新しい請求間隔でアドオンを利用できないと選択画面に明示されない限り、アドオンと引き換え済みパッケージは維持されます。

## トラブルシューティング

プランが年払いまたは月払いで利用できないと表示された場合は、元の請求間隔に戻すか別のプランを選んでください。請求間隔の変更でコードが外された場合は、メッセージにコードと制限された期間が表示されます。サーバーから**Invalid billing interval**と返された場合は、送信された期間が月または年のいずれでもなかったことを意味します。

## 確認できること

選択した請求間隔について、正確な継続料金の合計、利用可能なストレージ容量、含まれるアドオン、プロモーションの状態、直近の日割り計算を説明できます。

## 関連ガイド

- [請求書と支払いを確認する](/account/invoices-and-payment)
- [プランを選択または変更する](/account/choose-plan)
