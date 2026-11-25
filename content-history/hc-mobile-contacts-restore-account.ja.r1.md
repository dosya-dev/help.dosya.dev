---
{
  "articleId": "hc-mobile-contacts-restore-account",
  "locale": "ja",
  "revision": 1,
  "title": "端末の適切なアカウントに連絡先を復元する",
  "summary": "モバイルでワークスペースの最新VCFを復元します。アカウントを選択できないことを理解し、端末の連絡先アプリで追加と失敗を確認します。",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-account",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.tsを基にローカルで実装を確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "モバイル 連絡先 復元 アカウント",
    "モバイル連絡先の応用操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "1f3df700e3063232aa4d957d46a39f72e432f56c429287a3f8df9be699866050"
}
---
**最新のバックアップから復元**はOSの連絡先APIを通じて連絡先を追加します。dosyaには復元先アカウントの選択欄がなく、各連絡先の作成時にGoogle、iCloud、Exchange、デバイスのアカウント識別子を渡しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" alt="現在のワークスペース、最新バックアップからの復元、復元先アカウント選択欄がないこと、追加数と失敗数、連絡先アプリでの確認を示す手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>連絡先の復元手順：ワークスペースを確認し、最新のVCFを復元します。dosyaではアカウントを選択できません。結果の件数を読み、端末のアプリで確認します。<a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

新しく作成された連絡先の保存場所は、端末の連絡先設定とプラットフォームの動作に従って決まります。保存先のアカウントが重要な場合は、復元前にOSで優先またはデフォルトの連絡先アカウントを設定してください。

## 手順

1. 端末の連絡先設定で、新規連絡先に使われるデフォルトアカウントを確認します。
2. dosyaの**設定**を開き、**連絡先**を選択して連絡先へのアクセスを許可します。
3. 現在のワークスペースを確認します。**最新のバックアップから復元**はそのワークスペースの連絡先フォルダーを検索します。
4. **最新のバックアップから復元**を1回タップし、連絡先が順番に追加される間、アプリを開いたままにします。
5. **_N_件の連絡先を追加しました**または**連絡先を_N_件追加しました。_M_件は追加できませんでした。**を確認します。1件のカードの追加に失敗しても、後続のカードは処理されます。
6. 端末の連絡先アプリを開き、対象アカウントと、復元された複数の名前、電話番号、メールアドレスを確認します。

### 選択されるバックアップ

dosyaは連絡先フォルダー内のファイルを最大500件一覧し、名前が`.vcf`で終わるファイルに絞り、`created_at`の値が最新のものを選びます。このボタンではプレビューは表示されず、古いファイルを選択することもできません。特定のVCFを復元するには、dosyaでそのファイルを開き、**その他** → **スマートフォンに復元**を使用してください。

### 復元される内容

シンプルなバックアップ解析処理は、表示名、名と姓、電話番号、メールアドレスとそのラベルを復元します。各項目はPerson連絡先として追加されます。この処理は追加のみで、ロールバックはありません。不要な結果は連絡先アプリで削除してください。

権限が拒否された場合、dosyaは**連絡先へのアクセス権限が拒否されました。**を表示します。連絡先フォルダーまたはVCFがない場合は**連絡先のバックアップが見つかりません。**を表示します。一部だけ処理された場合、追加済みの連絡先は取り消されず、追加できなかった件数が数えられます。

## 確認できる結果

選択されたVCFの解析可能な連絡先が端末に追加され、追加数と失敗数が正確に表示されます。dosyaには復元先アカウントの選択機能がないため、保存場所はOSの連絡先作成時の動作に従います。

## 関連ガイド

- [連絡先をバックアップ](/files/contacts-backup)
- [連絡先を復元](/files/contacts-restore)
