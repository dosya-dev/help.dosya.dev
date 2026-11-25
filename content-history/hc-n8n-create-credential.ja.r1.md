---
{
  "articleId": "hc-n8n-create-credential",
  "locale": "ja",
  "revision": 1,
  "title": "n8nでdosyaの認証情報を作成",
  "summary": "専用のフルアクセスRESTキーを作成し、一度だけ表示されるキーをn8nに保存します。パスワードを公開せずに認証テストの失敗に対処します。",
  "category": "integrations",
  "articleSlug": "n8n-create-credential",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/n8n/credentials/DosyaApi.credentials.ts、apps/n8n/nodes/Dosya/transport.ts、apps/n8n/test/package.test.mts、apps/n8n/test/transport.test.mts、apps/n8n/README.md、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/web/src/components/api-keys/api-keys-section.tsx、apps/api/src/pages/api/me/api-keys/index.ts、apps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts、apps/api/src/lib/api-key-limits.ts、apps/api/src/lib/kv-cache.tsのコードをローカルで確認しました。モックを使ったパッケージテスト、認証情報の仕様、取り消し時のキャッシュ動作を確認しました。キーの作成や本番APIの呼び出しは行っていません。",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n 認証情報 作成",
    "Zapierとn8nの自動化",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fc96c4d0239d32c1e9e72775f082d00afc00e288f48fc955a0f0368c60c4bef"
}
---
dosyaのコミュニティノードに必須の認証情報フィールドは**API Key**のみです。dosyaの`dos_…`トークンをパスワード値として保存し、`https://api.dosya.dev`にのみ`Authorization: Bearer`として送信し、`GET /api/me`でテストします。

<figure class="help-screenshot"><a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp"><img src="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp" alt="dosyaの専用RESTキーの生成から、n8nでdosya.dev APIの認証情報として保存してテストするまでの手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosyaでキーを作成し、一度だけ表示される値を控えてn8nの認証情報にある唯一のシークレット欄に貼り付けます。<a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 認証情報を作成する前に

- 最初に`n8n-nodes-dosya`コミュニティノードをインストールまたは選択してください。リポジトリのパッケージバージョンは**0.1.1**で、n8n **2.42**（`n8n-workflow` 2.42.4）とNode.js **22**でビルドおよびテストされています。
- ローテーションが他のツールに影響しないよう、n8n用と分かる名前の別のキーを使用してください。無料プランではユーザーごとにAPIキーを**3**件まで作成できます。すべてのアカウントの絶対上限は**20**件で、期限切れのキーも取り消すまで数に含まれます。
- トークンを生成する前にn8nの暗号化された認証情報ストアを準備してください。dosyaがAPIキー全体を表示するのは一度だけです。
- 現在のノードですべての操作を行うには**フルアクセス**が必要です。読み取り専用キーは認証できますが認証情報のルールを満たしません。アップロード専用キーはアカウントテストに合格できず、読み取り操作もできません。

## 手順

1. dosyaでアカウントメニューを開き、**プロフィール**、**API（APIキー）**、**API：APIキーを作成**の順に選択してください。
2. **用途**に`n8n production uploads`などの識別しやすい値を入力してください。キー名は最大**64文字**です。
3. **何ができますか？**で**フルアクセス**を選択してください。**制限と有効期限**で**プロトコル**を**選択したもののみ**に設定し、**REST API**を選択してください。
4. 必要に応じて1つの**ワークスペース**を選び、認証情報を固定してください。フォルダーアンカーは空欄にしてください。フォルダーに固定されたキーはWebDAVとS3でのみ使用でき、n8nのRESTノードでは拒否されます。
5. 有効期限と、n8nホストが満たせるIP、利用可能時間、使用回数の制御を必要に応じて設定してください。ワークスペースへの固定はキーの範囲を狭めるもので、そのワークスペースでのロールを超える権限をオーナーに付与するものではありません。
6. **キーを生成**を選択し、**is ready**ダイアログからトークン全体をコピーして、安全な場所に保管してから**完了**を選択してください。
7. n8nで**dosya.dev API**タイプの認証情報を作成してください。**API Key**にトークンを貼り付けてください。この欄にdosyaのアカウントパスワードを入力しないでください。
8. 認証情報を保存し、n8nの認証テストを実行してください。テストは直ちに`https://api.dosya.dev/api/me`を呼び出し、`User-Agent`にノードのバージョンを含めて送信します。

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="n8nのコミュニティノードに必要なdosya.dev APIの認証情報とZapierの設定を区別するためのdosya Zapier概要画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>このZapier画面ではn8nのシークレットは作成されません。n8n用にはプロフィールでRESTキーを生成し、**dosya.dev API**の認証情報に保存してください。<a href="/screenshots/zapier-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 実行結果

n8nに認証情報の確認が成功したことが表示され、保存した認証情報をdosyaノードで使えるようになります。このテストで確認できるのは、キーが受け入れられ、フルアクセス権限を持つことです。選択した各ワークスペース、フォルダー、プランの上限、メンバーのロールによって後続の操作が許可されるかどうかは確認できません。

dosyaのキーの行には、名前、**フルアクセス**、**REST API**、適用範囲、有効期限、最終使用日時が表示されます。n8nはシークレットを保存します。dosyaには識別子の一部のみが保持され、トークン全体を再表示することはできません。

## 具体的な失敗と対処方法

| 結果 | 対処方法 |
| --- | --- |
| **This key is read-only. Uploads, folders and share links need a key with Full access scope.** | フルアクセスの代替キーを作成してください。n8nの変更で既存のキーの権限を広げることはできません。 |
| **dosya.dev did not accept the API key** | トークンの欠落、取り消し、有効期限切れを確認してください。一度だけ表示された値を紛失した場合は代替キーを生成してください。 |
| **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** | フォルダーアンカーを指定せずにキーを作り直してください。ワークスペースへの固定はこのノードで使用できます。 |
| **The free plan allows 3 API keys. Delete one or upgrade for more.** | 別のキーを生成する前に、未使用または期限切れのキーを取り消してください。 |
| **Maximum of 20 API keys reached** | アカウントの一覧から不要な認証情報を削除してください。 |
| **Name must be 64 characters or less** | **用途**を短くして再送信してください。 |

キーの取り消しは元に戻せません。成功したAPIキーの照合結果は、アイソレート内で**30秒**間保持されるメモリ層を含め、最大**5分**キャッシュされる場合があります。先に代替キーを作成して検証し、影響を受けるワークフローを更新してから古いキーを取り消し、5分後に再テストしてください。トークンがログ、スクリーンショット、ワークフローデータに現れた場合は、露出したコピーの削除に頼らずローテーションしてください。

## 関連ガイド

- [Zapierを接続する](/integrations/zapier)
- [n8nを接続する](/integrations/n8n-connect)
