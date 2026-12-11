---
{
  "articleId": "hc-api-key-backup",
  "locale": "ja",
  "revision": 1,
  "title": "バックアップ用のAPIキーを作成する",
  "summary": "無人のバックアップ向けにバックアップ権限のキーを作成します。このキーは読み取り、アップロード、新しいバージョンの追加ができ、削除、名前の変更、移動、共有は拒否されます。",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11にapps/web/src/lib/api-keys.ts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/access/rest-scope.backup.unit.test.ts、apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts、apps/api/src/lib/s3/operations/backup-scope.unit.test.ts、apps/api/migrations/0553_api_key_backup_scope.sqlを照合してローカルで確認しました。バックアップ権限は本番に反映済みです。この改訂の例は実サービスでは実行していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "バックアップ用APIキー",
    "APIキー バックアップ権限",
    "追記のみのキー",
    "無人バックアップ",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 1,
  "sourceHash": "da9b6b7aae729cd49689af492af405bf4247387823aefb90b786c7f3462908fe"
}
---
**バックアップ**のキーは、誰も見ていない間に動くジョブのためのものです。毎晩の`dosya sync`、NASのタスク、独自のスクリプトなどが該当します。ファイルの読み取り、アップロード、新しいバージョンの追加ができるため、ジョブは変更されたファイルを送信し、その結果を自分で確認できます。一方で削除、ゴミ箱への移動、名前の変更、移動、コピー、共有は一切できないため、ジョブの認証情報が壊れたり盗まれたりしても、保存済みのデータが消されたり外部に漏れたりすることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="4つの図で、キーのフォームでのバックアップの選択、バックアップ先ワークスペースへのキーの制限、アップロードと一覧表示を1回ずつ行う確認、削除が拒否されることの確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図は、バックアップの選択、キーの制限、ジョブがアップロードと読み取りをできることの確認、削除できないことの確認を示しています。<a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## バックアップを選ぶ場面

キーのフォームのカードには**読み取り、アップロード、新しいバージョンの追加ができます。削除、名前の変更、移動、共有はできません。**と表示されます。隣にある選択肢と比べてください。

- **アップロードのみ**は新しいファイルを追加できますが、何も一覧表示できず、有効なファイルを置き換えることになるアップロードは拒否されます。このキーを使うジョブは、すでにあるファイルをスキップすることも、結果を確認することもできません。
- **バックアップ**は一覧表示とダウンロード、新しいファイルのアップロード、変更されたファイルの新しいバージョンとしての再アップロード、フォルダーの作成ができます。`dosya sync`のルートと`dosya upload --skip-existing`もこのキーで動作します。
- **フルアクセス**はさらに削除、名前の変更、移動、共有もできます。ファイルを管理する人やツールのために残し、定期的なコピーのジョブには使わないでください。

## 手順

1. **プロフィール → API（APIキー）**を開いて**API：APIキーを作成**を選択し、ジョブ名と実行するマシンがわかる名前を付けてください。例：`nas-nightly-backup`。
2. **何ができますか？**で**バックアップ**を選んでください。フォームは**フルアクセス**が選ばれた状態で開くため、バックアップのカードが選択されていることを確かめてください。
3. **制限と有効期限**を開きます。バックアップの書き込み先のワークスペースに固定し、ジョブが使うプロトコルだけを許可してください。マシンのアドレスが固定されている場合は、IP許可リストも追加してください。
4. **キーを生成**を選択し、表示されている間にシークレットをコピーして、ジョブが読み取る場所に保存してください。そのマシンでの`dosya auth login`や、ジョブのシークレットストアなどが使えます。
5. このキーで実際のアップロードを1回行い、同じキーで保存先フォルダーを一覧表示して、新しいファイルが想定どおりのサイズで表示されることを確認してください。
6. テスト用ファイルに対する`DELETE /api/files/<test-file-id>`のように、影響のない削除を1回試し、`This credential's scope is 'backup' and cannot perform DELETE …`という拒否が返ることを確認してください。その後、テスト用ファイルはご自身のアカウントで削除してください。

## キーでできることとできないこと

RESTでは、バックアップのキーはすべての読み取りルート、すべての`/api/upload/*`ルート、`POST /api/folders`、同期用ルートの`/api/sync/manifest`、`/api/sync/commit`、`/api/folders/batch`、`/api/sync/chunks/*`を呼び出せます。WebDAVとS3ではオブジェクトの読み書きができ、既存のパスへの書き込みは新しいバージョンになります。SFTPはRESTと同じルールに従います。

拒否される操作は、削除とゴミ箱への移動、ゴミ箱を空にすること、古いバージョンを現在のバージョンの上に復元すること、名前の変更、移動、コピー（WebDAVのMOVEとCOPY、S3のCopyObjectを含む）、ファイルのロックや非表示、共有リンク、メンバー、ロール、招待、ワークスペースの設定、請求、APIキーの管理です。dosyaが今後追加するルートは、分類されるまでフルアクセスの操作として扱われます。そのため、新機能によってバックアップのキーでできることが知らないうちに広がることはありません。

## バージョン履歴

変更されたファイルを再アップロードするたびに、以前の内容はファイルのバージョン履歴に残ります。ワークスペースで保持されるバージョン数はファイルごとに上限があるため、同じファイルを何度も再アップロードするジョブでは、いずれ最も古いバージョンが押し出されます。バックアップのキーではバージョンを復元できません。ファイルの履歴から、ご自身のアカウントで復元してください。

## 期待される結果

ジョブは新しいキーでアップロードと一覧表示を行え、意図的に試した削除はスコープのメッセージとともに拒否されます。この認証情報を通じて、ワークスペース内のものを削除したり共有したりすることはできません。

## トラブルシューティング

**`This credential's scope is 'backup' and cannot perform …`と表示される。** ローカルで削除したファイルをdosyaからも取り除くなど、バックアップには不要な操作をジョブが試みています。`push-safe`のようにdosya上では削除しない同期モードを使うか、その作業はフルアクセスのキーを持つ人に任せてください。

**同じ名前のアップロードが新しいファイルではなく新しいバージョンになった。** これはバックアップの仕様どおりの動作です。アップロードのたびに別のファイルとして作成する必要がある場合は、アップロードのみのキーを使ってください。

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [キーのスコープを選ぶ](/developers/api-key-scopes)
- [dosya CLIでフォルダーをバックアップする](/developers/cli-backup-folder)
