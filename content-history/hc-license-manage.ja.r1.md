---
{
  "articleId": "hc-license-manage",
  "locale": "ja",
  "revision": 1,
  "title": "引き換えたストレージパッケージを管理する",
  "summary": "引き換えた各パッケージの提供元、追加容量、終了・更新状況を確認し、アカウントのストレージ上限にどのように反映されるかを確認します。",
  "category": "account",
  "articleSlug": "manage-license-storage",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/lib/license-timeline.ts、apps/api/src/pages/api/billing/status.ts、apps/api/src/lib/billing/provider-entitlement.tsをもとにローカルで検証しました。本番環境の提供元メンバーシップは変更していません。",
  "related": [
    "hc-license-redeem",
    "hc-storage-usage",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "引き換え済みパッケージ",
    "ライセンスのストレージ",
    "Gumroadのストレージ",
    "パッケージの有効期限",
    "付与されたストレージ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "11dd01d24a9ad704eeb1c79aaa6a72aed4dbc629cb86b1407949be282392fde0"
}
---
請求画面ではGumroadのライセンスとdosyaのクーポンで有効化されたストレージが、Stripeのサブスクリプションとは別に表示されます。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" alt="提供元、期間の状態、Addsの容量、ストレージ台帳への追加分を確認する手順を示した画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>有効なパッケージの行を数え、Addsの値を台帳と比較し、外部メンバーシップにはManage on Gumroadを使います。<a class="workflow-map-full" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **請求 → 引き換え済みのパッケージ**を開きます。各行にはパッケージ名、提供元、確認できる場合は請求間隔、引き換え日、期間の状態、**Adds [size]**が表示されます。
2. 状態が有効な行だけを数えます。終了または無効化された付与分は履歴に残りますが、追加される容量は0バイトです。
3. 有効なパッケージの追加容量を**ストレージ台帳**の行と太字の**合計の上限**と照合します。
4. Gumroadのパッケージでは**Gumroadで管理**を選び、外部メンバーシップを管理します。表示される次回更新日は購入日からの推定で、正確な請求日はGumroadが決定します。
5. 期限付きクーポンでは表示された終了日を確認します。その時点で容量は合計に含まれなくなりますが、既存のファイルは削除されません。

引き換えた容量は基本プラン、Stripeのアドオン、紹介特典に加算されます。付与分がなくなって使用量が新しい合計を超えた場合、アップロードは一時停止しますが、保存済みのファイルはそのまま残ります。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="有効な引き換え済みパッケージの容量を含む、基本プラン、アドオン、紹介特典、Total limitの内訳。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この合計を増やすのは有効な付与分だけです。終了または無効化されたパッケージは履歴に残りますが、追加される容量は0バイトです。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

各パッケージが有効、終了予定、終了済みのいずれかを確認でき、有効な追加容量だけがアカウントのストレージ上限に含まれます。

提供元のメンバーシップが有効なのに行が更新されていない場合は、Gumroadで確認し、請求画面を再読み込みしてください。同じコードを繰り返し引き換えないでください。引き換え申請が終了状態になった場合は、リンクまたはコードが使用済み、期限切れ、利用不可であることが通知されます。

## 関連ガイド

- [ストレージライセンスを引き換える](/account/redeem-license)
- [アップグレード後のストレージを確認する](/account/plan-verify-storage-upgrade)
