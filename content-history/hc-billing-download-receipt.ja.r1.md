---
{
  "articleId": "hc-billing-download-receipt",
  "locale": "ja",
  "revision": 1,
  "title": "支払いの領収書をダウンロードする",
  "summary": "完了した支払いのStripe請求書PDFをダウンロードし、請求期間、金額、ステータスをdosyaの該当行と照合してから保管します。",
  "category": "account",
  "articleSlug": "billing-download-receipt",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/billing.tsx、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/receipt.ts、apps/web/src/pages/checkout-success.tsxを使ってローカルで確認、照合しました。Stripeや本番アカウントから請求書は取得していません。",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "支払い 領収書 ダウンロード",
    "Stripe 請求書 PDF",
    "dosya 請求 請求書",
    "クラウドストレージ 領収書"
  ],
  "sourceRevision": 6,
  "sourceHash": "97dfe2b1bb491d6fea248fea1d2257a33e73938101bdfa34cbc3699ccda8c11e"
}
---
**請求書**カードでは、サインイン中のアカウントのStripe請求書を最新の**12**件取得し、下書きと無効の記録を除いて表示します。残った各行には請求期間の開始日と終了日、金額、ステータスが表示され、Stripeが請求書PDFのURLを提供した場合はダウンロードアイコンも表示されます。

**upcoming**の行は見積もりで、PDFリンクはありません。支払いの書類が必要な場合は、通常**paid**と表示される完了済みの行を使用してください。ダウンロードされるのは決済事業者の請求書PDFです。dosyaが内容を作成したり書き換えたりすることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" alt="請求書カードで支払い済みの請求期間を選び、利用可能なStripeのPDFを開く手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ダウンロードアイコンのある完了済みの請求書を選んでください。<strong>upcoming</strong>の見積もりから領収書PDFは取得できません。<a class="workflow-map-full" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 支払いを行ったアカウントで**請求**を開きます。
2. **請求書**までスクロールし、請求額と期間が一致する行を探します。
3. ステータスを確認します。**upcoming**の行を支払いの証明に使用しないでください。
4. PDFのURLがある行で、ツールチップが**PDFをダウンロード**のダウンロードアイコンを選択します。書類はブラウザの新しいタブで開くか、ブラウザのPDFダウンロード設定に従います。
5. 請求情報が含まれる場合は、承認された保存場所にPDFを保存します。
6. PDFをdosyaの行と比較し、請求期間の日付、請求額、書類に表示された通貨、請求書のステータス、請求先の情報が対象の支払いと一致することを確認します。

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="完了した請求書を選ぶ前にアカウントとサブスクリプションを確認するためのdosyaの請求プランの画面。" width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>完了済みの請求書を照合する前に、請求画面でサブスクリプションを確認してください。請求書へのアクセスはワークスペースのロールではなく、サインイン中のアカウントに属します。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## PDFアイコンが表示されない場合

Stripeが`invoice_pdf`のURLを提供しない場合、dosyaではアイコンの場所が空欄になります。これは生成された**upcoming**の見積もりでは通常の動作です。下書きまたは無効の請求書は一覧に表示されません。

**請求書**の見出しにある**Stripeポータルを開く**を選択し、決済事業者の請求書履歴を確認してください。完了した支払いがあるのにdosyaの行にPDFリンクがない場合も、ポータルを使用できます。

チェックアウト完了画面には、Stripeから返された場合、支払額、通貨、請求書番号、支払い時刻、請求先メールアドレス、カードブランドと下4桁が表示されます。これらは確認用の情報です。保存できる正式な書類はStripeで利用できる請求書PDFまたはオンラインの請求書です。

## トラブルシューティング

請求画面に**請求情報を読み込めませんでした。**と表示された場合は、サインイン中のメールアドレスを確認してから再読み込みしてください。請求書を取得する際、決済事業者へのリクエストには10秒の制限があります。一時的な障害で一覧が空になることがありますが、サブスクリプションは変更されません。

請求先や金額が違う場合は、決済事業者のデータを編集せずにdosyaへ戻ってください。請求画面はアクティブなワークスペースに合わせて切り替わらないため、どのdosyaアカウントにサインインしているか再確認してください。

## 確認できること

対象の完了した支払いのPDFを取得でき、その期間、金額、ステータス、通貨、請求先情報は請求記録と一致します。

## 関連ガイド

- [請求書と支払いを確認する](/account/invoices-and-payment)
- [プランを選択または変更する](/account/choose-plan)
