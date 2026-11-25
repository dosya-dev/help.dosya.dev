---
{
  "articleId": "hc-billing-portal",
  "locale": "ja",
  "revision": 1,
  "title": "請求管理ポータルを開く",
  "summary": "dosyaからStripeのカスタマーポータルを開き、保存した支払い方法やプロバイダーの請求書履歴を管理して、プランを変更せずに請求画面に戻ります。",
  "category": "account",
  "articleSlug": "billing-portal",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/billing.tsx、apps/web/src/api/billing.ts、apps/api/src/pages/api/billing/portal.ts、apps/api/src/lib/stripe.tsと照合しました。検証中にポータルセッションや本番環境のStripe顧客は開いていません。",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "Stripe請求ポータル",
    "支払い方法の管理",
    "dosyaの請求書",
    "クラウドストレージの請求"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea1138b8afae486f3a871af2a0d427f81aa89a98152e34dbeee1aaafb2a1a333"
}
---
dosyaは、サインイン中のアカウントに紐付く請求顧客のStripeカスタマーポータルを開きます。保存した支払い方法やプロバイダーの請求書履歴の管理に使用してください。プランの切り替えとサブスクリプションの解約は、ストレージ、アドオン、ダウングレードの確認を行うため、dosyaの**請求**ページで行います。

dosyaでは、サブスクリプションカードの**お支払い方法を管理**と請求書の見出しにある**Stripeポータルを開く**のどちらからも同じ種類のポータルセッションを作成できます。ポータルセッションは一時的なもので、終了すると`/billing`に戻ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-portal-workflow-map-2026-10-14.webp" alt="dosyaの請求画面からStripeのカスタマーポータルを開き、支払い方法や請求書を管理して請求画面に戻る手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アカウントの請求ページからポータルを開き、顧客情報を確認して、操作後にdosyaへ戻ります。<a class="workflow-map-full" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 管理するサブスクリプションのdosyaアカウントにサインインし、**請求**を開きます。ワークスペースを切り替えても請求顧客は変わりません。
2. サブスクリプションカードでプラン、状態、更新日または終了日、表示されている場合はカードブランドと下4桁を確認します。
3. 支払い方法を管理するには**お支払い方法を管理**を選択します。プロバイダーの請求書履歴を見るには、**請求書**の上にある**Stripeポータルを開く**を選択します。
4. ボタンに**開いています…**と表示されている間は待ちます。dosyaがカスタマーポータルのURLを要求し、ブラウザをリダイレクトします。
5. 支払い情報の変更や書類のダウンロード前に、Stripeで顧客または請求先のメールアドレスとサブスクリプションの内容を確認します。
6. プロバイダー側の操作を完了し、戻る操作でdosyaの請求画面に戻ります。
7. 請求画面を再読み込みし、保存されたカードの概要または請求書一覧を確認します。プロバイダー側の変更がdosyaに反映されるまで、少し時間がかかることがあります。

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="外部の請求ポータルを開く前にアカウントとプランを確認するためのdosyaのサブスクリプション概要。" width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>外部カスタマーポータルに入る前に、dosyaのプランと支払いの概要を参照してください。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## アクセスと対象範囲

ポータルへのアクセスには認証済みのアカウントセッションと既存のStripe顧客IDが必要です。APIキーはファイルアクセス用の認証情報であり、請求ポータルのセッションを作成できません。ワークスペースのロールでは、別のユーザーの請求顧客にアクセスできません。

一度もサブスクリプションを契約していないアカウントには、サーバーが**No billing account found. Subscribe to a plan first.**と返します。代わりに**プランを選択**から契約を開始してください。

ポータルのURLは、それを持つ人が利用できる認証情報です。サポートへのメッセージ、スクリーンショット、共有ドキュメントに貼り付けないでください。古いリンクの有効期限が切れた場合は、請求画面から新しいポータルセッションを開いてください。

## トラブルシューティング

dosyaのページにポータルのエラーが表示された場合は、請求画面にとどまり、再読み込みしてからもう一度お試しください。**Failed to create portal session**は、使用できるプロバイダーのURLが返されなかったことを意味します。Stripeに別の顧客が表示された場合は、変更せずにポータルを閉じ、意図しないdosyaアカウントからサインアウトして、正しいアカウントからやり直してください。

プラン変更、アドオン、解約の場合はdosyaに戻ってください。これらの操作には支払い方法の手順ではなく、**プランを変更**、**ストレージを追加**、または**サブスクリプションを解約**を使用します。

## 操作後の状態

正しいdosya請求顧客のポータルが開き、目的の支払いまたは請求書の操作が完了して、ブラウザが請求ページに戻ります。

## 関連ガイド

- [請求書と支払いを確認する](/account/invoices-and-payment)
- [プランを選択または変更する](/account/choose-plan)
