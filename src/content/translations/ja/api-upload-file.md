---
{
  "articleId": "hc-api-upload-file",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIでファイルをアップロード",
  "summary": "RESTアップロードを初期化し、単一転送または再開可能なマルチパート転送でバイトを送信して保存済みファイルを確認し、制限、競合、レスポンスの喪失から安全に復旧します。",
  "category": "developers",
  "articleSlug": "api-upload-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に実装を確認しました。根拠：src/pages/developer/api.astro、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/api/src/pages/api/upload/init.ts、apps/api/src/pages/api/upload/init.force-multipart.unit.test.ts、apps/api/src/lib/upload/open.ts、apps/api/src/lib/upload/init-gates.ts、apps/api/src/lib/upload/extension-policy.ts、apps/api/src/lib/upload/body-pipeline.ts、apps/api/src/lib/upload/finalize-session.ts、apps/api/src/lib/upload/content-hash.ts、apps/api/src/lib/upload/stale-multiparts.ts、apps/api/src/lib/upload/stale-multiparts.unit.test.ts、apps/api/src/lib/usage/durable-object.ts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/pages/api/upload/[sessionId].ts、apps/api/src/pages/api/upload/[sessionId].abort.unit.test.ts、apps/api/src/pages/api/upload/[sessionId].content-hash.unit.test.ts、apps/api/src/pages/api/upload/[sessionId]/status.ts、apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts、apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].capped-body.unit.test.ts、apps/api/src/pages/api/upload/[sessionId]/complete.ts、apps/api/src/pages/api/upload/[sessionId]/complete.response-integrity.unit.test.ts、apps/api/src/lib/validation-policy.generated.ts、apps/api/src/lib/versioned-write.ts、apps/api/src/lib/versioned-write.unit.test.ts、apps/api/src/pages/api/files/index.ts、apps/api/src/lib/listing/folder-listing-core.ts、apps/api/src/lib/versioned-write.allowance.unit.test.ts、apps/api/src/lib/access/rest-scope.unit.test.ts、apps/api/src/middleware.ts、apps/api/src/lib/upload/begin.ts。リポジトリの契約とテストをローカルで検証しました。本番環境へのリクエストや認証情報は使用していません。",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "REST API ガイド",
    "ファイルアップロード",
    "クラウドストレージ",
    "マルチパートアップロード",
    "API認証"
  ],
  "sourceRevision": 6,
  "sourceHash": "a86e962ffe2d04610cc22e3e78d6f39b3d4d9c75aa9f5e9de100de7a310a2b5b"
}
---
REST APIでファイルをアップロードするには、アップロードセッションを開き、バイトを送信して、最終的なファイルのレスポンスを読み取ります。初期化レスポンスは転送を予約するもので、保存済みファイルが使用可能になったことを**意味しません**。小さいファイルは1回のPUTで完了し、マルチパートアップロードには別途完了の呼び出しが必要です。

## 認証情報と保存先

