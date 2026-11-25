---
{
  "articleId": "hc-mobile-contacts-review-before-backup",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでバックアップする前に連絡先を確認する",
  "summary": "dosyaが書き出す連絡先の項目を確認し、端末のアドレス帳を先に調べます。キューに入ったvCardは、バックアップされたと判断する前に確認します。",
  "category": "files",
  "articleSlug": "mobile-contacts-review-before-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx、apps/mobile/src/contacts/contactsSource.ts、apps/mobile/src/contacts/vcard.ts、apps/mobile/src/viewer/stages/ContactsStage.tsxと照合してローカルで確認しました。本番環境の連絡先データにはアクセスしていません。",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "モバイル 連絡先 バックアップ前 確認",
    "モバイル連絡先の詳細な手順",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7365dfaf745622db3f7c8a0457ef44ff0fd74b2d2afa9d68a1a76270922c727e"
}
---
dosyaには連絡先の選択画面や事前確認リストがありません。**連絡先を今すぐバックアップ**はOSが返すすべての連絡先をスキャンするため、先に端末のアドレス帳を確認してください。

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp" alt="対応項目、全連絡先の書き出し、キューに入った件数、クラウド上のvCardの確認を行うバックアップ前の手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>全連絡先をスキャンする前に端末の情報を確認し、キューに入った件数を完了と判断せず、アップロードされたvCardを確認してください。<a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 含まれる項目

dosyaは名前、名、姓、電話番号、メールアドレスを100件ずつ取得します。表示名がない場合は名と姓を組み合わせ、それもない場合は**名前なし**になります。空の電話番号やメールアドレスはスキップされ、空のラベルはotherになります。

vCardには元のアカウント、識別子、住所、組織、生年月日、メモ、関係、写真、カスタム項目は含まれません。アカウントの選択画面や連絡先ごとのチェックボックスはありません。

## 手順

1. 端末の連絡先アプリで、代表的な名前、必要な電話番号とメールアドレス、重複を確認してください。
2. 読み取り可能なすべての連絡先を書き出す前に、不要な情報や不完全な情報を修正してください。
3. 対象のdosyaワークスペースを選択し、**設定** → **連絡先**を開いてアクセスを許可してください。
4. **連絡先を今すぐバックアップ**を選択してください。**N件の連絡先をバックアップ中**はシリアライズされキューに入った件数であり、アップロードの証明ではありません。
5. キューが完了したら、**ファイル** → **Mobile Backup** → 端末名 → **連絡先**を開いてください。
6. 日付の付いたvCardを開いてください。5 MiB以下の場合、モバイルでは最大4件の名前と**ほかN件**、全件数が表示されます。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="アドレス帳全体のスキャンと、その後のvCard確認に使うdosyaモバイルアプリ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>アドレス帳のスキャンと、生成された連絡先ファイルの確認の両方にモバイルアプリを使ってください。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

保存されたvCardには、読み取り可能なすべての連絡先が含まれ、項目は対応する名前、電話番号、メールアドレスに限られます。プレビューの件数と表示された名前が、目的のアドレス帳と一致します。

確認するだけでは何も変更されません。元の連絡先を削除するとプロバイダーを通じて同期される場合があるため、必要に応じてそのプロバイダーの復旧ツールを使ってください。

## トラブルシューティング

- **選択画面が表示されない。** 現在の手順では読み取り可能なアドレス帳全体を書き出します。
- **件数が多すぎる。** 端末の連携アカウントと重複を確認してください。
- **項目がない。** 欠けている項目が対応する名前、電話番号、メールアドレスのいずれかを確認してください。
- **ファイルが届かない。** アップロード権限、容量、フォルダー、キューのエラーを確認してください。

## 関連ガイド

- [連絡先をバックアップする](/files/contacts-backup)
- [連絡先を復元する](/files/contacts-restore)
