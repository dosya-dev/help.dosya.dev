---
{
  "articleId": "hc-archive-browse",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブ内のフォルダーを閲覧する",
  "summary": "ZIP、ISO、IMG内のフォルダーを展開せずに閲覧し、項目を絞り込みます。dosyaの一覧の上限と途中までしか表示されない結果について説明します。",
  "category": "files",
  "articleSlug": "archive-browse",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/desktop/src/renderer/components/files/ArchiveViewer.tsx、apps/web/src/lib/archive-tree.ts、apps/api/src/lib/zip/central-directory.ts、apps/api/src/lib/container/iso/directory.tsを用いてローカルで検証しました。本番環境で動作は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "アーカイブ 閲覧",
    "アーカイブツール",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ba601d1236cda44ffd910a5e068d8b24677f7bda14235e593831853e1053669"
}
---
アーカイブツリーでは、dosyaのフォルダーを作成したり項目のバイト列をコピーしたりせずに、入れ子のパスを確認できます。ブラウザとデスクトップでは折りたたみ可能なツリーを使用し、モバイルでは1階層ずつ表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-browse-workflow-map-2026-10-14.webp" alt="閉じたフォルダー、名前のフィルター、入れ子の結果、一覧が途中で切れたことを示す通知を含むアーカイブの閲覧画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>必要なフォルダーだけを展開し、フィルターを使用して、アーカイブを展開せずに一致する子項目を表示します。 <a class="workflow-map-full" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## ツリーの仕組み

サービスはZIPの中央ディレクトリ記録またはISO 9660のディレクトリ記録を読み取り、安全に表示できる項目を返します。呼び出し元が指定した展開先パスではなく、ディレクトリのインデックスで項目を指定します。画面は整形された名前からフォルダーを構築します。閲覧によって変わるのはローカルの画面状態だけで、ストレージ内のアーカイブは展開されません。

各フォルダーは最初は閉じており、下位階層にあるファイルの数が表示されます。開くことができるファイルには非圧縮時のサイズが表示されます。パスワード保護された項目にはロックが付き、非対応の圧縮方式には別の利用不可マークが表示されます。無効な行にもフォーカスできるため、キーボードやスクリーンリーダーの利用者は拒否された理由を確認できます。

## 手順

1. アーカイブを開き、読み込み中の行が**アーカイブの内容**に変わるまで待ちます。
2. フォルダー行を選択するか、キーボードでフォーカスを合わせてEnterまたはSpaceを押し、展開します。より深い階層でも繰り返します。
3. 同じ行をもう一度選択すると、その階層が折りたたまれます。フォルダーを閉じてもアーカイブのデータは失われず、変更もされません。
4. 名前を探すには**項目を絞り込み**に名前の一部を入力します。大文字と小文字は区別されません。一致したファイルが表示され、検索に必要な親フォルダーが自動的に開きます。
5. 入力欄を消去すると、手動で開いたフォルダーの状態に戻ります。フィルターはファイルの内容を検索しません。
6. ツリーの下部に**Showing the first X of Y entries**と表示された場合、結果は不完全です。表示された範囲で目的の名前を確認するか、アーカイブ全体をダウンロードしてローカルで完全な一覧を確認してください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="項目ツリーで入れ子のパスをたどった先の内容を示す画像ファイルの例。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>入れ子のパスをたどった後、末端のファイルを選び、表示された内容とその枝に表示されたファイル名を比較してください。 <a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 制限と特殊なアーカイブ

応答に含まれる項目は最大20,000件です。ZIPとISOのディレクトリ処理は16 MiB、デコード済みの名前全体は2 MiB、ISOの探索はディレクトリの読み取り400回を上限とします。名前の容量または項目数が上限を超えると、一覧が途中で切れる場合があります。より大きいディレクトリ構造では、代わりに413が返され、アーカイブのダウンロードを求められる場合があります。

結果が空の場合は**このアーカイブには何も入っていません。**と表示されます。アーカイブが実際に空の場合と、安全なツリーを構築する際に使用できない表示名が除外された場合があります。dosyaに空のフォルダーが作成されることはありません。

目的のパスが見つからない場合は、まず**項目を絞り込み**を消去し、親フォルダーを開き直して、一覧が途中で切れたことを示す通知を確認してください。次に、目的のファイルバージョンを開いているか確認します。サーバーのディレクトリ制限により完全な一覧が表示されない場合は、元のアーカイブをダウンロードしてローカルで確認してください。

## 期待される結果

ビューアーに返された階層が表示され、目的の項目にアクセスできます。ファイルをプレビュー、ダウンロード、保存するまで項目のバイト列は移動せず、閲覧自体によってクラウドストレージが変更されることはありません。

## 関連ガイド

- [アーカイブを確認する](/files/archive-preview)
- [ファイルをプレビューする](/files/preview-files)