[プロフィール → APIキー](https://app.dosya.dev/profile/api)を開き、**API：APIキーを作成**を選択して**アップロードのみ**を選びます。次に**制限と有効期限 → プロトコル**を開き、**選択したもののみ**を選んで**REST API**を確認します。**キーを生成**から取得した一度限りのトークンは安全に保存してください。ワークスペースの固定には対応していますが、通常のキーのフォルダーアンカーはRESTでは対応していません。

保存先の`workspace_id`と、サブフォルダーの場合は`folder_id`が必要です。アップロード専用キーでアップロードセッションの開始と状態確認はできますが、通常のファイルやワークスペースの一覧は取得できません。別途許可された読み取り用認証情報か、サインイン済みアプリのリクエストからIDを取得してください。保存先を調べるためだけに本番環境のアップロードキーの権限を一時的に広げないでください。

許可された読み取りキーでIDを調べるには、`DOSYA_READ_API_KEY`を安全に指定してワークスペースの一覧をリクエストします。

```bash
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_READ_API_KEY"
```

`workspaces`から目的のワークスペースの`id`をコピーします。次に同じ読み取り権限で`GET /api/files?workspace_id=THAT_ID`をリクエストしてルートの一覧を確認し、返されたフォルダーから保存先フォルダーのIDをコピーします。入れ子のフォルダーを確認するには`folder_id`も指定します。これらのIDをアップロード用認証情報とともに使用してください。人が読める名前はAPIのIDではありません。

ワークスペースのメンバーシップで**upload_files**とアップロードページへのアクセスが許可されている必要があります。保存先はメンバーに設定された範囲内にあり、そのメンバーから見えて、新しいコンテンツを受け入れる必要があります。フォルダーやファイルのロック、拡張子のルール、オーナーのストレージ容量の上限、メンバーのストレージ上限、ワークスペースの同時実行設定によって転送が停止することがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" alt="「REST APIでファイルをアップロード」の手順。アップロードを作成し、バイトを転送して完了した後、返されたファイルが対象フォルダーに表示されることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>「REST APIでファイルをアップロード」の手順。アップロードを作成し、バイトを転送して完了した後、返されたファイルが対象フォルダーに表示されることを確認します。 <a class="workflow-map-full" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順：curlで小さなテストファイルをアップロード

`DOSYA_API_KEY`を安全に指定し、ワークスペースのプレースホルダーを実際に許可されたIDに置き換えてください。この例にはcurlとPython 3が必要です。**12バイト**のファイルを作成し、ワークスペースのルートにアップロードします。

```bash
set -e
printf 'Hello dosya\n' > dosya-api-test.txt
DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
print(json.dumps({"workspace_id": sys.argv[1],
                  "file_name": "dosya-api-test.txt", "file_size": 12,
                  "mime_type": "text/plain"}))
PYTHON
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/upload/init' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary @upload-request.json -o upload-init.json
DOSYA_UPLOAD_PATH=$(python3 -c 'import json; print(json.load(open("upload-init.json"))["upload_url"])')
curl --fail-with-body --silent --show-error --request PUT \
  "https://api.dosya.dev$DOSYA_UPLOAD_PATH" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: text/plain' \
  --data-binary @dosya-api-test.txt -o upload-result.json
python3 -m json.tool upload-result.json
```

初期化に失敗した場合は停止し、以前の試行の古いパスでPUTを実行しないでください。保存先フォルダーが分かっている場合は初期化JSONに`"folder_id": "REPLACE_WITH_FOLDER_ID"`を追加します。名前からパス区切り文字、パストラバーサル、制御文字を取り除いてから、ファイル名の上限である**255文字**に照らして確認します。`file_size`にはMBや書式付き文字列ではなく、実際のバイト数を整数で送信してください。

初期化は**201**とともに`session_id`、`upload_url`、`workspace_id`、`file_name`、`file_size`、`mime_type`、`extension`、`region`、`resumable`を返します。**52,428,800バイト（50 MiB）**以下のファイルでは、`force_multipart: true`を指定しない限り`resumable`はnullです。リージョンはワークスペースから決まり、クライアントがリージョンを指定してもファイルは移動しません。

PUTの**201**レスポンスには`ok: true`と`file`が含まれ、`id`、`name`、`size_bytes`、`version`、`region`、`content_hash`、`hash_verified`、`etag`が含まれます。`size_bytes`をローカルファイルと照合し、IDを保持してください。アップロード専用キーではセッションのステータスから完了を確認できます。結果のファイルを個別に確認するには、サインイン済みのファイル一覧か読み取りキーを使用します。アップロードだけでは公開リンクの作成や受信者へのメール送信は行われません。

## マルチパート転送と再開

50 MiBを超える場合は返された`resumable`の値を使用します。パートは**10,485,760バイト（10 MiB）**で、最後のパートだけは短くなります。`total_parts`は宣言サイズをパートサイズで割り、切り上げた値です。0より大きいサイズのファイルでは`force_multipart: true`を指定することもできます。0バイトでマルチパートを強制すると拒否されます。

より大きなローカルファイルでは、12バイトのテスト値をそのまま使わず、実際のサイズから新しい初期化ボディを作成します。次のPythonコマンドは選択済みのワークスペースを使って`upload-request.json`を置き換えます。必要に応じて`path`を変更し、分かっている`folder_id`を追加してください。

```bash
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
from pathlib import Path
path = Path("REPLACE_WITH_LOCAL_FILE_PATH")
print(json.dumps({"workspace_id": sys.argv[1], "file_name": path.name,
                  "file_size": path.stat().st_size,
                  "mime_type": "application/octet-stream"}))
PYTHON
```

先ほどの`POST /api/upload/init`をそのボディで実行し、レスポンスを`upload-init.json`に保存して、以下の再開可能なプログラムで変更されていない同じローカルファイルを使用します。中断時に同じセッションを再開できるよう、成功した初期化JSONを保持してください。次のPython 3プログラムは不足パートを順番に送信し、完了します。`resume-upload.py`として保存し、非公開の環境変数`DOSYA_API_KEY`を設定して`python3 resume-upload.py PATH_TO_UNCHANGED_FILE upload-init.json`を実行します。`resumable`がnullでない初期化が必要です。

```python
import json, os, sys
from pathlib import Path
from urllib.request import Request, urlopen

base = "https://api.dosya.dev"
init = json.loads(Path(sys.argv[2]).read_text())
r = init["resumable"]
if r is None:
    raise SystemExit("Use the single PUT flow for this session")
file = Path(sys.argv[1])
if file.stat().st_size != init["file_size"]:
    raise SystemExit("Local size changed; open a new upload session")
headers = {"Authorization": "Bearer " + os.environ["DOSYA_API_KEY"]}

def call(path, method="GET", body=None):
    req = Request(base + path, data=body, method=method,
                  headers={**headers, "Content-Type": "application/octet-stream"})
    with urlopen(req) as response:
        return json.load(response)

state = call(r["status_url"])
if state["status"] == "complete":
    print("Already complete; file:", state["file_id"])
    raise SystemExit(0)
if state["status"] == "failed":
    raise SystemExit("Session failed; open a fresh session and resend the file")
done = set(state["uploaded_parts"])
with file.open("rb") as stream:
    for number in range(1, r["total_parts"] + 1):
        chunk = stream.read(r["part_size"])
        if number not in done:
            call(r["part_upload_url"] + "/" + str(number), "PUT", chunk)
result = call(r["complete_url"], "POST", b"")
print("Stored file:", result["file"]["id"], "bytes:", result["file"]["size_bytes"])
```

ローカルファイルを変更しないでください。サイズが同じでも内容が同じとは限りません。パート番号は1から始まり、`total_parts`を超えてはいけません。記録済みパートを再試行すると、保存済みのETagと`already_uploaded: true`が返されます。そのパートのバイトは置き換えられません。HTTP **413**と`Part exceeds the 10 MB part size`はチャンクが大きすぎることを示します。空のパートは`Empty part data`として拒否されます。

完了リクエストは`complete_url`への`POST`です。パートはサーバーがすでに追跡しているため、クライアントのETag配列は不要です。パートが不足している場合は`Only N of M parts uploaded. Upload remaining parts before completing.`と返されます。ステータスを確認し、不足番号を送信してから再度完了してください。初期化を冪等な操作として再送しないでください。別のセッションが開かれ、このエンドポイントを保護する`Idempotency-Key`ヘッダーはありません。

## タイムアウト、競合、安全な復旧

`GET /api/upload/{session_id}/status`は`status`、`bytes_uploaded`、`uploaded_parts`、`part_size`、`total_parts`、`has_multipart`、`file_id`を返します。`file_id`は完了までnullです。最終レスポンスが失われた場合は、まずこのエンドポイントを確認してください。`complete`セッションとそのIDを使って、別のバージョンをアップロードせずに復旧できます。

一度も開始されていない保留中のセッションは、操作がないまま**10分**が経過すると削除されることがあります。開始済みのマルチパートセッションは、書き込みが届かないまま**24時間**が経過すると削除対象になります。クリーンアップの時刻は正確な有効期限を保証するものではありません。削除されたセッションは新たに初期化して再開し、すべてのパートを再送してください。放棄された認証情報の同時実行枠は、更新されなければ**15分**後に期限切れになります。パートリクエストはアクティブなアップロードの枠を更新します。

| エラー | 対処 |
| --- | --- |
| **403**、`You don't have upload permission in this workspace` | ワークスペース管理者に必要な操作の許可を依頼するか、許可された保存先を選択します。 |
| **403**、`You don't have access to the upload page` | RESTアップロードには、アップロード権限に加えてページへのアクセスがロールに必要です。 |
| **404**、`Destination folder not found` | IDがこのワークスペースに属し、表示可能であることを確認します。フォルダー名で代用しないでください。 |
| **403**、`folder_locked` | 再試行前に権限のある管理者とともに保存先のロックを解除します。 |
| **400**、`File exceeds the … GB size limit for this workspace` | より小さいファイルを使うか、管理者にワークスペースのルールを変更してもらいます。 |
| 認証情報のファイルサイズ上限による**413** | より大きな上限が許可されている場合にのみキーを交換します。サーバーは実際の受信バイト数も確認します。 |
| **400**と`error_code: concurrent_upload_limit` | 他の転送を完了またはキャンセルし、レスポンスの`max_concurrent_uploads`を確認します。 |
| **409**、`Upload session is already complete` | ステータスを確認し、保存済みファイルのIDを復旧します。 |
| **429**または再試行可能な**503** | `Retry-After`に従い、マルチパートの状態を保持して不足パートを再試行します。並行して代替セッションを開かないでください。 |

ストレージ、サイズと拡張子、メンバーごとの上限、同時アップロードの確認は、保存先とバージョンの検証より先に行われます。完了時には受信バイト数に対して適用される上限が再確認されるため、初期化に通過しても完了処理の成功は保証されません。

同名のアップロードはアクセス権が許す場合、既存ファイルの新しいバージョンになることがあります。アップロードは常に新規作成だけを行うわけではありません。意図的に置き換える場合は、初期化時に`file_id`と最後に確認した`expected_version`を送信します。古いバージョンでは**409** `version_conflict`が返されます。更新して、新しいデータで置き換えるか判断してください。意図しないバージョン変更を避けるには、一意のテストファイル名を使用します。ワークスペースのmax_versions保持ルールにより、置き換え成功後に古いバージョンのオブジェクトが完全に削除されることがあります。設定がない場合の初期値は**保持するバージョン10件**です。すべてのアップロードで履歴が無制限に保持されると考えず、必要な古いリビジョンは置き換え前に保存してください。

未完了のセッションを破棄するには、同じ認証情報で`DELETE /api/upload/{session_id}`を送信します。途中までのストレージへの書き込みを中止してセッションを終了します。存在しないセッションや失敗したセッションには`already_gone: true`とともに`ok: true`が返されます。完了済みセッションは**409**を返し、このキャンセルエンドポイントでは削除されません。キャンセルすると保存されていない転送の進捗は破棄されますが、完了したファイルやバージョンは取り消されません。

単一PUTでは、期待するSHA-256を正確に64文字の十六進数で記載した`X-Dosya-Sha256`を任意で送信できます。ダイジェストが一致すると`hash_verified: true`が設定されます。不一致の場合は期待ハッシュと受信ハッシュとともに**400** `hash_mismatch`が返されます。このヘッダーがない場合のfalseはクライアントのダイジェストが指定されなかったことを示し、検証失敗を意味しません。マルチパートの完了では同じ一括アップロードのハッシュ保証はありません。整合性が不可欠な場合はダウンロードしたバイトを別途検証してください。

デバッグトレースにトークンを含めず、セッションのメタデータは安全に保存してください。失われたトークンは、マスクされた一覧の行から復旧できません。漏えいした認証情報は無効化してください。アップロード認証ヘッダーをサポートに送信しないでください。

## 期待される結果

完了したセッションは、選択したワークスペースとフォルダーに永続的なファイルを示します。返されたバイト数は受信したボディを反映します。同名の既存ファイルがある場合は、新しいバージョンになることがあります。転送を成功とする前にID、サイズ、バージョンを確認してください。

## 関連ガイド

- [スコープ付きAPI認証情報を作成](/developers/api-key)
- [ダウンロードしてファイルのバイトを検証](/developers/api-download-file)
