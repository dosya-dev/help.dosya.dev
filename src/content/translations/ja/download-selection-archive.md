---
{
  "articleId": "hc-download-selection-archive",
  "locale": "ja",
  "revision": 1,
  "title": "選択したファイルをZIPアーカイブとしてダウンロードする",
  "summary": "さまざまなファイルを組み合わせて選択し、Download ZIPでダウンロードします。複数のアーカイブが作成される条件や、容量、件数、権限のエラーへの対処方法を確認します。",
  "category": "uploading",
  "articleSlug": "download-selection-archive",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/web/src/lib/archive-download.ts、apps/api/src/pages/api/files/download-archive.tsで選択操作、分割、メッセージ、アーカイブのストリーミング動作を確認しました。ローカルリポジトリの証拠のみを使用し、本番環境へのリクエストは行っていません。2026-10-23の限定的なコード確認：apps/api/src/pages/api/files/download-archive.ts、apps/api/src/lib/archive-entries.ts、apps/api/src/lib/workspace-do/repo/gates.tsを確認しました。ZIPは個人に付与された上位フォルダーの権限を尊重しますが、ファイル自体のモードがview_onlyまたはfull_lockの場合は常に除外します。個人によるファイルのプレビュー解除では保存されたモードは変わりません。記事全体の元のレビュー日を維持しています。本番環境でのダウンロードは行っていません。",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "選択したファイルをダウンロード",
    "ZIPをダウンロード",
    "複数のZIPダウンロード",
    "クラウドファイルのダウンロード"
  ],
  "sourceRevision": 7,
  "sourceHash": "c2c552bd418a37fdb38a8d07639e679570ff45859331eb335528f218053470f5"
}
---
選択した複数のファイルやフォルダーをローカルに1回でまとめてダウンロードするには**ZIPをダウンロード**を使用してください。dosyaはZIP全体をページのメモリ内に構築する代わりに、各アーカイブをブラウザにストリーミングします。

この操作はワークスペースのロールに**download_files**権限がある場合にのみ表示されます。アーカイブの作成時には、ロックされたコンテンツと非表示のコンテンツが保護されます。ダウンロードできないファイルやサブツリーは、名前を明かさずに除外されます。対象となる内容を選択する前に、許可されたパスワード保護付きの上位フォルダーのロックを解除してください。ファイル自体のモードが**パスワード**または**閲覧のみ**の場合、個人のプレビュー用ロックを解除しても除外されたままです。ZIPに含めるには、権限のある管理者がそのファイルのロックを意図的に解除する必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" alt="dosyaでファイルを選択し、Download ZIPからブラウザでアーカイブを準備して、予定した各項目を確認する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>目的の行を選択してDownload ZIPを開始し、クラウド上のコピーを共有または削除する前に、作成されたアーカイブを確認してください。<a class="workflow-map-full" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**を開き、対象の項目があるワークスペースとフォルダーに移動してください。
2. 各ファイルまたはフォルダーを選択してください。一括操作バーに選択件数が表示されます。
3. 強調表示された名前を確認し、**ZIPをダウンロード**を選択してください。
4. 確認メッセージを読んでください。アーカイブが1つの場合は**ダウンロードを開始しました。**と「Your ZIP is being prepared by the browser.」が表示されます。選択件数が多い場合は「Too many items for one file - arriving as *N* ZIPs.」と表示されることがあります。
5. ブラウザのダウンロード一覧で、予定されたすべてのZIPが完了したことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="dosyaのFiles画面で複数の行を選択し、一括操作バーでDownload ZIPを使用できる状態。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>一括操作バーは選択されたファイルとフォルダーのIDをアーカイブのダウンロードに送ります。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 選択内容が複数のZIPに分割される場合

ブラウザの1回のダウンロードリクエストには、選択したIDを最大**300件**含められます。それを超える選択はIDが最大300件ずつになるように分割され、フォルダーとファイルは別々のパートにまとめられます。1回の操作で開始できるダウンロードは最大**20件**です。

必要なパートが20件を超える場合は、何も開始されません。**ダウンロード中に問題が発生しました。**には必要なパート数と、上限が20件であることが表示されます。選択の一部を解除して残りをダウンロードし、解除した項目についても同じ操作を繰り返してください。

作成される各ZIPにはサーバーの上限も適用されます。アーカイブごとに、含められるファイルは最大**10,000件**、元ファイルの合計容量は最大**5 GiB**です。選択したフォルダーでは、そのツリー内でダウンロードできるすべてのファイルが数えられるため、選択行が1つでもいずれかの上限を超えることがあります。

## ZIPに含まれる内容

直接選択したファイルはアーカイブのルートに配置されます。選択したフォルダーの名前は、含まれるファイルのパスに残ります。配下の空のフォルダーにはZIPの項目が作成されません。2つの項目のパスが同じになる場合、後の名前には`report (2).pdf`のように番号が付き、最初のコピーは置き換えられません。dosyaは添付ファイル名として`dosya-download.zip`を指定します。

## 選択が拒否された場合や不完全な場合の対処

- **「Too many files to archive at once (max 10000)」**: 選択するフォルダーを減らすか、大きなサブツリーを別にダウンロードしてください。
- **「Archive too large (max 5 GiB)」**: 元ファイルの合計容量が5 GiB未満になるように項目を小さなグループに分けてください。
- **「You don't have download permission」**: ワークスペースの管理者に、ファイルのダウンロードを含むロールを依頼してください。再試行してもロールの制限は回避できません。
- **「No items found」**: Filesを更新してください。IDが解決できなくなったか、要求したコンテンツがすべて現在の表示からは非表示またはロックされている可能性があります。
- **「This folder/file is outside the folder you're confined to」**: メンバーのアクセス先として割り当てられたフォルダーに戻り、その範囲内のコンテンツを選択してください。
- **「Nothing to download - the selection contains no files」**: ダウンロード可能なファイルを含む行を選択してください。
- **複数パートの一部しかダウンロードが開始されない**: **ダウンロード中に問題が発生しました。**の通知には件数が表示されますが、失敗したIDは表示されません。元のチェックリストを使って把握している小さなグループごとに再実行し、生成されたパスを確認して、ローカルコピーの重複を避けてください。

## 操作後の状態

予定されたすべてのZIPがブラウザで完了した状態になります。それぞれを信頼できるアーカイブツールで開き、選択内容のうちダウンロード可能と想定されるファイルのパスと照合してください。含まれる入れ子の各フォルダーから少なくとも1件のファイルを開いてください。ストリーミング中にオブジェクトがストレージからなくなった場合、ZIPにはそのファイルの代わりに`MISSING - <original filename>.txt`が入ります。元のファイルを単独でダウンロードし、それもできない場合はサポートに連絡してください。

## 関連ガイド

- [ファイルを個別にダウンロードする](/uploading/download-files)
- [共有前にアーカイブを確認する](/uploading/verify-downloaded-archive)
