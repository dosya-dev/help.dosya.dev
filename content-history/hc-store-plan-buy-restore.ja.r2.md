---
{
  "articleId": "hc-store-plan-buy-restore",
  "locale": "ja",
  "revision": 2,
  "title": "モバイルアプリでストレージプランを購入または復元する",
  "summary": "iPhoneまたはAndroidのdosyaアプリでストレージ容量を選び、App StoreまたはGoogle Playで支払い、新しいスマートフォンでプランを復元する方法を説明します。",
  "category": "account",
  "articleSlug": "store-plan-buy-restore",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/mobile/app/upgrade.tsx、apps/mobile/app/(tabs)/settings.tsx、apps/mobile/src/billing/purchaseFlow.ts、apps/mobile/src/billing/paywallModel.ts、apps/mobile/src/billing/ActivationSheet.tsx、apps/mobile/src/billing/CodeSheet.tsx、apps/mobile/src/billing/revenuecat.ts、apps/mobile/src/upload/startFromPicker.ts、apps/mobile/src/i18n/messages/en.json、apps/api/src/lib/billing/store/eligibility.tsと照合してローカルで確認しました。このガイドのために、実際の購入、解約、返金は行っていません。",
  "related": [
    "hc-store-plan-manage",
    "hc-plan-choose",
    "hc-mobile-change-phone"
  ],
  "keywords": [
    "アプリでストレージを購入",
    "アプリ内サブスクリプション",
    "購入を復元",
    "App Storeのストレージプラン",
    "Google Playのストレージプラン",
    "容量を増やす"
  ],
  "sourceRevision": 2,
  "sourceHash": "e99ee9544b70faa8e6df8a1a38dd18a1c63506398e9d18310d8f6ebf4f8c96f5"
}
---
iPhone、iPad、Android向けのdosyaアプリでは、ストレージプランをアプリから直接購入できます。支払いはAppleまたはGoogleに行い、容量はdosyaアカウントに追加されます。追加された容量は、Web、デスクトップ、スマートフォン、TVなど、サインインするすべての場所で使えます。

容量はWebのプランと同じで、100 GB、500 GB、1 TB、2 TB、4 TB、6 TB、8 TB、10 TB、20 TBから選べます。どの容量も、月ごとまたは年ごとの更新を選べます。ストアでは現地の通貨で価格が表示されるため、Webの価格と異なる場合があります。容量の選び方は[プランの選び方](/account/choose-plan)を参照してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" alt="Get more spaceを開く、容量と請求期間を選ぶ、ストアで支払う、新しいスマートフォンでプランを復元する、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Get more space</strong>で購入します。新しいスマートフォンでは、<strong>Restore purchases</strong>でプランを戻せます。<a class="workflow-map-full" href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-buy-restore-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 容量を追加したいdosyaアカウントにサインインしてください。購入内容はそのアカウントに紐付けられます。
- アプリ内のプランは、App StoreとGoogle Playから入手したアプリでのみ利用できます。当社のWebサイトからダウンロードしたAndroidアプリには表示されません。その場合は、Webの**請求**を使用してください。
- 容量は、自分がオーナーのワークスペースで使われます。他の人のワークスペースでは、アップロードにオーナーの容量が使われます。

## 手順：プランを購入する

1. **設定**タブを開き、**Get more space**をタップします。この行には現在のプラン名も表示されます。
2. **Less space**と**More space**で容量を切り替えます。画面上部に容量と価格が表示されます。
3. **月払い**または**年払い**を選びます。年払いの価格には、**Save {pct}% vs monthly**で月払いと比べた割引率が表示されます。
4. **What you get**で、その容量で使えるストレージと機能を確認します。
5. **Continue to App Store**または**Continue to Google Play**をタップし、ストアの画面で支払いを承認します。

この画面はアップロード時にも開けます。ファイルが空き容量に収まらない可能性があると、警告に**Get more space**が表示されます。

## 結果

アプリには数秒間**Activating your plan…**と表示され、その後**You're on {plan}.**と表示されます。**完了**をタップします。新しい上限は**設定**とWebの**請求**ページに表示されます。

次のメッセージが表示される場合もあります。

- **Your purchase is waiting for approval.** 保護者の承認が必要です（「承認と購入のリクエスト」など）。承認されるとプランが有効になります。
- **Your purchase went through. We're still activating it; check again in a moment or contact us.** ストアでの支払いは完了していますが、当社での確認に時間がかかっています。1分ほど待ってから画面を開き直すか、**Contact us**をタップしてください。
- **This purchase belongs to another dosya account. Sign in to that account to use it.** そのAppleまたはGoogleのアカウントは、すでに別のdosyaアカウントの支払いに使われています。

## 手順：新しいスマートフォンでプランを復元する

アプリを再インストールした後や別のスマートフォンに移行した後、**Get more space**に以前のプランが表示されたままの場合に使います。

1. 購入時と同じdosyaアカウントでサインインします。
2. スマートフォンで、支払いに使ったApple AccountまたはGoogleアカウントが使われていることを確認します。
3. **設定**を開いて**Get more space**をタップし、**Restore purchases**をタップします。

そのアカウントでストアに購入履歴がない場合、アプリには**We found no purchases to restore for this App Store account.**（またはGoogle Playのアカウント）と表示されます。両方のサインインを確認して、もう一度お試しください。ファイル自体はこの手順の影響を受けず、アカウントにそのまま残ります。移行のその他の手順は[スマートフォンの機種変更ガイド](/account/mobile-change-phone)で説明しています。

## アプリでプランを購入できない場合

二重払いを防ぐため、アプリはまずアカウントを確認します。価格の代わりに次のメッセージが表示される場合があります。

- **Your plan is managed on the web.** すでにWebで支払っています。ブラウザの**請求**で変更してください。
- **Your plan comes from a family plan.** 家族のメンバーが容量の料金を支払っています。
- **Your family plan is managed on the web.** Webでファミリープランの料金を支払っています。
- **Your plan is managed through App Store.**（またはGoogle Play）別の種類のスマートフォンで登録済みです。そちらで管理してください。

このストアですでにサブスクリプションを利用している場合は、代わりに**Manage subscription**が表示されます。次の操作は[ストアで購入したプランの管理ガイド](/account/store-plan-manage)で説明しています。

## コードをお持ちの場合

プロモーションコードを入力するには、**Have a code?**をタップします。iPhoneでは、有効なコードがコピーされ、Appleのコード引き換え画面が開きます。そこに貼り付けてください。Webでのみ使えるコードもあり、その場合はアプリに**This code can't be used in the app.**と表示されます。

## 関連ガイド

- [App StoreまたはGoogle Playで購入したプランを管理する](/account/store-plan-manage)
- [必要なストレージに合わせてプランを選ぶ](/account/choose-plan)
- [クラウドのコピーを失わずにスマートフォンを機種変更する](/account/mobile-change-phone)