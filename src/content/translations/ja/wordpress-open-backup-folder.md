---
{
  "articleId": "hc-wordpress-open-backup-folder",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressサイトのバックアップフォルダーを開く",
  "summary": "接続されたサイトのdosyaフォルダーを開き、生成されたパスと保存済みバックアップを確認して、フォルダーを開く操作がない場合に安全に対応します。",
  "category": "integrations",
  "articleSlug": "wordpress-open-backup-folder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。本番環境のフォルダーやバックアップは変更していません。確認先：apps/web/src/pages/integrations/wordpress.tsx；apps/web/src/pages/integrations/wordpress.test.tsx；apps/api/src/pages/api/wp/sites/index.ts；apps/api/src/pages/api/wp/connect/authorize.ts；apps/api/src/lib/wp/names.ts；apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php；apps/wordpress/src/Wp/Admin/templates/partials/connect-card.php。画像は手順図と概要画像であり、実際のストレージデータではありません。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress バックアップフォルダーを開く",
    "WordPress バックアップ操作",
    "WordPress バックアップフォルダー",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f9625c1221b8312e624346babc19f130289b72d54c00df90562a00d8b5a8b4a"
}
---
承認された各WordPress接続には`WordPress Backups`の下に専用のフォルダーが作成されます。似た名前のサイトのバックアップを誤って開かないよう、接続サイトの行から開いてください。

<figure class="help-screenshot"><a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp" alt="確認したWordPressサイトの行からdosya Files内のそのサイトのバックアップフォルダーを開く手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>まずサイト名とホストを照合してください。**Open folder**はその接続に記録されたルートフォルダーを直接開きます。<a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 最初にサイトを承認したdosyaアカウントで**連携 → WordPress**を開いてください。
2. **接続済みの「WordPress」サイト**で太字のサイト名と小さく表示されたホストの両方を照合してください。本番、ステージング、複製サイトの取り違えを防げます。
3. その行の**フォルダーを開く**を選択してください。この操作は接続サイトのレコードに`root_folder_id`がある場合のみ表示され、dosya Filesでそのフォルダーが選択された状態で開きます。
4. パンくずとフォルダー名を確認してください。接続時に`WordPress Backups/<site name> (<host>)`が作成され、名前が重複する場合は他サイトのフォルダーを再利用せず、`(2)`、`(3)`など空いている接尾辞が付きます。
5. その場所の通常のファイルを確認してください。セットをダウンロードまたは復元する前にバックアップの時刻と容量をWordPressの**Backups**タブと比較してください。
6. wp-adminから同じ格納先を開くには**dosya Backup → dosya**を開き、**Open in dosya ↗**を選択してください。その**Folder**の値がWebアプリの格納先と一致するはずです。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="接続サイトのフォルダー操作に進むWordPress連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>WordPress連携の概要から始め、重複している可能性のあるサイト名を検索せず行の格納先を使用してください。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

選択したWordPressサイトに割り当てられたルートがdosya Filesで開き、表示されるサイトフォルダーのパスが確認した接続と一致します。フォルダーを開くだけではバックアップやWordPressの復元は開始されず、保持設定も変更されません。

## Open folderがない、または格納先が違う場合

- **フォルダーを開く**がない場合、サイト一覧がルートフォルダーIDを受け取っていません。ページを更新し、wp-adminの**dosya Backup → dosya**で**The site's folder in dosya no longer exists. Connect the site again.**を確認してください。
- 別のワークスペースメンバーでサインインした場合、このページは接続したdosyaアカウントのサイトを表示するため、サイトが表示されないことがあります。
- フォルダーが削除された場合、再接続すると新しい制限付きキーと一意の名前のフォルダーが作成されます。削除されたファイルは再作成できません。
- ホストやサイト名が想定と異なる場合はダウンロードや復元を行わず、接続サイト一覧の複製に関する警告を確認してください。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [WordPressバックアップを管理する](/integrations/wordpress-backups)
