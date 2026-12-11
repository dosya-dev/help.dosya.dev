---
{
  "articleId": "hc-api-key-scopes",
  "locale": "ja",
  "revision": 2,
  "title": "APIキーの読み取り、アップロード、バックアップ、フルアクセス権限を選ぶ",
  "summary": "クライアントに必要な操作に応じて読み取り専用、アップロードのみ、バックアップ、フルアクセスを選び、許可されるリクエストと拒否される境界の両方を検証します。",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11にローカルで照合しました。対象： apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts, apps/api/src/middleware.ts. 本番環境の状況： バックアップ権限と、アップロードのみで同名のアップロードを拒否する動作は本番に反映済みです。この改訂の例は実サービスでは実行していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "APIキーのスコープ",
    "読み取りキー",
    "アップロードキー",
    "バックアップキー",
    "フルアクセス",
    "最小権限",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "c3d7b0d96358c5234f7033561264ef4cd66d724726768f3804c8af56b6cda33d"
}
---
dosyaの権限は段階的な包含関係ではなく、別々の操作の分類です。**アップロードのみ**には読み取りが含まれません。**バックアップ**には読み取りと新しいバージョンの追加が加わりますが、削除などの取り除く操作は含まれません。有効にしたプロトコルによって不足する操作が追加されることもありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="4つのパネルで4種類の権限を比較し、削除と共有はフルアクセスに残し、許可されたリクエストとスコープ外の操作の拒否を確認しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルで読み取り専用、アップロードのみ、バックアップ、フルアクセスを比較し、削除と共有はフルアクセスに残し、許可されたリクエストとスコープ外の操作の拒否を確認しています。<a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 権限の仕組み

**読み取り専用**では一覧表示とダウンロードができます。**アップロードのみ**ではアップロード処理とアップロード先フォルダーの作成ができますが、既存データの一覧表示や、すでにあるファイルの変更はできません。**バックアップ**はこの2つを合わせたうえで、既存ファイルに新しいバージョンを追加することもできます。削除、ゴミ箱への移動、名前の変更、移動、コピー、共有、メンバーやキー、設定の管理はできません。**フルアクセス**ではメンバーのロールが許可するすべての操作ができますが、キーの制限は引き続き適用されます。

RESTでは通常、GET、HEAD、OPTIONSに読み取り権限が必要です。すべての`/api/upload/*`ルートと`POST /api/folders`には書き込み権限が必要です。`dosya sync`と`dosya upload --skip-existing`が使う同期用ルート（`/api/sync/manifest`、`/api/sync/commit`、`/api/folders/batch`、`/api/sync/chunks/*`）には読み取りと書き込みの両方が必要で、この2つを持つのはバックアップとフルアクセスだけです。分類されていない変更操作は、安全のためフルアクセスの操作として扱われます。

## 手順

1. 確認や後片付けのリクエストを含め、クライアントが呼び出す正確なエンドポイントとメソッドを書き出してください。
2. 必要な作業がすべて一覧表示またはダウンロードの場合は**読み取り専用**を、新しいファイルを追加するだけで確認は別の方法で行う場合は**アップロードのみ**を選択してください。無人のジョブがアップロードし、変更されたファイルをバージョンとして送り直し、結果も自分で確認する場合は**バックアップ**を選択してください。
3. 名前の変更、移動、共有、削除、またはワークスペースの管理が必要な場合にのみ**フルアクセス**を選択してください。
4. プロトコル、ワークスペース、接続元、使用量、有効期限の制限を追加してください。これらが操作権限の代わりになるとは考えないでください。
5. キーを生成し、ステータスと出力によって選択した操作が機能すると確認できる、目的のリクエストを1つ実行してください。
6. その分類外の安全なリクエストを1つ実行し、`This credential's scope is '<scope>' and cannot perform METHOD /path`が返ることを確認してください。

## アップロードに関する重要な詳細

アップロードのみのカードには**新しいファイルの追加のみ可能です。既存のファイルは読み取りも削除もできません。**と記載されています。存在するファイルを対象にしたアップロードは、IDで指定した場合も、フォルダー内にすでにある名前を指定した場合も、`This API key can only upload new files; it cannot replace an existing file.`で拒否されます。ゴミ箱にあるファイルは対象に含まれないため、そのアップロードは隣に新しいファイルとして作成されます。

バックアップのカードには**読み取り、アップロード、新しいバージョンの追加ができます。削除、名前の変更、移動、共有はできません。**と記載されています。同じアップロードをバックアップのキーで行うと新しいバージョンになり、以前の内容はファイルのバージョン履歴に残ります。ワークスペースで保持されるバージョン数はファイルごとに上限があるため、1つのファイルを何度もアップロードし直すと、やがて最も古いバージョンから押し出されます。

キーの実効アクセス範囲は、権限、選択した接続先、ワークスペースまたはフォルダーの範囲、現在のロール、IPと時間の条件、使用量制限、プランのルール、コンテンツのロックをすべて満たす範囲です。フルアクセスでもこれらの制御を回避できません。

キーは作成後に編集できません。本番環境の認証情報の権限を狭めたり広げたりするには、複製可能な設定を複製し、新しいシークレットを生成してクライアントを移行し、検証後に以前のキーを失効してください。

## 結果の確認

選択したキーで必要な1種類の操作が実行され、境界を試すリクエストには正確なスコープ拒否が返されます。制限を追加の権限と取り違えることはありません。

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="最小権限の認証情報を作成するため、読み取り専用、アップロードのみ、バックアップ、フルアクセスを選ぶdosyaのAPIキー権限の画面。" width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>必要な最小限の権限を選び、その境界の両側を検証してください。<a href="/screenshots/api-key-permission-2026-12-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [バックアップ用のAPIキーを作成する](/developers/api-key-backup)
- [キーをフォルダーに制限する](/developers/api-key-folder-access)
- [利用可能なプロトコルを制限する](/developers/api-key-protocols)
