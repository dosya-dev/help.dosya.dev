---
{
  "articleId": "hc-mobile-contacts-restore-duplicates",
  "locale": "ja",
  "revision": 1,
  "title": "復元時の連絡先の重複を防ぐ",
  "summary": "最初にVCFと端末を確認し、連絡先の意図しない重複を防ぎます。現在dosyaはプレビュー、統合、重複排除を行わず、すべてのカードを追加します。",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.tsを基にローカルで実装を確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "モバイル 連絡先 復元 重複",
    "モバイル連絡先の応用操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "14b61fe210632caad131cb846197a3d37d406e2a60cf03192d973392bbc24c7f"
}
---
dosyaの連絡先復元には、重複のプレビュー、照合ルール、統合オプション、既存の連絡先をスキップする操作はありません。VCF内のすべてのカードを解析し、それぞれについてOSの連絡先追加APIを呼び出します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" alt="復元前の確認、既存の連絡先は統合されないという警告、1回の復元操作、結果の件数、端末側での整理を示す手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>重複を防ぐ連絡先の復元手順：最初にVCFと現在のアドレス帳を確認し、1回復元して正確な件数を確認します。dosyaは重複を排除しないため、連絡先アプリで整理します。<a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

同じファイルを2回復元すると、すべての連絡先の別のコピーが作られることがあります。一部の連絡先だけが追加され、残りが失敗することもあります。すぐにファイル全体を再試行すると、追加に成功した連絡先が重複する場合があります。

## 手順

1. dosyaでVCFを開き、**_N_件の連絡先を表示**を使って件数、名前、電話番号、メールアドレスを確認します。
2. 開始前に、特徴のある複数の項目を端末の連絡先アプリと比較します。
3. 現在のワークスペースと目的のVCFを確認します。連絡先画面では最新のバックアップが自動的に選ばれます。
4. **最新のバックアップから復元**または**その他** → **スマートフォンに復元**を1回だけタップします。
5. 次の操作を安全に行えるか判断する前に、**連絡先を_N_件追加しました。_M_件は追加できませんでした。**の正確な結果を記録します。
6. 端末の連絡先アプリの重複管理ツールで追加された連絡先を確認し、統合します。dosyaでは一括処理を元に戻したり統合したりできません。

### 一部の追加に失敗した場合

連絡先は順番に処理されます。追加に成功した連絡先は端末に残ります。追加に失敗すると失敗数が増え、次のカードの処理に進みます。トランザクションや自動ロールバックはありません。

再試行する前に、連絡先アプリに表示された項目と表示されなかった項目を確認してください。権限の拒否が原因の場合は、先に連絡先へのアクセスを許可します。追加済みの項目を確認せずに復元を繰り返すと、項目が重複することがあります。

### 比較の限界

バックアップには名前、電話番号、メールアドレス、ラベルが保存されます。2枚のカードが同じ人物を表すと証明できる永続的なdosyaの連絡先IDは含まれません。そのため、名前が似ていても電話番号が異なる連絡先を自動で統合するのは安全ではありません。

## 確認できる結果

dosyaが追加できる解析可能なカードはそれぞれ端末の新しい連絡先になり、トーストに成功数と失敗数が表示されます。既存の連絡先は変更されませんが、重複する可能性があります。端末の連絡先ツールで確認または統合してください。

## 関連ガイド

- [連絡先をバックアップ](/files/contacts-backup)
- [連絡先を復元](/files/contacts-restore)
