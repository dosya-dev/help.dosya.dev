---
{
  "articleId": "hc-api-key-read-only",
  "locale": "ja",
  "revision": 1,
  "title": "読み取り専用のdosya APIキーを作成する",
  "summary": "一覧表示とダウンロード用の読み取り専用キーを作成し、対応するアクセス範囲を設定して、フォルダーの作成がスコープによって拒否されることを確認します。",
  "category": "developers",
  "articleSlug": "api-key-read-only",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/web/src/lib/api-keys.ts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/access/rest-scope.unit.test.ts、apps/api/src/middleware.ts、apps/api/src/pages/api/folders/index.ts、apps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/lib/kv-cache.ts、apps/api/src/lib/kv-defer.tsを照合してローカルで確認しました。読み取り専用スコープの確認は本番環境では再実施していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "APIキー 読み取り専用",
    "APIキーの操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "328b8e18f42dcf48c5fc238c0f68263bf231a265789ae2b637de36483639e4ec"
}
---
**読み取り専用**の認証情報では一覧表示とダウンロードができますが、アップロードを開始したり保存済みデータを変更したりすることはできません。レポート、バックアップの読み取り、一覧作成に使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" alt="4つのパネルに、Read onlyの選択、RESTキーの1つのワークスペースへの制限、GET filesの成功、POST foldersでのスコープによる403応答が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルに、Read onlyの選択、RESTキーの1つのワークスペースへの制限、GET filesの成功、POST foldersでのスコープによる403応答が表示されています。 <a class="workflow-map-full" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 対応するアクセス範囲を設定する

権限カードには**一覧表示とダウンロードのみ可能です。アップロード、移動、削除はできません。**と表示されます。RESTクライアントでは**REST API**を選択し、必要に応じて1つのワークスペースに固定してください。フォルダーを指定した認証情報はWebDAVまたはS3でのみ動作するため、RESTではフォルダーを指定しないでください。

現在のロールには引き続き`access_files`が必要です。非表示またはロックされた項目にも通常の制限が適用されます。

## 手順

1. **プロフィール → API（APIキー）**を開いて**API：APIキーを作成**を選択し、レポートまたはダウンロード用クライアントを区別できる名前を付けてください。
2. **何ができますか？**で**読み取り専用**を選択し、**制限と有効期限**を開いてください。
3. **REST API**を許可し、可能であれば対象のワークスペースに固定して、用途に合った接続元、使用回数、有効期限の制限を設定してください。
4. **キーを生成**を押し、一度だけシークレットをコピーして、クライアントの認証情報管理機能に保存してください。
5. `GET /api/files?workspace_id=wks_…`で許可される操作を試し、応答に期待する一覧が含まれることを確認してください。
6. テスト用の`POST /api/folders`で拒否される操作を試し、スコープによる403応答が返り、フォルダーが作成されていないことを確認してください。

## スコープの境界

RESTではGET、HEAD、OPTIONSを読み取り操作として扱います。ドキュメントに記載された一括ダウンロードのPOSTルートは、既存のデータを返すため読み取りに分類されます。アップロードのエンドポイントと`POST /api/folders`には書き込み権限が必要です。名前の変更、移動、共有、削除には通常フルアクセスが必要です。

拒否されたフォルダーへのリクエストには`This credential's scope is 'read' and cannot perform POST /api/folders`と表示されます。別の403応答はプロトコル、固定先、ロール、ロックのルールによる場合もあるため、個別に原因を調べてください。

キーを取り消すと行が完全に削除され、REST/S3キャッシュの無効化が予定されます。キャッシュされた認証は最大5分間有効な場合があるため、クライアントを停止し、使用を終えたシークレットが拒否されることを確認してからアクセスの遮断を完了としてください。本番用の読み取り認証情報は、目的の一覧表示またはダウンロードと、変更操作の拒否の両方を確認してから使用してください。

## 期待される結果

認証情報で許可されたメタデータやダウンロードが返され、影響のない作成操作のテストはデータが変更される前に拒否されます。ワークスペースの境界も維持されます。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「読み取り専用のdosya APIキーを作成する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「読み取り専用のdosya APIキーを作成する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーを作成する](/developers/api-key)
- [キーのスコープを選ぶ](/developers/api-key-scopes)
