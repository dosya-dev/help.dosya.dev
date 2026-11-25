---
{
  "articleId": "hc-mobile-contacts-account-scope",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルの連絡先を1つのアカウントに限定してバックアップする",
  "summary": "モバイルでバックアップされる連絡先の範囲とアカウントを選択できない理由、VCFを利用する前に出力件数を確認する方法を説明します。",
  "category": "files",
  "articleSlug": "mobile-contacts-account-scope",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/backupContacts.tsを基にローカルで実装を確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "モバイル 連絡先 アカウント 対象範囲",
    "モバイル連絡先の応用操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ad6494159c4558112e4850d98bf12cbfdab981a6353ef3c662c79b5050a5069"
}
---
dosyaにはデバイス、Google、iCloudなどの連絡先元アカウントを選ぶ機能はありません。**連絡先を今すぐバックアップ**は、許可された範囲でOSの連絡先APIからdosyaに返された連絡先をすべて読み取ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" alt="連絡先へのアクセス許可、アカウント選択欄がないこと、連絡先のバックアップ操作、表示される件数と現在のワークスペースの保存場所を示す手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>連絡先の対象範囲を確認する手順：連絡先へのアクセスを許可し、現在のワークスペースを確認します。連絡先元アカウントは選択できません。返された連絡先をすべてバックアップし、件数を確認します。<a class="workflow-map-full" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

端末の連絡先アプリが複数のアカウントをまとめている場合、VCFにはそれらすべての連絡先が含まれることがあります。アカウントのラベルや識別子はdosyaの正規化された連絡先モデルには含まれません。

## 手順

1. **設定**を開き、**連絡先**を選択します。権限の説明を読み、**連絡先へのアクセスを許可**をタップします。
2. アクセスを拒否した場合は、端末のシステム設定で連絡先へのアクセスを許可し、dosyaに戻ります。
3. バックアップ前にワークスペース切り替えを使ってください。この画面は現在のワークスペースに1件のVCFを書き込みます。
4. この画面には連絡先元アカウントのフィルターがないため、dosyaの外で端末に表示される連絡先の取得元を確認します。
5. **連絡先を今すぐバックアップ**を1回タップし、**_N_件の連絡先をバックアップ中**の表示を待ちます。
6. 現在のワークスペースの連絡先バックアップフォルダーを開き、新しい`contacts-YYYY-MM-DD.vcf`ファイルを確認してから、対象を限定したバックアップとして使用してください。

### 出力される内容

dosyaはOSから連絡先がもうないと通知されるまで、100件ずつ取得します。返された各連絡先について、表示名、提供されている場合は名と姓、空でない電話番号とメールアドレスを保持します。電話番号やメールアドレスのラベルがない場合は`other`、使用できる名前がない連絡先は**名前なし**になります。

ファイルはvCard 3.0形式です。元の所属アカウントを含め、この正規化された項目以外はこのバックアップでは出力されません。成功件数は読み取った連絡先の数であり、1つのアカウントからのみ取得したことを示すものではありません。

### 1つのアカウントだけをバックアップする場合

dosyaを起動する前に、端末の連絡先アカウントの表示設定やエクスポートツールで必要な連絡先の集合を用意し、生成されたVCFを確認してください。dosya自体にはアドレス帳のアカウントを1つ選択したり記憶したりする機能はありません。端末の同期動作を理解していない場合は、バックアップの内容を変えるためだけに連絡先アカウントを無効化または削除しないでください。

## 確認できる結果

日付付きのVCFが1件、現在のワークスペースへのアップロード待ちになります。トーストには含まれたOSの連絡先の数が表示されます。表示可能な連絡先すべてのバックアップであり、Google、iCloud、Exchange、デバイスのいずれか1つのアカウントには限定されません。

## 関連ガイド

- [連絡先をバックアップ](/files/contacts-backup)
- [連絡先を復元](/files/contacts-restore)
