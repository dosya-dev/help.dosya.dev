---
{
  "articleId": "hc-contacts-vcard-export",
  "locale": "ja",
  "revision": 1,
  "title": "連絡先をvCardとして書き出す",
  "summary": "dosyaモバイルでvCardを書き出し、対応する項目とクラウドの格納場所を確認したうえで、検証済みファイルを注意してダウンロードまたは共有します。",
  "category": "files",
  "articleSlug": "contacts-vcard-export",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/contacts/backupContacts.ts、apps/mobile/src/contacts/vcard.ts、apps/mobile/app/contacts.tsx、apps/mobile/app/(tabs)/(files)/file/[id].tsxを使ってローカルで検証しました。本番環境での書き出しや共有は行っていません。",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "連絡先 vCard 書き出し",
    "モバイル 連絡先 バックアップ",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d31d5e5de145f571c55fcc3bc498866eb539b85ed4780ccd65456f84960b6f"
}
---
dosyaの連絡先の書き出しは**連絡先を今すぐバックアップ**です。クラウド上に1件のvCardを作成します。連絡先画面には個別の書き出し対象の選択、ローカル保存コマンド、共有シートはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" alt="読み取り可能なスマートフォンの連絡先から日付付きdosyaファイルを作成し、必要に応じてファイル画面から共有するvCard書き出しの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まずクラウド上のvCardを作成して確認し、別の場所でデータが必要な場合にダウンロードまたは共有します。<a class="workflow-map-full" href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-vcard-export-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 形式とプライバシー

出力ファイル名は現地時刻に基づくcontacts-YYYY-MM-DD.vcfで、text/vcardとしてアップロードされます。vCard 3.0のレコードにはN、FN、TEL、EMAILを使用します。名前と、空でない電話番号およびメールアドレスが含まれます。写真、アカウント、メモ、組織、住所、誕生日、識別子は含まれません。

## 手順

1. ワークスペースを選択し、アドレス帳全体を確認してください。一部だけを選択する機能はありません。
2. **設定** → **連絡先**を開いてアクセスを許可し、**連絡先を今すぐバックアップ**を選択してください。
3. **N件の連絡先をバックアップ中**の表示後も、アップロードが完了するまで待ってください。
4. **ファイル** → **Mobile Backup** → デバイス名 → **Contacts**を開いてください。
5. 件数といくつかの名前を比較してください。モバイルの構造化プレビューは5 MiB以下で利用できます。
6. ロールとロックのルールが許可する場合に限り、通常のダウンロードまたは**共有…**を使用してください。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="外部共有の前にアドレス帳のvCardが作成される場所を示すdosyaスマートフォンアプリのカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>スマートフォンがクラウドストレージにvCardを作成します。配布するには保存されたファイルを操作します。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

対応する項目を含む互換性のあるvCardがデバイスのContactsフォルダーに表示されます。書き出しによって元のレコードは変更されません。

ダウンロードや共有により、ワークスペースの管理外に平文のコピーが作成されます。dosyaのリンクを取り消しても、受信者が保存したコピーは消去できません。

## トラブルシューティング

- **書き出しボタンがない場合：** バックアップ操作で書き出しファイルが作成されます。
- **項目がない場合：** 対応している名前、電話番号、メールアドレスか確認してください。
- **今日の日付の名前が存在する場合：** 同名の別のアップロードで更新されることがあるため、バージョン履歴を確認してください。
- **共有…が表示されない場合：** このロールとロックモードでファイルをダウンロードできる必要があります。
- **他の場所でインポートできない場合：** アップロードが完了しているか確認し、vCard 3.0対応アプリを使用してください。

## 関連ガイド

- [モバイルの権限](/account/mobile-permissions)
- [モバイルのバックアップ設定](/files/mobile-backup-settings)
