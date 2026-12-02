---
{
  "articleId": "hc-store-plan-manage",
  "locale": "ja",
  "revision": 2,
  "title": "App StoreまたはGoogle Playで購入したプランを管理する",
  "summary": "AppleまたはGoogleが請求するdosyaのストレージプランを変更・解約する方法、返金を受ける方法、Webの請求ページでの表示について説明します。",
  "category": "account",
  "articleSlug": "store-plan-manage",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/web/src/pages/billing.tsx、apps/web/src/pages/billing.store.test.tsx、apps/web/src/components/billing/store-plan-card.tsx、apps/web/src/components/billing/store-conflict-card.tsx、apps/web/src/i18n/messages/en.json、apps/mobile/app/upgrade.tsx、apps/mobile/app/(tabs)/settings.tsx、apps/mobile/app/delete-account.tsx、apps/mobile/src/i18n/messages/en.json、apps/api/src/lib/billing/store/guards.ts、apps/api/src/lib/billing/store/eligibility.ts、apps/api/src/lib/billing/store/status.ts、apps/api/src/lib/billing/store/conflicts.ts、apps/api/src/lib/billing/provider-entitlement.ts、apps/api/src/lib/email/billing-templates.tsと照合してローカルで確認しました。このガイドのために、実際の購入、解約、返金は行っていません。",
  "related": [
    "hc-store-plan-buy-restore",
    "hc-plan-cancel-downgrade",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "App Storeのサブスクリプションを解約",
    "Google Playのサブスクリプションを解約",
    "アプリ内サブスクリプションの返金",
    "App Storeで管理",
    "ストアでの請求",
    "Webでの請求に切り替え"
  ],
  "sourceRevision": 2,
  "sourceHash": "50518d7e689a407c9b1b5bb1cbd5fdec1f5126cf7c1c50951e15d88b462010e1"
}
---
dosyaのモバイルアプリ内で購入したプランは、当社ではなくAppleまたはGoogleが請求します。支払い、更新、返金はそのストアが扱います。このガイドでは、それぞれの操作をどこで行うかを説明します。ブラウザで支払っているプランの場合は、代わりに[解約またはダウングレードのガイド](/account/cancel-or-downgrade)を参照してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" alt="ストアで請求されるプランを見つける、Manage subscriptionを開く、ストアで解約する、ストアに返金を申請する、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>プランの請求はAppleまたはGoogleが行うため、解約、返金、カードの問題はストアで扱います。<a class="workflow-map-full" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## プランの確認場所

**アプリ内。****設定**タブを開きます。ストアがプランを請求している場合は、**Manage subscription**の行が表示されます。この行からストアのサブスクリプションページが開きます。

**Web。****請求**を開きます。プランのカードの見出しは**Managed in App Store**または**Managed in Google Play**です。カードには次の内容が表示されます。

- プラン名とストレージ容量
- 次回の請求日を示す**Renews on**、または更新がオフの場合は**Ends on**
- **Manage in App Store**または**Manage in Google Play**のリンク

カードの下には、引き続きストレージ台帳と使用量のバーが表示されます。価格、請求書、**プランを変更**、**サブスクリプションを解約**、**返金を申請**は表示されません。これらはすべてストアが扱います。

## 手順：iPhoneまたはiPadで解約する

1. dosyaで**設定**を開き、**Manage subscription**をタップします。iPhoneの**設定**アプリを開いて自分の名前をタップし、**Subscriptions**をタップしても同じ画面を開けます。
2. dosyaのサブスクリプションを選び、**サブスクリプションを解約**をタップします。

## 手順：Androidで解約する

1. dosyaで**設定**を開き、**Manage subscription**をタップします。Google Playでdosyaのサブスクリプションが開きます。
2. **サブスクリプションを解約**をタップし、Googleの指示に従います。

## 結果

容量は、支払い済みの期間が終わるまで使えます。解約後、Webの**請求**カードには終了日とともに**Ends on**と表示されます。終了日を過ぎると、アカウントは5 GBの無料プランに戻ります。

プランが終了しても、何も削除されません。5 GBを超えて保存している場合は、空き容量を作るか容量を再び購入するまで、アップロードが一時停止します。終了日より前に[容量を超えたアカウントに備える方法](/account/plan-prepare-over-quota)をお読みください。

アプリを削除しても、請求は止まりません。dosyaアカウントを削除しても同じです。削除画面には次の警告が表示されます：**Cancel your App Store subscription first, or it keeps renewing after the account is gone.**

## 容量を増やす、または減らす

ストアのサブスクリプションの利用中は、アプリで容量を切り替えることはできません。このストアですでにサブスクリプションを利用している場合、**Get more space**には容量の一覧の代わりに**Manage subscription**が表示されます。

- iPhoneまたはiPadでは、**Manage subscription**からAppleのサブスクリプションページを開きます。そこにdosyaのほかのストレージ容量が表示されます。切り替えの開始時期と差額の扱いはAppleが決めます。
- Androidでは、Google Playでdosyaの容量を切り替えることはできません。当社にお問い合わせいただければ、必要な容量への移行をお手伝いします。

## 返金

Webで購入したプランに適用される14日以内の返金は、ストアでの購入には適用されません。請求したストアに申請してください。

- Apple：reportaproblem.apple.comにアクセスし、dosyaの請求を選びます。
- Google：Google Playの注文履歴、またはGoogleの返金に関するヘルプページを開きます。

AppleまたはGoogleが購入を返金した場合、ストアから当社に返金の通知が届いた時点でプランは終了します。

## 支払いの問題

カードに請求できない場合、ストアはしばらくの間、請求を再試行します。その間、Webの**請求**には、日付とともに**Payment problem: update your payment method in App Store by**（またはGoogle Play）と表示されます。それまでは容量を引き続き使えます。カードは当社ではなく、AppleまたはGoogleのアカウントで修正してください。

## ストアでの請求からWebでの請求に切り替える

両方の方法で同時に支払うことはできません。ストアのプランが有効な間は、Webの**請求**でWebのプランを開始できません。切り替えるには、次の手順に従います。

1. 上記の手順でストアのサブスクリプションを解約します。
2. **Ends on**の日付が過ぎるまで待ちます。
3. Webで**請求**を開き、**プランを選択**を選びます。

逆の場合も同じルールが適用されます。Webで支払っている場合、アプリには**Your plan is managed on the web.**と表示され、価格は表示されません。

## 二重に請求された場合

まれに、1つのアカウントにWebのプランとストアのプランが同時に存在することがあります。その場合、**請求**には**Two subscriptions on this account**または**Two subscriptions are active**と表示され、両方のプランが並んで表示されます。両方が有効な間はWebのプランの容量が使われ、そのカードには**サブスクリプションを解約**が残ります。

- Webのプランが後から購入された場合は、当社がそのプランを解約し、直近の支払いを返金します。その旨はメールでお知らせします。
- ストアのプランが後から購入された場合は、解約方法をメールでお知らせします。返金できるのはAppleまたはGoogleだけです。

## ファミリープラン

ファミリープランはWebのプランです。ストアがプランを請求している場合、**請求**にファミリープランのカードは表示されません。家族と容量を共有するには、まずWebでの請求に切り替えてから、[ファミリープランのガイド](/account/family-plan)に従ってください。

## 関連ガイド

- [モバイルアプリでストレージプランを購入または復元する](/account/store-plan-buy-restore)
- [ファイルの所在を見失わずに解約またはダウングレードする](/account/cancel-or-downgrade)
- [返金を申請し、変わる内容を確認する](/account/request-refund)