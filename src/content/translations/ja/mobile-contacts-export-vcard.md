---
{
  "articleId": "hc-mobile-contacts-export-vcard",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでバックアップした連絡先をvCardとしてエクスポートする",
  "summary": "モバイルの連絡先バックアップVCFを作成し、正確なファイル名と内容を確認します。転送や復元に使う前にアップロード待ちのクラウドコピーを確認します。",
  "category": "files",
  "articleSlug": "mobile-contacts-export-vcard",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/src/backup/folders.tsを基にローカルで実装を確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "モバイル 連絡先 vCard エクスポート",
    "モバイル連絡先の応用操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0bd8f413992a8771dd5f91012dee80f6c6982fb29d9afd1246b07795f2b7bc3"
}
---
連絡先画面は端末のアドレス帳を1件のvCard 3.0ファイルとしてエクスポートし、アップロード待ちにします。この画面には独立した**Export vCard**ボタンや端末内の保存場所を選ぶ機能はありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" alt="連絡先へのアクセス許可、バックアップ操作、contacts-YYYY-MM-DD.vcfの作成、アップロード待ち、現在のワークスペースでのクラウド上の確認を示す手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイルのvCard作成手順：連絡先へのアクセスを許可し、現在のワークスペースを確認します。**Back up contacts now**で日付付きVCFを作成し、アップロードを待ってクラウド上のファイルを確認します。<a class="workflow-map-full" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

生成される名前は`contacts-YYYY-MM-DD.vcf`で、端末のローカル日付が使われます。同じ日に操作を繰り返すと、同じファイル名の別のアップロード項目が作られます。クラウドでのバージョン管理や名前の競合時の動作はアップロードサービスが処理します。

## 手順

1. **設定**を開き、現在のワークスペースで**連絡先**を選択します。
2. 権限の説明が表示されたら**連絡先へのアクセスを許可**をタップします。拒否した場合はシステム設定で権限を付与して戻ります。
3. バックアップ先は現在のワークスペースなので、エクスポート前にワークスペース名を確認します。
4. **連絡先を今すぐバックアップ**をタップし、**_N_件の連絡先をバックアップ中**の表示を確認します。
5. 待ち行列への追加を知らせるトーストをアップロード完了と判断せず、VCFのアップロードが完了するまでアップロードドックを確認します。
6. クラウドの**ファイル**で連絡先バックアップフォルダーを開き、日付付きVCFが存在し、想定した連絡先カードが表示されることを確認します。

### データと処理のタイミング

dosyaはアドレス帳を100件ずつ読み取ります。名前、電話番号、メールアドレスとそのラベルを、CRLF改行とvCard 3.0のエスケープ規則でシリアライズします。一時VCFをアプリのキャッシュに書き込み、MIMEタイプ`text/vcard`でアップロード待ちにします。

**前回のバックアップ**のタイムスタンプはアップロード待ちに入った時点で保存されます。この時点ではリモートへの転送が完了しているとは限りません。アップロードドックとクラウド上のファイルで完了を確認してください。権限を取得できない場合は**連絡先へのアクセス権限が拒否されました。**が表示されます。その他の失敗時には元のエラーまたは**連絡先をバックアップできませんでした。**が表示されます。

このバックアップではワークスペース内にファイルが作成されます。ファイル、Drive、メールなどのアプリにコピーを置くには、完成したVCFをdosyaで開き、ロックモードに応じてビューアーの保存または共有操作を使用してください。

## 確認できる結果

端末から返された連絡先を含む日付付きVCFが1件、現在のワークスペースの連絡先フォルダーへのアップロード待ちになります。アップロードが完了し、クラウドコピーを開けることを確認してから転送や復元に使用してください。

## 関連ガイド

- [連絡先をバックアップ](/files/contacts-backup)
- [連絡先を復元](/files/contacts-restore)
