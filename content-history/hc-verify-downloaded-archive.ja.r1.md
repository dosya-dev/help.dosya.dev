---
{
  "articleId": "hc-verify-downloaded-archive",
  "locale": "ja",
  "revision": 1,
  "title": "ダウンロードしたdosyaのZIPアーカイブを確認する",
  "summary": "ZIPのダウンロード完了を確認し、パスとファイル数をクラウド上の選択内容と比較します。共有する前に重複名の変更やオブジェクト欠落の通知を確認します。",
  "category": "uploading",
  "articleSlug": "verify-downloaded-archive",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/api/src/lib/archive-entries.ts、apps/api/src/lib/archive-stream.ts、apps/web/src/lib/archive-download.tsでアーカイブ名、パスの重複処理、オブジェクト欠落の通知を確認しました。ローカルのリポジトリのみを根拠とし、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-download-selection-archive",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "ZIP ダウンロード 確認",
    "ダウンロード アーカイブ 検証",
    "アーカイブ ファイル 欠落",
    "クラウド バックアップ 確認"
  ],
  "sourceRevision": 6,
  "sourceHash": "1172ccfb95773e88392677f52eccc8dddf715be8e8a8518790572c65933b2b76"
}
---
アーカイブを共有したり、クラウドの元ファイルを削除したり、バックアップとして扱ったりする前に確認してください。ブラウザに**ダウンロードを開始しました。**と表示されても、アーカイブの準備が始まったことを示すだけで、すべてのデータがローカルストレージに届いた証拠にはなりません。

dosyaは`dosya-download.zip`というファイル名を付けます。複数のアーカイブをリクエストした場合は、ブラウザの完了済みダウンロード一覧と元の選択内容の控えを使い、それぞれのローカルコピーの中身を識別してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" alt="ブラウザの完了状態、想定したフォルダーパス、サンプルの読み取り、欠落ファイルの通知を確認したdosyaのZIP。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>完了、構造、件数、内容の読み取りは別々に確認します。アーカイブを利用する前に4つすべてを確認してください。<a class="workflow-map-full" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ブラウザのダウンロード一覧を開き、想定した時刻に開始したアーカイブを探します。
2. ブラウザがダウンロード完了と表示するまで待ちます。
3. 失敗、キャンセル、ブロックされていないことを確認します。完了していない場合は、表示された原因を解消してからdosyaでアーカイブのダウンロードをやり直します。
4. 完成したZIPを管理できるフォルダーに移してから展開します。一時ダウンロード場所の未完成コピーは開かないでください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="完成したZIPアーカイブとの比較に使うdosyaでの元の複数選択。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ローカルのアーカイブがすべての比較に合格するまで、元の選択内容の記録を残します。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 構造と項目を比較する

実行可能な内容は実行せず、OSのアーカイブ表示機能または信頼できる別のツールでZIPを開きます。直接選択したファイルはZIPのルートに名前が表示されます。ダウンロードしたフォルダーはそのフォルダー名で始まり、配下のパスが保持されます。

次の内容を元の選択と比較します。

- 直接選択した各ファイルが1回ずつ存在する。
- 選択した各フォルダーに想定した階層がある。
- 代表的なファイルの容量が妥当で、サンプルの文書が開ける。
- 一括ダウンロードの通知に示されたすべてのZIPパートがある。
- アーカイブツールがZIPの中央管理情報の切断、CRCエラー、予期しないファイル末尾を報告していない。

2つの元の項目が同じアーカイブパスに対応する場合、両方が保持されます。後の項目には`name (2).ext`のような接尾辞が付くため、重複名の処理として扱い、内容や容量で両方のファイルを照合してください。

## ZIP内の通知を読む

`MISSING - <original filename>.txt`という名前のテキスト項目は元のファイルではありません。dosyaの一覧には項目が残っていたものの、アーカイブの配信中に保存済みオブジェクトを読み取れなかったことを意味します。示されたファイルを個別に**ダウンロード**してみてください。それも失敗する場合は通知を残し、ワークスペース、表示されているパス、おおよその実行時刻、アーカイブのバッチをサポートに伝えてください。パスワード、APIキー、復旧キーは送らないでください。

写真のメタデータを削除する共有リンクから作成したアーカイブには、代わりに**`NOT INCLUDED - filename.txt`**が含まれる場合があります。この通知は、送信者のプライバシー設定により元の形式を送れなかったことを示します。元ファイルを許可する方針の場合に限り、メタデータ削除を使わない新しいリンクを送信者に依頼してください。

現在のアクセス権で許可されないロック中または非表示のワークスペース項目は、通知なしで省かれる場合があります。管理者の非公開一覧ではなく、自分のロールで表示でき、ロックが解除された選択内容と比較してください。

## 操作後の確認

予定したすべてのZIPがブラウザで完了と表示され、構造エラーなく開きます。想定したダウンロード可能なパスが存在し、代表的なファイルを読めます。重複名の接尾辞やオブジェクト欠落の通知は、クラウド上の元データと照合して確認します。

## 検証に失敗した場合

- ZIPを開けない、または予期しないファイル末尾が報告される場合、そのコピーは不完全です。ローカルコピーを削除し、ネットワークが安定してから再度ダウンロードしてください。
- 複数パートのうち1つがない場合は、その元のバッチだけを選んで再度**ZIPをダウンロード**を使います。
- ブラウザに0バイトのファイルやHTML/JSONエラー応答が保存された場合は、dosyaに戻り、表示された権限、容量、項目数のエラーに対処します。
- 同じファイルの個別ダウンロードと新しいアーカイブの両方が失敗する場合は、サポートが調査する間、クラウド上の項目を変更せずに残してください。

これらの確認を終えてから、検証済みのアーカイブ名を変更するか、他の人に渡してください。展開と検証によってクラウドの元ファイルは変わりません。

## 関連ガイド

- [選択した項目をまとめてダウンロードする](/uploading/download-selection-archive)
- [クラウドのフォルダーをダウンロードする](/uploading/download-folder-archive)
