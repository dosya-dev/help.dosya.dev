---
{
  "articleId": "hc-share-change-expiry",
  "locale": "ja",
  "revision": 1,
  "title": "共有リンクの有効期限を延長・短縮する",
  "summary": "dosyaのモバイルアプリで、無効化されていない有効または期限切れのリンクの期限を変更します。URLは変わらず、ワークスペースと無料プランの期限上限が適用されます。",
  "category": "sharing",
  "articleSlug": "share-change-expiry",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/mobile/app/shares/[id].tsx、apps/mobile/src/share/EditShareSheet.tsx、apps/mobile/src/share/expiry.ts、apps/api/src/pages/api/shares/[id].ts、apps/api/src/lib/share/update.ts、apps/api/src/lib/share/apply-update.tsの実装をローカルで確認しました。本番環境ではリンクを変更していません。",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "共有リンクの有効期限を変更",
    "共有リンクの期限切れ",
    "ファイル共有の期限を延長",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "9468b51c4908d81891851b2f47ac276d9934008ebee22bfea1a16af8c93125e1"
}
---
dosyaのアプリでは、期限切れのリンクを含め、無効化されていないリンクの有効期限をその場で変更できます。別の期限を保存しても、受信者に送付済みのトークンとURLは変わらず、新しい期限が直ちに適用されます。現在のWeb版の共有ページには期限が表示されますが、この編集画面はありません。

<figure class="help-screenshot"><a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp" alt="dosyaのモバイル版リンク詳細画面で、Editから新しい期限を選び、Save changesするまでの手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>既存の記録の有効期間を変更すると、送付済みのURLはすべて保存した期限に従います。<a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## リンクを編集できる人

iPhoneまたはAndroidアプリで**共有**を開き、**自分が作成**を選んでリンクを選択してください。作成者には**自分の共有リンクを表示**が必要です。**すべての共有リンクを表示**があれば、権限を持つメンバーは別の作成者のリンクを編集できます。対象がそのメンバーのワークスペースのアクセス範囲に含まれている必要もあります。無効化済みリンクには**編集**操作がなく、古いクライアントからリクエストを送ると**This link has been revoked and can no longer be changed**が返されます。

有効期限の選択肢は**1時間**、**24時間**、**7日**、**30日**、**90日**、**日付を選択**、**無期限**です。日時を指定する場合は、保存時から1分以上先、3,650日以内にする必要があります。ワークスペースの最長有効期限ポリシーを超える選択は、**無期限**を含め、通知なく上限まで短縮されます。無料プランの作成者が編集した期限も、編集時から7日後を上限とします。

## 手順

1. モバイルアプリで**共有**を開き、期限を変更するリンクを選択してください。
2. リンクの詳細画面でファイル名と現在の**有効期限**の値を確認してください。
3. **編集**をタップし、**このリンクを編集**の**有効期限**を使用してください。
4. 必要な選択肢を選んでください。正確な日付を指定するには**日付を選択**を選び、カレンダーの日付と**…まで利用できます。**の表示を確認してください。
5. 他の設定を変更した場合は警告を確認してください。有効期限だけを変更しても、パスワードの削除、指定受信者の変更、閲覧のみモードの変更は行われません。
6. **変更を保存**をタップしてください。更新に成功すると**リンクを更新しました。**が表示され、編集画面が閉じます。
7. 詳細画面を開き直し、実際の期限を確認してください。指定した**無期限**や遠い将来の日付がプランやワークスペースの上限を超えて適用されたと思い込まず、保存された値を確認してください。

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="モバイルで編集する前に無効化されていないリンクを探すための、状態と有効期限の列を備えた共有リンク一覧。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>一覧では有効、まもなく期限切れ、期限切れ、無効化済みの記録を区別できます。期限切れのリンクは引き続き編集できますが、無効化は取り消せません。<a href="/screenshots/share-links-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 受信者への影響

有効なリンクの期限を延長すると、同じアドレスをより長く使えます。期限切れで無効化されていないリンクの期限を現在より先に延長すると、同じURLが再び有効になります。新しいリンクは作成されません。期限を短縮すると、新しい期限が過ぎた時点でURLを持つ全員がアクセスできなくなります。**無期限**を設定して期限をなくせるのは、ワークスペースとプランのルールで許可される場合だけです。編集してもメールは再送されず、外部の受信者に通知も送られません。期限を大きく変更した場合は、自分で知らせてください。

カレンダーの入力が不完全な場合は**リンクの有効期限の日付を選択してください。**が表示されます。過去または近すぎる日時には**Expiry must be at least a minute in the future**、遠すぎる日時には**Expiry cannot be more than 3650 days from now**が返されます。**まだ変更はありません。**の場合、**変更を保存**は無効のままです。

## 確認できること

詳細画面に最終的に保存された有効期限が表示され、既存の共有URLはすべてその期限に従います。アドレスは変わらず、新しいリンクも作成されません。

## 関連ガイド

- [共有リンクを作成する](/sharing/create-link)
- [パスワードを追加する](/sharing/password-link)
