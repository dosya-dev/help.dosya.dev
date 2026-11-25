---
{
  "articleId": "hc-import-google-drive",
  "locale": "ja",
  "revision": 1,
  "title": "Google Driveからファイルやフォルダーをインポート",
  "summary": "選択したワークスペースにGoogle Driveのコピーをインポートします。ドキュメントの変換と転送の正確な制限を理解し、成功したファイルを再送信せずに未完了のジョブに対処します。",
  "category": "integrations",
  "articleSlug": "google-drive",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-11に接続済みGoogleアカウントを使い本番環境で検証しました。アカウント選択、ルート閲覧、非対応項目のラベル、1件のファイルの送信、選択したワークスペースのルートへの1.3 MBのODT転送、Filesの完了行とImportの取り込み元を確認しました。接続の同意、Google固有のエクスポート形式の対応、キャンセル、接続解除、ショートカット、制限についてコードを確認しました。プロバイダーのOAuth認可画面とGoogle固有ドキュメントのエクスポートは再検証していません。本番環境のスクリーンショットではプライバシー保護のためアカウント識別子と元の名前を置き換えています。表示と繰り返し使われる文言を、このガイドの既存の手順とスクリーンショットの内容に照らして確認しました。移行：apps/help/scripts/rewrite-task-copy.mjs。製品の動作や画像アセットは変更していません。2026-10-14の追加コード確認：src/pages/integration/google-drive.astro；apps/web/src/pages/integrations/google.tsx；apps/web/src/components/cloud-import/provider-picker-dialog.tsx；apps/web/src/components/cloud-import/use-cloud-browser.ts；apps/web/src/components/cloud-import/import-progress-card.tsx；apps/api/src/lib/cloud-import/adapters/google.ts；apps/api/src/lib/cloud-import/adapters/google.unit.test.ts；apps/api/src/lib/cloud-import/constants.ts；apps/api/src/lib/cloud-import/transfer.ts；apps/api/src/lib/cloud-import/durable-object.ts；apps/api/src/lib/cloud-import/tick.ts；apps/api/src/lib/cloud-import/discover-d1.ts；apps/api/src/pages/api/cloud/imports/index.ts；apps/api/src/pages/api/cloud/connect/[provider].ts；apps/api/src/pages/api/cloud/callback/[provider].ts；apps/api/src/pages/api/cloud/accounts/[id].ts；apps/api/src/lib/upload/extension-policy.ts；apps/api/src/lib/quota.ts；apps/api/src/lib/oauth-state.ts。本番環境の画像4枚と当初の限定的な検証範囲を保持しました。新たな詳細はコードで確認し、本番環境での新たな変更は行っていません。公式リファレンス：https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export；https://support.google.com/drive/answer/9700156?hl=en；https://developers.google.com/identity/protocols/oauth2/scopes#drive。2026-10-23の限定的なコード確認：apps/api/src/lib/cloud-import/transfer.tsは拡張子ポリシーに対して最終ファイル名を、ファイルごとの上限に対して申告値またはプロバイダーの容量を、ストリーム容量の再確認に対して実際のストリームのバイト数を、ストレージ容量に対して計測したバイト数を確認します。この区別のみを修正し、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Google Drive",
    "インポート",
    "移行",
    "Google Docsのインポート",
    "Google Sheetsのインポート",
    "PDF変換",
    "XLSX変換",
    "共有ドライブ",
    "ショートカット",
    "ワークスペース"
  ],
  "sourceRevision": 4,
  "sourceHash": "281f492df1fe9834bf138027ca8f40382bffaf6dabd64176a3f41c7368392f8b"
}
---
ウェブアプリで**Integrations → Google Drive**を開き、**「Google Drive」に接続**を選択してから、**Google Driveからインポート**でファイルやフォルダーを選んでください。この設定ページからのインポートは、選択したワークスペースの最上位に保存されます。移行を完了とする前に、**ファイル**で作成されたコピーを確認してください。

## 始める前に

