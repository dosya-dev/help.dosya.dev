---
{
  "articleId": "hc-file-origin-details",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルの取得元を確認する",
  "summary": "取得元、アップロード者、日付、リージョン、インポート元、アカウントのメタデータを正しく読み取り、コピーによって記録された作成イベントがどう変わるかを確認します。",
  "category": "files",
  "articleSlug": "file-origin-details",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/components/file-detail-panel.tsx、apps/web/src/lib/helpers.ts、apps/web/src/lib/file-columns.tsx、apps/api/src/pages/api/files/[id]/copy.tsと照合しました。本番環境のメタデータは照会していません。",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ファイル 取得元 詳細",
    "ファイルの詳細とコピー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "31776e56b0e98004fb403afc877a2092603a8addd9ad48a00828af17170689f0"
}
---
**元**は現在のファイルレコードを作成したクライアントまたはプロトコルを示します。運用上役立つメタデータですが、永続的な管理履歴やファイルの以前のフォルダーを示すものではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" alt="ファイルのDetailsを開き、取得元、アップロード者、作成日時のメタデータを確認し、想定した取り込み経路と一致するか調べるライトとダークの4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>テーマに対応した手順図は、ファイルがdosyaに取り込まれた経路の調査に使うメタデータ項目を示しています。<a class="workflow-map-full" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**表示される項目。** ビューアーの**詳細**タブには、**サイズ**、**種類**、**リージョン**、**アップロードした人**、**作成日時**、**変更日時**が常に表示されます。**元**はレコードに値が保存されている場合のみ、**同期済み**は同期されたファイルにのみ表示されます。ファイル一覧の詳細パネルには、インポート固有の**ソース**と**アカウント**も表示される場合があります。**情報を表示**には保存場所とバージョンの詳細が含まれますが、一般的な取得元の項目は表示されません。

## 手順

1. ファイルのプレビューを開き、**詳細**を選択してください。似た名前のコピーを調べないよう、ファイル名とファイルIDを確認してください。
2. **元**がある場合は、**アップロードした人**、**作成日時**、**変更日時**と併せて確認してください。dosyaは保存された値を**Web**、**デスクトップアプリ**、**モバイル**、**CLI**、**WebDAV**、**S3**、**FTP**、**インポート**のいずれかに対応付けます。取得元が保存されていない場合、プレビューには行が表示されません。空でない不明な値は`-`と表示されます。ファイル一覧の取得元列でも、値がない場合や不明な場合は同様です。
3. インポートした項目では、ファイル一覧の詳細パネルを開き、**ソース**と**アカウント**を比較してください。これらはインポート接続を示す項目で、一般的な取得元のラベルとは別です。
4. **リージョン**と**同期済み**を比較し、それぞれが示す内容を確認してください。以前のフォルダーや、dosyaの外で元のデータを作成した人物は分かりません。
5. コピーされた項目では、元のタイムスタンプやコンテンツのハッシュが内部で保持されている場合でも、コピーの取得元にはコピーに使ったクライアント、アップロード者には操作したユーザーが表示されます。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="画像ビューアー内のCampaign overview.pngと、容量、種類、リージョン、アップロード者、作成日時、更新日時、Origin: Webを示す英語のDetails。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>スクリーンショットには、ファイルの取り込み元と現在のレコードの詳細を読み取るためのメタデータパネルが表示されています。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**確認できない来歴を推測しないでください。** 取得元には共有した人の名前は表示されず、コンテンツの所有権の証明、すべての転送経路の保持、移動履歴の記録も行いません。ファイルの移動ではフォルダー参照だけが変わり、取得元は保持されます。コピーでは新しいレコードが作成され、新たな取り込みイベントとなります。

**項目がない場合やダッシュが表示される場合。** プレビューに行がない場合、レコードに取得元が保存されていません。ファイル一覧のダッシュは値がないか、現在のラベル対応表で不明であることを意味します。さらに調べるには、インポートの**ソース**と**アカウント**、アップロード者、タイムスタンプ、監査記録、または元のクライアントのログを使用してください。

## 期待される結果

このファイルレコードを作成したクライアントの種類を特定し、アップロード者、インポート接続、ストレージリージョン、同期状態、フォルダー履歴と区別できます。

## 関連ガイド

- [プレビューでファイルの詳細を確認する](/files/preview-files)
- [取得元のレコードを変えずにファイルを整理する](/files/organize-files)
