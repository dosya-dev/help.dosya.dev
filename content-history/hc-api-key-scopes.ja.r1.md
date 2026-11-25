---
{
  "articleId": "hc-api-key-scopes",
  "locale": "ja",
  "revision": 1,
  "title": "APIキーの読み取り、アップロード、フルアクセス権限を選ぶ",
  "summary": "クライアントに必要な操作に応じて読み取り専用、アップロードのみ、フルアクセスを選び、許可されるリクエストと拒否される境界の両方を検証します。",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルで照合しました。対象： apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts. 本番環境の状況： 改訂した権限の例は実サービスでは未検証です。",
  "related": [
    "hc-api-key",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "APIキーのスコープ",
    "読み取りキー",
    "アップロードキー",
    "フルアクセス",
    "最小権限",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "acbb72215dd340b24f9550bce9dce558fc301893ceddf207175b545fbf7f1bd5"
}
---
dosyaの権限は段階的な包含関係ではなく、別々の操作の分類です。**アップロードのみ**には読み取りが含まれません。有効にしたプロトコルによって不足する操作が追加されることもありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" alt="4つのパネルでRead only、Upload only、Full accessを比較し、クライアントのメソッドを1つの分類に対応させ、許可されたリクエストとスコープ外の操作の拒否を確認しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルでRead only、Upload only、Full accessを比較し、クライアントのメソッドを1つの分類に対応させ、許可されたリクエストとスコープ外の操作の拒否を確認しています。<a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 権限の仕組み

**読み取り専用**では一覧表示とダウンロードができます。**アップロードのみ**ではアップロード処理とアップロード先フォルダーの作成ができますが、既存データの一覧表示や削除はできません。**フルアクセス**では読み取り、アップロード、移動、削除、その他の管理操作ができますが、メンバーのロールと制限は引き続き適用されます。

RESTでは通常、GET、HEAD、OPTIONSに読み取り権限が必要です。すべての`/api/upload/*`ルートと`POST /api/folders`には書き込み権限が必要です。分類されていない変更操作は、安全のためFull accessの操作として扱われます。

## 手順

1. 確認や後片付けのリクエストを含め、クライアントが呼び出す正確なエンドポイントとメソッドを書き出してください。
2. 必要な作業がすべて一覧表示またはダウンロードの場合は**読み取り専用**を、取り込みだけを行い別の方法で確認できる場合は**アップロードのみ**を選択してください。
3. 名前の変更、移動、共有、削除、または読み取りと制限された書き込みの組み合わせが必要な場合にのみ**フルアクセス**を選択してください。
4. プロトコル、ワークスペース、接続元、使用量、有効期限の制限を追加してください。これらが操作権限の代わりになるとは考えないでください。
5. キーを生成し、ステータスと出力によって選択した操作が機能すると確認できる、目的のリクエストを1つ実行してください。
6. その分類外の安全なリクエストを1つ実行し、`This credential's scope is '<scope>' and cannot perform METHOD /path`が返ることを確認してください。

## アップロードに関する重要な詳細

Upload onlyのカードには**新しいファイルを追加してください。既存のファイルは読み取りも削除もできません。**と記載されています。アップロードのエンドポイントでは、存在する同名のファイルに新しいバージョンとして追加される場合があります。既存ファイルのバージョン履歴を決して変更してはならない連携では、一意のファイル名を使用してください。

キーの実効アクセス範囲は、権限、選択した接続先、ワークスペースまたはフォルダーの範囲、現在のロール、IPと時間の条件、使用量制限、プランのルール、コンテンツのロックをすべて満たす範囲です。Full accessでもこれらの制御を回避できません。

キーは作成後に編集できません。本番環境の認証情報の権限を狭めたり広げたりするには、複製可能な設定を複製し、新しいシークレットを生成してクライアントを移行し、検証後に以前のキーを失効してください。

## 結果の確認

選択したキーで必要な1種類の操作が実行され、境界を試すリクエストには正確なスコープ拒否が返されます。制限を追加の権限と取り違えることはありません。

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="最小権限の認証情報を作成するため、読み取り、アップロード、フルアクセスを選ぶDosyaのAPIキー権限の画面。" width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>必要な最小限の権限を選び、その境界の両側を検証してください。<a href="/screenshots/api-key-permission-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [キーをフォルダーに制限する](/developers/api-key-folder-access)
- [利用可能なプロトコルを制限する](/developers/api-key-protocols)