- [dosyaアプリ](https://app.dosya.dev)にサインインし、インポート先のワークスペースを選択してください。
- コピーする項目が入ったGoogleアカウントを用意してください。Driveへの接続は、Googleを使ったdosyaへのサインインとは別の手順です。
- ワークスペースのロールにアップロード権限が必要です。空きストレージ容量とワークスペースのファイルの種類や容量に関するポリシーもインポートに適用されます。
- インポート先に同じ名前がない小さなフォルダーか、不要になってもよい少数のファイルから始めてください。
- この手順では通常のワークスペースファイルが追加されます。Vaultにはインポートされず、dosyaのAPIキーを作成する必要もありません。

## 手順：Google Driveを接続

1. **設定ページを開く。** サイドバーで**連携**、**Google Drive**の順に選択するか、[Google Drive設定](https://app.dosya.dev/integrations/google)を開いてください。
2. **ワークスペースを確認する。** インポート前に選択中のワークスペースを確認してください。設定ページにはインポート先フォルダーの選択画面はありません。
3. **Connect Google Driveを選択する。** 要求されるDriveの権限は読み取り専用で、メールとプロフィールによる本人確認、および更新されたトークンをバックグラウンドのインポートで使うためのオフラインアクセスが含まれます。使用するGoogleアカウントでGoogleのサインイン画面と接続画面を進めてください。プロバイダーの要求を確認し、意図に合っていれば接続を完了してください。
4. **戻ったらConnected accountsを確認する。** 設定ページにアカウントのメールアドレスとConnected時刻のラベルが表示されます。接続が成功するとこのページに戻りますが、自動的にインポートは開始されません。
5. **必要に応じて別のアカウントを接続する。** 別のアカウントで**「Google Drive」に接続**を繰り返してください。接続済みアカウントはそれぞれ別に表示されます。接続はdosyaユーザーに属するため、別のワークスペースを選択してもGoogle接続は新たに作成されません。インポートごとにインポート先のワークスペースを選択してください。

<figure class="help-screenshot">
  <a href="/screenshots/import-google-setup-2026-10-11.webp">
    <img src="/screenshots/import-google-setup-2026-10-11.webp" alt="dosyaウェブアプリのGoogle Drive設定ページ。Connect Google Drive、Connected accounts、Import from Google Driveの操作が表示されています。" width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Connect Google Drive</strong>でアカウントを接続し、<strong>Import from Google Drive</strong>でコピーする項目を選択してください。この画像はdosyaの設定ページです。<a href="/screenshots/import-google-setup-2026-10-11.webp">スクリーンショットを実物大で開く</a>。</figcaption>
</figure>

## 手順：選択してインポート

1. **選択画面を開く。** **Google Driveからインポート**を選択するか、接続済みアカウントの横にある**インポート**を選択すると、そのアカウントを選んだ状態で開始できます。
2. **選択肢が表示されたらインポート元のアカウントを選ぶ。** 複数のGoogleアカウントが接続されている場合、選択欄にメールアドレスが表示されます。切り替えると現在の選択は解除されます。
3. **Homeから参照する。** フォルダー名を選択すると開きます。親フォルダーに戻るにはパンくずリストのボタンを、次のページがある場合は**さらに読み込む**を使ってください。一覧では1ページにつき最大100件を要求します。次のページがある場合、空または少数の項目しかないページが一覧のすべてではありません。
4. **チェックボックスで項目を選ぶ。** フォルダーにチェックを入れると、そのフォルダー自体を含む階層全体が選択されます。別のフォルダーを閲覧しても選択は保持されます。**インポートできません。**と表示された項目のチェックボックスは無効です。
5. **Googleドキュメントの変換を確認する。** 対応するGoogleドキュメントには**will import as**の拡張子が表示されます。選択前に下の形式表を確認してください。
6. **フッターを確認する。** 選択数と**importing into workspace root**が表示されます。これは最後に閲覧したdosyaフォルダーではなく、選択したワークスペースの最上位を意味します。
7. **Importを選択する。** ジョブが開始すると選択画面が閉じ、**インポートを開始しました。**にインポート元のアカウントが表示されます。この手順より前に**キャンセル**で選択画面を閉じると、ジョブを開始せずに選択を破棄します。

<figure class="help-screenshot">
  <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="項目を1件選択し、フッターにインポート先のワークスペースのルートを表示したGoogle Driveの選択画面。" width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>チェックボックスでファイルやフォルダーを選び、フッターでインポート先を確認してから<strong>Import</strong>を選択してください。この本番環境の画像ではプライバシー保護のためアカウント識別子と元の名前を置き換えています。<a href="/screenshots/import-google-picker-selected-2026-10-11.webp">スクリーンショットを実物大で開く</a>。</figcaption>
</figure>

## 手順：結果を確認

1. **進捗を確認する。** 設定ページにはそのプロバイダーの進行中のインポートが、**ファイル**には各プロバイダーからの進行中のクラウドインポートが表示されます。フォルダー階層の準備中は準備数が増えることがあります。転送状況にはファイル数とバイト数が表示されることがあります。十分なサンプルが集まると、速度と推定残り時間も表示されることがあります。
2. **必要に応じて戻る。** 開始したクラウドインポートはバックグラウンドで実行され、ブラウザのタブを閉じた後も続行できます。現在の状態を確認するにはプロバイダーの設定ページまたはFilesを再び開いてください。
3. **完了メッセージを確認する。** **インポート完了**には失敗またはスキップされた件数が含まれることがあります。それらの件数がある場合、選択したすべての項目が成功したとは言えません。
4. **インポート先ワークスペースのFilesを開く。** 最上位、フォルダー構造、ファイル名、変換されたドキュメントの形式を確認してください。インポートされたコピーをいくつか開き、意図した結果になっているか確認してください。

<figure class="help-screenshot">
  <a href="/screenshots/import-google-import-result-2026-10-11.webp">
    <img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Google Driveからテストインポートが完了したdosyaのFilesページ。容量とImportの取り込み元が表示されています。" width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>完了したテストコピーはワークスペースのルートの<strong>Files</strong>に表示されます。この本番環境の画像では元の名前を置き換えています。容量と<strong>Import</strong>の取り込み元は変更していません。<a href="/screenshots/import-google-import-result-2026-10-11.webp">スクリーンショットを実物大で開く</a>。</figcaption>
</figure>

## 想定される結果

選択したファイルはワークスペースの最上位に表示されます。選択したフォルダーも、内部のフォルダー構造とともにそこに表示されます。元の項目はGoogle Driveに残ります。インポートされたコピーには、その後のGoogle Driveでの変更は自動的に反映されません。

インポートでは新しいファイルが作成されます。Googleの共有設定、ドキュメントの改訂履歴、その周辺のGoogleでの共同作業手順は再現されません。結果を確認するまで元のコピーを残してください。

## Googleドキュメント、ショートカット、制限

現在のインポート機能は、以下のエクスポート形式を自動的に選択します。

<div class="help-table" role="region" aria-label="Google document import formats; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Googleの項目</th><th scope="col">インポート後の形式</th></tr></thead>
<tbody>
<tr><th scope="row">Google Docs</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Sheets</th><td>Excelブック (.xlsx)</td></tr>
<tr><th scope="row">Google Slides</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Drawings</th><td>PDF (.pdf)</td></tr>
</tbody>
</table>
</div>

インポートダイアログにはエクスポート形式を選ぶ機能はありません。Google Formsを含むその他のGoogle固有の種類には対応していません。通常のアップロード済みファイルは既存のファイル形式を保持します。

Driveへの接続は読み取り専用アクセスを要求するため、このインポートでGoogleのオリジナルを削除または編集することはできません。Googleはドキュメントのエクスポートエンドポイントから出力される結果を**10 MB**に制限しています。これはGoogleドキュメントのエクスポート上限であり、通常のDriveファイル全般に対する10 MBの上限ではありません。ドキュメントのエクスポートに失敗した場合は、Googleから適切な形式をダウンロードし、[dosyaにアップロード](/uploading/files-and-folders)してください。[Googleのエクスポートエンドポイントのドキュメント](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export)も参照してください。

選択画面はDriveのルートから始まります。**自分に共有されたスペース**や**Shared drives**を別途選ぶ機能はありません。インポート機能はフォルダーを含め、アクセス可能なショートカットのリンク先に対応しますが、接続したGoogleアカウントから元のリンク先を利用できる必要があります。My Driveのショートカットによって共有項目にアクセスできる場合がありますが、元の項目のGoogle権限は変わりません。[Googleのショートカットの案内](https://support.google.com/drive/answer/9700156?hl=en)に従い、使用する前に項目が選択画面に表示されることを確認してください。リンク切れのショートカットは利用できないか、インポート中に失敗することがあります。

フォルダーは、インポート先に同名の既存の有効なフォルダーがあればそれを再利用します。そのため、同じインポート先にある同名のインポート元フォルダー2件が1つに統合されることがあります。既存ファイルとインポート先で同名になるファイルは処理できないことがあります。上書きや自動的な名前変更の選択肢はありません。分かりやすいインポート先を使い、同じ選択を再送信する前に結果を確認してください。

1回の送信で最大**500件のファイルまたはフォルダー**を選択できます。選択したフォルダーにはそれ以上の項目を含めることができます。この上限は選択した起点の項目数であり、内部のすべてのファイル数ではありません。ストレージ、ファイルポリシー、Googleの制限、一時的なサービス制限により、個別の転送ができないこともあります。インポート機能はエクスポート後の最終ファイル名をワークスペースの拡張子ポリシーと照合します。ファイルごとの容量上限は申告値またはプロバイダーの容量で確認し、ストリーム内容は実際のバイト数を再確認します。実際に転送されたバイト数は空きストレージ容量と照合されます。容量が分かっている通常のファイルは10 MiB以上で範囲指定転送を使います。ストリーム形式のエクスポートや容量が報告されない内容には、Googleのエクスポート上限に加えてインポート機能の32 MiBの安全上限があります。これらは転送経路の制限であり、すべてのDriveファイルに対する32 MiBの上限ではありません。

## キャンセル、再試行、接続解除

進行中のインポートの進捗カードにある**キャンセル**を使うと、そのジョブを停止できます。完了したファイルと作成されたフォルダーはdosyaに残ります。キャンセルしてもインポートされたコピーは取り消されません。別のジョブを開始する前にFilesを確認してください。

一時的な制限がある場合は、待機後に自動的に再試行されます。Googleの429ではRetry-Afterの待機時間を、指定がない場合は30秒を使います。Googleの割り当てに関するものと認識された403応答でも30秒待機します。これらの待機は項目の通常の失敗に対する3回の試行を消費しません。選択画面では、一覧の取得が制限された場合は再試行の通知が、通常の一覧取得エラーでは**再試行**が表示されます。転送項目も通常の一時的な失敗に対して最大3回まで自動的に試行します。ファイルの種類や容量のポリシーによる拒否とバックアップロックのエラーでは、対象項目は直ちに失敗します。ワークスペースのメンバー資格を失うとジョブは停止します。進捗や完了までの時間は保証されません。所要時間はフォルダーの検出、プロバイダーの待機、ファイルのバイト数、インポート先の確認によって決まります。この画面には失敗またはキャンセルされたジョブを手動で**再開**または**再試行**するボタンはありません。原因を解決し、完了したファイルを確認してから、不足分を新たに選択してください。

接続を外すには、この設定ページのアカウントの横または**プロフィール → 連携**にある**接続を解除**を使ってください。進行中のインポートがある場合は先にキャンセルしてください。接続解除により保存された接続とそのインポート履歴が削除されますが、完了したファイルは残ります。その後のコピーの削除にはdosyaの通常のファイルやゴミ箱の操作を使い、Driveのオリジナルは削除されません。dosyaのコピーを完全に削除すると元に戻せません。プロバイダー側のアプリ権限はGoogleで別途管理されるため、このボタンをGoogleの認可が取り消された確認とは見なさないでください。

## トラブルシューティング

**選択画面にNo account connected yetと表示される。** **アカウントを接続**を選択し、Googleへの接続を完了してから、Connected accountsを確認して再試行してください。Googleを使ったdosyaへのサインインだけではこの接続は完了しません。

<figure class="help-screenshot">
  <a href="/screenshots/import-google-connect-2026-10-11.webp">
    <img src="/screenshots/import-google-connect-2026-10-11.webp" alt="No account connected yetとConnect an accountボタンが表示されたImport from Google Driveダイアログ。" width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>No account connected yet</strong>は、選択する前にDriveへの接続が必要であることを示します。<strong>Connect an account</strong>を使ってください。この画像にはGoogleのサインイン画面や完了した転送は表示されていません。<a href="/screenshots/import-google-connect-2026-10-11.webp">スクリーンショットを実物大で開く</a>。</figcaption>
</figure>

**接続時にエラーが表示される。** サインインの試行が期限切れになった場合は、**「Google Drive」に接続**を最初からやり直してください。接続を拒否した場合は、接続を完了する意思があるときのみ再試行してください。プロバイダーまたは保存のエラーが繰り返される場合は、表示されたメッセージと時刻を[非公開サポート](https://app.dosya.dev/support)に伝えるために記録してください。

**アカウントの再接続が必要。** **Google Drive access was revoked or is insufficient for download. Please reconnect.**のようなメッセージは、プロバイダーの認証に対応が必要であることを示します。選択画面に**再接続**が表示されたら使ってください。接続の期限切れによりすでに失敗したインポートは、再接続後も自動的には再開しません。新たに選択する前に完了したファイルを確認してください。

**インポートできない、または開始できない。** **Select at least one file or folder**、**Select at most 500 items at once**、**No upload permission**、**Not a member of this workspace**は、選択やアクセスが拒否されたことを示します。対応する項目を1件以上とワークスペースを選択してください。アップロード権限、アカウントが接続されたままか、エラーメッセージを確認してください。開始に失敗すると選択画面は開いたままになるため、現在の選択を失わずに問題を修正できます。

**項目が見つからない、またはスキップされる。** インポート元のアカウント、フォルダー、Googleショートカットのリンク先を確認してください。対応する種類の表とGoogleのダウンロードやエクスポートの制限も確認してください。親フォルダーを選択できても、その中で見つかった項目はスキップされることがあります。

**結果が不完全。** 失敗とスキップの件数、ストレージ、ワークスペースのポリシーを確認してください。既存のファイル名やGoogleのエクスポートの失敗が原因となることがあります。すでにあるコピーを確認せずに大きなフォルダー全体を再送信しないでください。

## よくある質問

### 選択したdosyaフォルダーに直接インポートできますか？

現在のGoogle設定ページでは選択したワークスペースのルートにインポートされます。インポート先フォルダーは選択できません。完了したコピーは、その後ロールの権限に応じてFilesで整理してください。

### インポート中にタブを閉じられますか？

はい。**インポートを開始しました。**と表示された後は、バックグラウンドのジョブがそのタブとは独立して続行します。設定ページまたはFilesに戻り、完了と失敗の有無を確認してください。

### Google DocsはGoogle Docsとして編集できますか？

現在のインポート機能はDocs、Slides、DrawingsをPDFに、SheetsをXLSXブックに変換します。dosyaでGoogle固有の編集セッションを作成したり、この選択画面で他のエクスポート形式を選んだりすることはできません。

### キャンセルや接続解除で完了したコピーは削除されますか？

いいえ。完了したファイルは残ります。キャンセルは進行中のジョブを停止し、接続解除は保存されたアカウント接続とインポート履歴を削除します。コピーを整理または削除したい場合はインポート先を別途確認してください。

## 関連ガイド

- [ファイルやフォルダーのアップロード](/uploading/files-and-folders)：別途ダウンロードまたはエクスポートしたファイルの場合。
- [APIキーの管理](/developers/api-key)：別のプロトコルやツールとの連携の場合。組み込みのDriveインポート機能には必要ありません。
