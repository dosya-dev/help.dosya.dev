---
{
  "articleId": "hc-billing-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "支払いの失敗や身に覚えのない請求を解決する",
  "summary": "決済を再試行したり、予期しない請求を非公開で報告したりする前に、サブスクリプション、ストレージ台帳、次回の請求書、支払い状態を照合します。",
  "category": "troubleshooting",
  "articleSlug": "billing",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/api/billing.ts、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/portal.ts、apps/api/src/pages/api/billing/checkout.ts、apps/api/src/pages/api/billing/sync.ts、apps/api/src/pages/api/billing/receipt.ts、apps/api/src/lib/billing/cart.ts、apps/api/src/lib/billing/sync-items.tsの資料をローカルで確認しました。「支払いの失敗や身に覚えのない請求を解決する」の本番環境での動作は実行していません。この改訂版は公開待ちです。",
  "related": [
    "hc-billing-invoices",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade",
    "hc-contact-support"
  ],
  "keywords": [
    "支払い失敗",
    "予期しない請求書",
    "請求エラー",
    "二重請求",
    "決済保留",
    "サブスクリプション 問題",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "f030d88340ee3545b152277156cdbcf2fb81550d6e73537cc6eada13c5ceb1dc"
}
---
請求画面では、サブスクリプションの状態、ストレージの利用枠、次回の請求書、確定した請求書が分かれています。決済の再試行や請求の報告前に、これらの記録を照合してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-workflow-map-2026-10-14.webp" alt="請求画面の読み込み状態の記録、ストレージ台帳の照合、次回の請求書と請求書一覧の比較、安全な参照情報を添えた問い合わせを示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>支払い情報の更新や非公開のサポートへの連絡の前に、請求画面の記録から対象の利用枠または請求書を特定してください。<a class="workflow-map-full" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **請求**を開きます。**請求情報を読み込めませんでした。**と表示された場合は、サブスクリプションが消えたと判断せず、1回再読み込みして時刻を記録します。
2. **サブスクリプション**、その状態、請求間隔、解約日、**合計の上限**を確認します。**上限を超過**はすべてのワークスペースでアップロードが一時停止していることを示し、ファイルが削除されたことは意味しません。
3. **ストレージ台帳**の基本プラン、サブスクリプションのアドオンまたはカスタムストレージ、有効な外部ライセンスパッケージ、**紹介ボーナス**の各行を照合します。最新の変更が行に反映されるまで数秒遅れることがあります。
4. **次回の請求書**と**請求書**の一覧を比較します。請求書履歴には下書きと無効分を除く最大12件の請求書が含まれます。次回の情報がないだけでは請求がないとは言えません。
5. カードへの対応が必要な場合は**お支払い方法を管理**を選択し、**開いています…**の表示中は待ちます。支払い期限を過ぎたサブスクリプションはそこで支払いを修正する必要があります。二重の契約を防ぐため、別の決済の開始は拒否されます。
6. 記録がまだ一致しない場合は、請求書ID、金額、日付、表示状態、想定した変更、カードブランドと下4桁のみを添えてサポートに非公開で連絡します。カード番号の全桁や非公開のポータルURLは伝えないでください。

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="プランと追加ストレージの提供元を分けたdosyaのストレージ内訳。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>合計を予期しない請求と判断する前に、各利用枠の提供元を請求画面のストレージ台帳と照合してください。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

問題がページの読み込み不良、利用枠の反映の遅れ、次回の請求書、確定済み請求書、未払いのサブスクリプション、またはプロバイダーのポータルエラーに絞られ、解決に使える安全な記録が残ります。

有効なサブスクリプションがある状態で決済を開始すると、**You already have an active subscription. Use 'Update subscription' to change it.**と返されます。支払い期限を過ぎた場合は、**Your subscription has an unpaid invoice. Fix the payment via 'Manage billing' instead of starting a new subscription.**と返されます。

以前の`?success`決済からの戻りでは同期が実行され、約2.5秒後に再確認されます。この時間は、プロバイダーのすべての更新が2.5秒以内に反映される保証ではありません。

## 関連ガイド

- [請求書と支払いの詳細を確認する](/account/invoices-and-payment)
- [アップグレードまたはストレージを追加する](/account/upgrade-storage)
- [解約またはダウングレードする](/account/cancel-or-downgrade)
- [非公開でサポートに連絡する](/troubleshooting/contact-support)
