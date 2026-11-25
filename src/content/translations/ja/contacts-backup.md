---
{
  "articleId": "hc-contacts-backup",
  "locale": "ja",
  "revision": 1,
  "title": "スマートフォンの連絡先をバックアップ",
  "summary": "読み取り可能な連絡先をすべて日付付きvCardに書き出します。最初の件数だけで判断せず、アップロードの待機状況とクラウド上のファイルを確認します。",
  "category": "files",
  "articleSlug": "contacts-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx、apps/mobile/src/contacts/backupContacts.ts、apps/mobile/src/contacts/contactsSource.ts、apps/mobile/src/contacts/vcard.ts、apps/mobile/src/backup/folders.tsと照合してローカルで検証しました。本番環境へのアップロードは開始していません。",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "連絡先 バックアップ",
    "モバイル 連絡先 バックアップ",
    "dosyaヘルプ",
    "ファイル転送"
  ],
  "sourceRevision": 6,
  "sourceHash": "dd63a614a6c971224154459beb02c19e81acf191213404b53ad967847941aafd"
}
---
モバイルの連絡先バックアップでは、読み取り可能なアドレス帳全体からクラウド上に1件のvCardを作成します。手動で取得するスナップショットであり、継続的な同期ではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" alt="権限の許可とページ単位の読み取りからvCardの作成、待機、クラウドでの確認までの連絡先バックアップの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アドレス帳の読み取りから日付付きvCardの作成までをたどり、待機列への追加とクラウドへの保存完了を区別します。<a class="workflow-map-full" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## バックアップの前に

まずワークスペースを選択してください。ロールには、存在しないフォルダーの作成とファイルのアップロードができる権限が必要です。格納場所は**Mobile Backup** → デバイス名 → **Contacts**です。dosyaは名前が完全に一致するフォルダーを再利用します。

ページごとに100件の連絡先を読み取り、名前と、空でない電話番号およびメールアドレスを保持します。出力はMIMEタイプがtext/vcardのvCard 3.0です。写真などの項目は含まれません。

## 手順

1. 連絡先ごとの選択はできないため、アドレス帳を確認してください。
2. **設定** → **連絡先**を開き、アクセスを許可してください。
3. **連絡先を今すぐバックアップ**を1回選択してください。ラベルが**バックアップ中…**に変わります。
4. **N件の連絡先をバックアップ中**を確認してください。ファイル名は現地の日付を使ったcontacts-YYYY-MM-DD.vcfです。
5. アップロードの待機列を確認してください。**前回のバックアップ**はサーバーでの処理成功前、待機列への追加直後に記録されます。
6. デバイスのContactsフォルダーでファイルを確認してください。同じ日に再度バックアップすると同じ名前になり、表示可能でロックされていない既存ファイルの新しいバージョンが作成される場合があります。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="連絡先を読み取り、クラウド用vCardを待機列に追加するインストール済みアプリを示すdosyaモバイルのカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>スマートフォンのアプリが連絡先を読み取ります。ファイル画面とアップロード状況で、書き出したファイルがクラウドストレージに届いたことを確認できます。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

1件のvCardがアクティブなワークスペースの待機列に入り、完了後にデバイス専用フォルダーに表示されます。元のアドレス帳は変更されません。

書き出したファイルには読み取り可能な個人データが含まれます。ゴミ箱内のデータはワークスペースのルールに従って完全に削除されるまで保持されます。

## トラブルシューティング

- **操作できない場合：** OSで連絡先へのアクセスを許可してください。
- **フォルダーを作成できない場合：** ロールとMobile Backupの表示権限を確認してください。
- **アップロードに問題がある場合：** 表示されたポリシー、容量制限、ロック、名前の競合、ネットワークの問題を解決してください。
- **ファイルがないのに最終バックアップが更新された場合：** その時刻は待機列に追加されたことのみを示します。待機状況とファイル履歴を確認してください。

## 関連ガイド

- [モバイルの権限](/account/mobile-permissions)
- [モバイルのバックアップ設定](/files/mobile-backup-settings)
