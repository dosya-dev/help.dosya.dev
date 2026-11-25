---
{
  "articleId": "hc-contacts-restore",
  "locale": "ja",
  "revision": 1,
  "title": "スマートフォンに連絡先を復元",
  "summary": "選択したvCardまたは最新のvCardから連絡先を追加して復元します。重複や一部失敗時の動作を理解し、スマートフォンで正確な追加件数を安全に確認します。",
  "category": "files",
  "articleSlug": "contacts-restore",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx、apps/mobile/src/contacts/restoreContacts.ts、apps/mobile/src/contacts/vcard.ts、apps/mobile/app/(tabs)/(files)/file/[id].tsxを使ってローカルで検証しました。本番環境のアドレス帳は変更していません。2026-10-22に復元フォルダーの検索を限定的に再確認しました。apps/mobile/src/backup/folders.tsはこのインストール、その旧デバイス名、他のデバイスフォルダーの順に検索し、apps/mobile/app/contacts.tsxは最初に見つかったContactsフォルダー内だけでcreated_atが最新の.vcfを選びます。",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "連絡先 復元",
    "モバイル 連絡先 バックアップ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "ab72c82e2b59b8b5a17782d506c7939524de3868655af3fe1f510a4fed755fbe"
}
---
連絡先の復元ではdosyaのvCardからレコードを追加します。既存の連絡先とは統合されないため、同じバックアップを2回復元すると重複する場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" alt="最新のバックアップの選択、順次追加、一部失敗、重複のリスクを含む連絡先の追加復元。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>後の連絡先の追加に失敗しても、それまでに追加された連絡先は元に戻らないため、追加前にvCardを確認してください。<a class="workflow-map-full" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 復元元を選択

**最新のバックアップから復元**はアクティブなワークスペースの**Mobile Backup**フォルダーを検索します。最初にこのインストールのフォルダー、次にその旧デバイス名のフォルダーを調べ、最後に他のデバイスフォルダーを名前順に検索します。**Contacts**を含む最初のデバイスフォルダーを使い、最大500件の項目を取得して.vcfファイルに絞り、そのフォルダー内でcreated_atが最新のものを選びます。デバイス間でバックアップ日を比較することはありません。内容が見つからない場合は**連絡先のバックアップが見つかりません。**と表示されます。この方法にはダウンロード可能なURLが必要です。

特定のvCardを使うには、モバイルのファイル画面で開き、**スマートフォンに復元**を選択してください。この操作は拡張子が.vcf、またはMIMEタイプがtext/vcardの場合に表示されます。コピーの保存が無効でも、閲覧専用プレビューのデータから復元できます。完全ロックの場合は先にロックを解除してください。

## 手順

1. ファイルの日付、いくつかの名前、件数を確認してください。
2. レコードを追加するため、連絡先へのアクセスを許可してください。
3. 最新のバックアップの復元、または選択したファイルの**スマートフォンに復元**を選んでください。
4. 連絡先が順番に追加される間、dosyaをアクティブにしておいてください。
5. **N件の連絡先を追加しました**または一部失敗を示す**連絡先をN件追加しました。M件は追加できませんでした。**を確認してください。
6. スマートフォンの連絡先アプリで名前、電話番号、メールアドレスを確認してください。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="クラウド上のvCardのレコードをアドレス帳に追加するスマートフォンアプリを示すdosyaモバイルのページ。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>解析された各カードはデバイスの連絡先プロバイダーに渡されるため、復元はスマートフォン上で実行されます。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

対応する各カードが、解析された名前、電話番号、メールアドレスを持つ新しい連絡先になります。不明な項目は無視され、1件の追加に失敗しても後続のカードの処理は続きます。

すべての変更を一括で取り消す機能やdosyaの元に戻す操作はありません。先に追加された連絡先はスマートフォンに残り、クラウド上の元ファイルは変更されません。連絡先アプリで追加分を削除すると、その変更がプロバイダーに同期される場合があります。

## トラブルシューティング

- **権限が拒否された場合：** デバイスの設定でアクセスを有効にしてください。
- **バックアップが見つからない場合：** アクティブなワークスペースとデバイス専用フォルダーを確認するか、ファイルを直接開いてください。
- **0件追加された場合：** BEGIN:VCARDとEND:VCARDのブロックが完全か確認してください。
- **一部が失敗した場合：** 連絡先ごとの失敗一覧はないため、手動で比較してください。
- **復元できなかった場合：** ファイルにアクセスできるかどうか、ロック、ネットワーク、ダウンロード権限を確認してください。再試行すると追加済みの連絡先が重複する場合があります。

## 関連ガイド

- [モバイルの権限](/account/mobile-permissions)
- [モバイルのバックアップ設定](/files/mobile-backup-settings)
