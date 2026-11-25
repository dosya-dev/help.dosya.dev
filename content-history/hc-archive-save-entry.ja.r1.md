---
{
  "articleId": "hc-archive-save-entry",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブ内の項目をdosyaに保存する",
  "summary": "対象のアーカイブ内の項目を新しいdosyaファイルとして保存し、許可された保存先を選びます。サイズ、権限、容量、失敗時のルールも確認します。",
  "category": "files",
  "articleSlug": "archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/web/src/lib/archive-save.ts、apps/api/src/pages/api/files/[id]/archive/save.ts、apps/api/src/lib/files/download-gate.ts、apps/api/src/lib/ingest/register.tsを使用してローカルで検証しました。本番環境での動作は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "アーカイブ内の項目を保存",
    "アーカイブツール",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5675d72e65a714ba8a87a4f0ccde5d32ef8f7228c0fba3c6297706594d26c93"
}
---
**「dosya」に保存**は対象のアーカイブ内の項目を1件、同じワークスペースに通常のクラウドファイルとして展開します。元のアーカイブから項目は削除されません。同名ファイルが存在する場合は、新しい項目に重複を避ける接尾辞が付きます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" alt="選択された1件の項目、保存先の選択画面、保存されたdosyaファイルを示すクラウドへの展開の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>確認済みの項目を1件選び、許可されたクラウドフォルダーを選択して、保存操作で返された名前を確認してください。<a class="workflow-map-full" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 必要な条件

元のアーカイブを表示でき、項目のダウンロードと同じデータコピーの可否確認を通過する必要があります。アーカイブ自体が閲覧専用にロックされている場合や上位フォルダーがブロックされている場合は展開できません。この操作にはロールの`download_files`権限は別途必要ありません。保存にはワークスペースの**ファイルをアップロード**権限が必要です。フォルダーに制限されたメンバーは、割り当てられた基点内だけを保存先に選べ、ワークスペースのルートは選べません。保存先は存在し、表示可能で、内容を受け入れられる必要があります。完全にロックされたフォルダーとロックされたWordPressバックアップフォルダーには書き込めません。

選択する項目はSTOREまたはDEFLATE方式で、パスワード保護されておらず、4 GiB以下である必要があります。プラン、認証情報のファイルサイズポリシー、ストレージの残容量、送信容量、同時転送数の上限によって、実際の上限がさらに低くなる場合があります。

## 手順

1. アーカイブを開いて目的の行を探し、表示名と展開後のサイズを想定する内容と比較します。
2. ファイルを選択し、操作バーの**「dosya」に保存**を選びます。
3. **フォルダーに保存**で許可された保存先に移動し、**ここに保存**を選択します。ルートを選べるのはフォルダーに制限されていないメンバーだけです。
4. **「dosya」に保存しました。**が表示されるまで待ちます。詳細には、重複を解消するために追加された接尾辞を含め、保存先に実際に登録された名前が表示されます。
5. 保存先フォルダーを開き、新しい項目をプレビューします。使用する前に、返されたサイズと内容をアーカイブ内の項目と比較してください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="展開されたdosyaファイルと選択したアーカイブ内の項目のプレビューを比較する保存済み画像の例。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>展開後に新しく保存された項目をプレビューし、登録だけでなく内容も確認してください。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 失敗時の対処

**You don't have upload permission in this workspace**の場合はロールの変更が必要です。**Destination folder not found**は選択したフォルダーが削除された、非表示になった、または使用できないことを示します。選択画面を開き直し、使用可能な場所を選択してください。ロックされた保存先では`folder_locked`で拒否されます。**This entry is larger than 4 GiB. Download the archive to extract it.**は別のクラウドフォルダーを選んでも解決できません。

サーバーはストリーミング中に申告された項目の長さを検証します。**This entry's data does not match its declared size; the archive is malformed.**の場合は修正済みの元アーカイブが必要です。**Could not write the extracted file to storage**は登録が完了しなかったことを示します。サービスは途中まで作成されたオブジェクトの削除を試みるため、再試行する前に保存先を確認してください。

1件の項目の保存は、画面上は不可分の操作です。成功すると新しいファイルが作成され、アーカイブの展開メタデータを含む`file_uploaded`アクティビティが記録されます。元のアーカイブは変更されません。後で保存したコピーを削除すると、そのファイルに通常のゴミ箱と保持の動作が適用されます。

フォルダーまたは**すべて「dosya」に保存**の場合は、ロールに**フォルダーを作成**権限も必要です。クライアントは最大500件の対象ファイルを処理し、まとめ用フォルダーと階層内のフォルダーを作成してから、項目を順番に保存します。キャンセルすると次のファイルの前で停止し、作成済みのフォルダーとファイルは残ります。パスワード保護された項目や非対応の項目はスキップされ、後の項目が失敗しても先に成功した保存は取り消されません。

## 結果

選択した許可済みフォルダーに、安全な名前と申告されたバイト数を持つ独立したdosyaファイルとして項目が表示されます。アーカイブとそのバージョンは変更されません。

## 関連ガイド

- [アーカイブを確認する](/files/archive-preview)
- [ファイルをプレビューする](/files/preview-files)
