---
{
  "articleId": "hc-cli-transfer",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIでファイルをアップロード・ダウンロードする",
  "summary": "ワークスペースとパスを明示してテストファイルを転送し、再開、並行処理、上書きの動作を理解して、ダウンロードしたデータを安全に検証します。",
  "category": "developers",
  "articleSlug": "cli-transfer",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に原文を確認しました。apps/cli/src/commands/upload.ts、apps/cli/src/batch-upload.ts、apps/cli/src/multipart.ts、apps/cli/src/commands/download.ts、apps/cli/src/resolver.ts、apps/cli/tests/integration/upload.test.ts、apps/cli/tests/integration/download.test.ts、apps/cli/tests/unit/multipart.test.ts、apps/cli/README.mdでコマンドのフラグ、パス解決、アップロードの事前チェック、再試行とマルチパートのしきい値、サイドカーファイルによる再開、ダウンロードの分割、URLの更新、上書き確認、ETagの検証、JSON出力、終了時の動作を確認しました。本番環境へのリクエストは送信していません。2026-10-22にapps/api/src/pages/api/upload/init.tsとapps/api/src/lib/upload/body-pipeline.tsをローカルで照合し、単位を修正しました。マルチパートのしきい値は50 × 1024 × 1024バイトのため、本文ではMiBを使用しています。本番環境へのリクエストは送信していません。",
  "related": [
    "hc-cli-workspace",
    "hc-cli-download-folder",
    "hc-upload-files"
  ],
  "keywords": [
    "dosya CLI アップロード",
    "dosya CLI ダウンロード",
    "再開可能 ファイル アップロード",
    "コマンドライン ファイル転送",
    "ファイル アップロード"
  ],
  "sourceRevision": 7,
  "sourceHash": "8ee67f68bcd13283faa88e7e2da8dab1d8e2aaa33c7edfc0bcb6ae9f684ff8cf"
}
---
機密情報を含まないファイルを1件選び、ワークスペースを明示し、ローカルの転送元とダウンロード先を別のパスに指定してください。アップロードが成功するとdosyaにコンテンツが保存されます。`--force`を使ったダウンロードではローカルファイルが置き換わる場合があります。コマンドを自動化する前に往復転送を確認してください。

## 手順

ワークスペースを選び、必要に応じて転送先フォルダーIDを選んでください。

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
DOSYA_FOLDER_ID='fld_REPLACE_ME'

printf 'Dosya CLI transfer check\n' > cli-transfer-check.txt
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID"
```

ワークスペースのルートにアップロードするには`--folder`を省略してください。`--workspace`も保存された既定値もない場合、`Workspace ID required. Use -w <id> or set default: dosya workspace use <id>`でコマンドが停止します。ローカルパスが存在しない場合は`File not found: …`が表示されます。`--recursive`を指定しないフォルダーは、予期せず階層を失わないよう拒否されます。

CLIは該当エンドポイントが利用可能な場合、転送前に現在のワークスペースのアップロードルールを読み取ります。禁止された拡張子や設定上限を超えるファイルは、サーバーのルールに基づいてローカルで拒否されます。合計が残りのストレージを超えると警告が表示されますが、容量制限の最終判断はサーバーが行います。ロールとキーの両方でアップロードが許可されている必要があります。

**50 MiB**を超えるファイルはマルチパートでアップロードされます。各パートは再試行され、`<filename>.dosya-upload`サイドカーファイルに再開可能なセッションが記録されます。中断後は同じコマンドを再実行してください。ファイルの大きさと更新日時が一致する場合のみサイドカーファイルが使用され、成功後に削除されます。小さいファイルは単一のストリーミングリクエストを使用し、再試行可能な失敗の場合は1秒、3秒、8秒待って再試行します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" alt="ワークスペースを明示し、アップロード結果、別のダウンロードパス、大きさまたは整合性の比較を示すdosya CLIの転送手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>元のファイルを保持し、1回アップロードして別の名前でダウンロードし、コマンドの規模を広げる前に結果を比較してください。<a class="workflow-map-full" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## アップロードしたファイルのIDを取得する

スクリプトでは進捗テキストを解析せず、JSONを使用してください。

```bash
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID" \
  --json > upload-result.json

