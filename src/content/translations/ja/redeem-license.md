---
{
  "articleId": "hc-license-redeem",
  "locale": "ja",
  "revision": 1,
  "title": "ストレージライセンスまたはクーポンを引き換える",
  "summary": "Gumroadライセンスまたはdosyaクーポンを安全に引き換え、パッケージと期間を確認し、アカウントのストレージ明細で追加容量を確認します。",
  "category": "account",
  "articleSlug": "redeem-license",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/redeem.tsx、apps/api/src/pages/api/licenses/redemption-intents.ts、apps/api/src/pages/api/licenses/redemption-claims/[claim].ts、apps/api/src/pages/api/licenses/redemption-claims/[claim]/activate.tsを使ってローカルで検証しました。本番環境での引き換えは試していません。",
  "related": [
    "hc-license-manage",
    "hc-checkout-verify",
    "hc-storage-usage",
    "hc-contact-support"
  ],
  "keywords": [
    "ライセンス引き換え",
    "Gumroadライセンス",
    "クーポンコード",
    "ストレージパッケージ",
    "コード引き換え",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d60b77eae70f48d9c7414a801c7fea75b4a5540917693df4bda5f2a4e1b34ea"
}
---
引き換えページでは**Gumroadライセンス**または**クーポンコード**を受け付け、秘密のコードを内容が見えない一度限りの引き換え情報に交換します。サインイン中はその引き換え情報だけを保持します。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/redeem-license-workflow-map-2026-10-14.webp" alt="Gumroad licenseまたはCoupon codeの入力、安全な引き換え、アカウント確認、Storage liveを示す引き換え手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>秘密のコードを1回入力し、内容が見えない引き換え情報で続行して、確認したパッケージを有効化してください。目的のアカウントでStorage liveを確認してください。<a class="workflow-map-full" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. `/redeem`を開き、正しい種類を選んでコードを入力してください。Gumroadの入力は128文字、クーポンの入力は64文字までです。どちらも制御文字は使えず、クーポンは`DOSYA-…`形式です。
2. **ライセンスコードを保護中**から続行してください。ページには、コードが引き換え情報に交換され、ブラウザには保存されないと表示されます。
3. 目的のdosyaアカウントにサインインするか、新規登録してメールアドレスを確認してください。未確認のアドレスでは引き換えが拒否され、**Verify your dosya.dev email before redeeming a license.**と表示されます。
4. パッケージ名、追加ストレージ、プロバイダー、期間または終了日、現在の加算後の合計を確認してください。有効化の確認は1回行ってください。
5. **ストレージ有効**を確認し、Billing → **引き換え済みのパッケージ**を開いて、追加容量を**合計の上限**と照合してください。

内容が見えない引き換え情報の有効期間は15分です。不明なクーポンを5回試すと15分間ロックされます。引き換え情報の作成はIPアドレスごとに毎時10回までです。プロバイダーに障害がある場合は**We could not verify this license right now. Please try again.**と表示され、再試行できるよう引き換え情報が保持されます。APIは一時的な予約の競合または**This redemption is already in progress. Please try again shortly.**を再試行可能として扱います。別のアカウントに予約された引き換え情報や、使用済み、期限切れ、無効、利用不可のコードには、所有するアカウントまたは別の有効な引き換え情報が必要です。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="引き換えたパッケージの追加容量と、太字のTotal limitへの反映を示すストレージ明細。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>重複した引き換えや古い引き換えを新しい容量と間違えないよう、パッケージのAddsの容量を明細と照合してください。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

パッケージに記載されたバイト数が1回追加され、元のコードはブラウザの続行状態に残らず、Billingに付与のライフサイクルが記録されます。

**This coupon code was already used**または**この引き換えリンクは期限切れ**が表示された場合は、新しい有効なコードを入手してください。**別のコードを引き換え**は別のパッケージにのみ使用してください。

## 関連ガイド

- [引き換えたパッケージを管理する](/account/manage-license-storage)
- [アップグレード後のストレージを確認する](/account/plan-verify-storage-upgrade)
