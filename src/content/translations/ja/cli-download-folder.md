---
{
  "articleId": "hc-cli-download-folder",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIでフォルダーをダウンロードする",
  "summary": "リモートフォルダーを特定して空のローカルフォルダーにツリーをダウンロードし、一部の失敗を確認して、名前とサイズを安全に比較します。",
  "category": "developers",
  "articleSlug": "cli-download-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にソースを確認しました。apps/cli/src/commands/download.ts、apps/cli/src/resolver.ts、apps/cli/src/sync/remote.ts、apps/cli/src/sync/safe-path.ts、apps/api/src/pages/api/sync/download-manifest.ts、apps/cli/tests/unit/sync-safe-path.test.ts、apps/cli/tests/unit/sync-safe-path-symlink.test.ts、apps/cli/README.mdで再帰コマンドの構文、フォルダーの解決、スナップショット、相対パスの格納先の制限、500ファイルごとのマニフェスト、一時ファイル、出力と失敗時の動作を確認しました。ローカルリポジトリの証拠のみを使用し、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-cli-transfer",
    "hc-cli-workspace",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "dosya CLI フォルダーダウンロード",
    "再帰フォルダーダウンロード",
    "クラウドフォルダーのダウンロード",
    "dosya 再帰ダウンロード",
    "フォルダーバックアップ CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe8b286b28ee2d5bb64851a711bbeb568ac92b3379a18b04b4952181669b0c0e"
}
---
`dosya download --recursive`を使うと、dosyaの1つのフォルダー以下にある表示可能なすべてのファイルを、相対ツリーを維持してローカルフォルダーにコピーできます。空の保存先から始めてください。再帰モードでは、返された各パスに書き込む際、ファイルごとの上書き確認は行われません。

## コピー元と保存先を準備する

認証情報にはワークスペースの読み取りアクセスが必要で、ワークスペースのロールはファイルへのアクセスとダウンロードを許可している必要があります。フォルダーへのアクセス制限、非表示のコンテンツ、ロックによって、スナップショットで取得できる範囲は狭まることがあります。

まず親フォルダーを一覧表示し、フォルダーIDをコピーするか、正確なパスを確認してください。

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
dosya ls --workspace "$DOSYA_WORKSPACE_ID"
```

新しいローカルの保存先を作成し、空であることを確認してください。

```bash
DEST='./dosya-folder-check'
mkdir -p "$DEST"
find "$DEST" -mindepth 1 -print -quit
```

最後のコマンドに何か表示された場合は、別のフォルダーを選んでください。再帰ダウンロードでは、単一ファイル用コマンドの対話的な上書き確認、`--force`の確認、分割ダウンロードの再開用ファイル、ETagの整合性検証は適用されません。

<figure class="help-screenshot"><a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp" alt="確認済みのリモートパスから空の保存先にdosya CLIでフォルダーを再帰的にダウンロードし、ツリーとサイズを比較する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>まずリモートフォルダーを特定し、ローカルの保存先を空に保ち、コマンドの終了後に完成したツリーをコピー元と比較してください。<a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

ワークスペースからの相対パスを使います。

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST"
```

代わりにフォルダーIDを使うか、参照にワークスペースを含めることもできます。

```bash
dosya download -r fld_REPLACE_ME -w "$DOSYA_WORKSPACE_ID" -o "$DEST"
dosya download -r "${DOSYA_WORKSPACE_ID}:reports/2026" -o "$DEST"
```

`ws_ID:path`形式は`--workspace`より優先され、`--workspace`は保存済みの標準設定より優先されます。パスを解決できない場合は`No such folder: …`または`No such file or folder: …`が表示されます。再帰モードにファイルを指定すると失敗します。解決処理がフォルダーを明示的に要求するためです。

コマンドはリモートのスナップショットを1回取得し、選択したフォルダー以下のパスを構築して、最大**500件のファイルID**ごとに一時ダウンロードURLを要求します。各オブジェクトはまず`.dosya-partial`のパスに書き込まれ、レスポンスが完了してから名前が変更されます。パストラバーサルや安全でないシンボリックリンクなど、保存先の外に出るサーバー提供パスは拒否されます。

リモートフォルダーが空の場合、`No files to download.`と表示して正常に終了します。フォルダーはダウンロードしたファイルのパスによって表されるため、空の入れ子のサブフォルダーはローカルに作成されないことがあります。

## 完了結果を確認する

対話形式の出力は`Downloaded N file(s) to DEST/`で終わります。ファイルが1件失敗すると、`Failed: relative/path: HTTP STATUS`のような行を表示し、残りのファイルを処理して、完了したダウンロードの概要を表示した後、非ゼロで終了します。

自動処理では構造化された出力を要求してください。

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST" \
  --json > recursive-download-result.json
python3 -m json.tool recursive-download-result.json
```

JSONには`ok`、`downloaded`、`failures`があります。`ok: false`または失敗項目がある場合は、ローカルコピーが不完全と判断してください。完了したファイルは保存先に残るため、新しい空のフォルダーに再試行するか、部分的なツリーを意図的に調整するかを決めてください。2回目の実行がアトミックな置き換えになるとは限りません。

## リモートとローカルの内容を比較する

ローカルのツリーとサイズを変更せずに記録してください。

```bash
find "$DEST" -type f -print0 \
  | sort -z \
  | xargs -0 -n1 sh -c 'wc -c < "$1" | tr -d "\n"; printf "  %s\n" "$1"' sh
```

件数、相対名、バイトサイズをdosyaフォルダーと比較してください。バックアップをより確実に検証するには、重要なファイルを`dosya download FILE -o NEW_PATH`で個別にダウンロードしてください。このコマンドはCLIが対応するETagの内容確認を行います。または、信頼できるアプリケーションレベルのチェックサムを計算して比較してください。再帰モードはHTTPの完了と報告された失敗を確認しますが、保存された全ファイルのハッシュは計算しません。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="ターミナルの利用者向けに再帰フォルダーダウンロードコマンドを記載したdosya CLIの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ローカルにインストールされたバージョンにここで示した再帰フラグがない場合は、最新のCLIビルドと`dosya download --help`を使ってください。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## よくある失敗から復旧する

**`Folder required.`** `--recursive`の後にリモートフォルダーを指定してください。例：`dosya download -r reports -o ./backup`。

**`No workspace for "…".`** パスに`ws_ID:`を追加するか、`--workspace`を渡すか、標準のワークスペースを設定してください。

**HTTPエラーがないのに一部のパスがない場合** キーまたはメンバーのアクセスがフォルダーに制限されていないか、コンテンツが非表示でないか、現在のロールにダウンロード権限があるかを確認してください。

**ローカルファイルがすでに存在していた場合** 再帰モードは準備済みの保存先向けで、各パスの上書き確認は行いません。以前のローカルコピーが置き換えられた場合はバックアップから復元し、空のフォルダーでやり直してください。

**途中で処理が止まった場合** 失敗の配列または標準エラー出力を確認して診断用に保存し、クリーンな検証には新しい保存先を使ってください。単一ファイルの`.dosya-download`による再開動作はフォルダーの再帰処理には適用されません。

## 確認できる結果

コマンドは失敗0件で正常終了し、保存先には選択したリモートサブツリーの表示可能なファイルと同じパスとバイトサイズが含まれます。既存のローカルフォルダーは、この管理されたダウンロードが始まるまで空のままでした。

## 関連ガイド

- [ファイルを個別にアップロード・ダウンロード](/developers/cli-transfer)
- [CLIのワークスペースを確認](/developers/cli-workspace)
- [Webアプリからフォルダーをダウンロード](/uploading/download-folder-archive)