DOSYA_FILE_ID=$(python3 -c 'import json; print(json.load(open("upload-result.json"))["file"]["id"])')
printf '%s\n' "$DOSYA_FILE_ID"
```

単一ファイルの応答には`file.id`と`file.name`が含まれます。メタデータが必要な場合にのみ`upload-result.json`を保持してください。APIキーは含まれません。既存ファイルの新しいバージョンとして意図的に置き換えるには、既存ファイルのIDまたはパスとともに`--version-of`を使用してください。

```bash
dosya upload ./report-v2.pdf --workspace "$DOSYA_WORKSPACE_ID" --version-of reports/report.pdf
```

バージョンのアップロードは保存済みファイルの現在のバージョンを変更します。新しいバージョンがdosyaに表示されるまでローカルの元ファイルを保持してください。別のファイルを作成する場合は`--version-of`を使用しないでください。

## 新しいローカルパスにダウンロードする

返されたIDまたはワークスペースからの相対パスでファイルを指定してください。

```bash
mkdir -p ./dosya-transfer-check
dosya download "$DOSYA_FILE_ID" --output ./dosya-transfer-check/received.txt
cmp ./cli-transfer-check.txt ./dosya-transfer-check/received.txt
```

`--output`にフォルダーを指定すると、その中でサーバーのファイル名が使用されます。出力フラグがない場合は現在のフォルダーが使用されます。転送先が既に存在する場合、対話型ターミナルでは上書き前に確認されます。JSONまたは非対話型の実行では`already exists. Use --force to overwrite.`で停止します。`--force`は追加の確認なしにそのローカルパスを置き換えます。

ダウンロードは小さいファイルには1接続、大きいオブジェクトには**既定で最大8並列接続**を使用します。`--connections`には1～16を指定できます。分割ダウンロードが中断されると`<output>.dosya-download`が保持されます。同じファイルとパスで同じコマンドを再実行すると、完了済みの範囲を引き継いで再開できます。期限切れの一時URLは最大3回更新されます。

転送後、CLIは保存されたコンテンツを認識可能な元のETag（通常のMD5またはdosyaのマルチパート複合形式）と照合します。不明なETag形式は推測せずにスキップされます。`--no-verify`はこの整合性チェックを無効にするため、互換性の問題が確認された場合に限って使用してください。大きさだけではすべての破損を検出できません。

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya CLIのターミナルコマンドやAPIキーとは別のdosya Zapier設定ページ。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>CLIはRESTが有効な独自のAPIキーを使用します。Zapierの招待や設定画面ではターミナルの転送は設定されません。<a href="/screenshots/zapier-setup-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## フォルダーや複数のファイルを転送する

`--recursive`でフォルダーをアップロードできます。既定ではdosyaはローカルフォルダーと同じ名前の最上位フォルダーを作成します。選択した転送先に内容だけを配置するには`--contents`を追加してください。

```bash
dosya upload ./project --recursive --workspace "$DOSYA_WORKSPACE_ID" --parallel 3
dosya upload ./project --recursive --contents --workspace "$DOSYA_WORKSPACE_ID"
```

アップロードの並行数は既定で3、最大16です。ワークスペースの同時アップロード上限が小さい場合はさらに減らされます。リモートフォルダーのダウンロードには専用の再帰的な手順を使用してください。指定した複数のファイルを1つのアーカイブにまとめるには`dosya download --zip FILE... -o bundle.zip`を使用してください。

## 期待される結果

アップロード結果に、目的のワークスペースとフォルダー内のファイルIDが表示されます。そのIDを新しいローカルパスにダウンロードすると、上書きの曖昧さなく完了します。`cmp`またはCLIの整合性チェックで、受信データが元と一致することを確認できます。

## 関連ガイド

- [CLIで正しいワークスペースを選ぶ](/developers/cli-workspace)
- [フォルダー階層全体をダウンロードする](/developers/cli-download-folder)
- [ウェブアプリでファイルをアップロードする](/uploading/files-and-folders)