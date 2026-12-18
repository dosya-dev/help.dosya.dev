---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "ja",
  "revision": 1,
  "title": "JavaScript SDKを使い始める",
  "summary": "npmからdosyadevパッケージをインストールしてAPIキーで接続し、JavaScriptまたはTypeScriptで最初のファイルのアップロード、一覧表示、ダウンロードを行います。",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18に、dosya-jsリポジトリ（package.json、README.md、src/client.ts、src/http.ts、src/errors.ts、src/types/{common,upload,files,download,shares,workspaces}.ts、src/resources/{upload,files,download,workspaces}.ts）と、npmで公開されているdosyadev 0.2.0に照らしてローカルでソースを確認しました。サンプルコードはTypeScriptのstrictモードでSDKの型定義に対して型チェックしました。本番APIに対しては実行しておらず、Deno、Bun、ブラウザでの利用は試していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-java-get-started"
  ],
  "keywords": [
    "JavaScript SDK",
    "TypeScript SDK",
    "dosyadev npm",
    "Node.js ファイル アップロード",
    "npm install dosyadev",
    "dosya JSクライアント",
    "Nodeからファイルをアップロード"
  ],
  "sourceRevision": 1,
  "sourceHash": "b49fc3f4772e40410793880dae56e5b77e5d65b739e30ed1b4e1cfd26e264fe7"
}
---
dosyaのJavaScript SDKは、npmで`dosyadev`として公開しています。dosyaのREST APIを型付きの呼び出しで扱えるようにし、大きなアップロードを再開可能なパートに自動で分割し、ネットワークが切れたときには安全なリクエストを再試行します。このガイドでは、空のプロジェクトから始めて、ファイルを1つアップロードし、一覧に表示し、ダウンロードするところまでを説明します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="4つの図で、APIキーの作成、npmパッケージのインストール、ファイルのアップロード、ワークスペースの一覧での確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>SDKはキーを環境変数から読み取るため、キーをソースコードに書く必要はありません。<a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- **Node.js 18以降。** このパッケージには実行時の依存関係がなく、組み込みの`fetch`を使います。ES moduleとCommonJSの両方のビルドと、TypeScriptの型定義が含まれています。
- **APIキー。** [APIキーの作成と管理](/developers/api-key)の説明に従い、**プロフィール**の**API（APIキー）**で作成してください。サンプルはアップロードと読み取りの両方を行うため、このガイドでは**バックアップ**または**フルアクセス**を選びます。**アップロードのみ**のキーはアップロードはできますが、一覧表示とダウンロードはできません。プロトコルを制限する場合は、**REST API**を含めてください。

クライアントは`dos_`で始まらないキーを拒否します。そのため、ラベルを貼り付けてしまった場合や値が途中で切れている場合は、最初のリクエストを待たずにすぐ失敗します。

## インストールと接続

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

次のコードを`first-upload.mjs`として、`report.pdf`というファイルと同じ場所に保存します。

```javascript
import { readFile } from "node:fs/promises";
import { DosyaClient } from "dosyadev";

const client = new DosyaClient({ apiKey: process.env.DOSYA_API_KEY });

const { workspaces } = await client.workspaces.list();
const workspaceId = workspaces[0].id;

const { file } = await client.upload.file({
  workspaceId,
  fileName: "report.pdf",
  body: await readFile("report.pdf"),
  onProgress: (p) => console.log(`${p.percent}%`),
});
console.log("Uploaded", file.id);

const { files } = await client.files.list({ workspaceId, sort: "modified_desc" });
for (const f of files) console.log(f.name, f.sizeBytes);

const { url } = await client.download.getUrl(file.id, { ttl: 600 });
console.log(url);
```

`workspaces.list()`は最も古いワークスペースから順に返します。キーが1つのワークスペースに制限されている場合は、そのワークスペースだけが返されます。

## 手順

1. バックアップまたはフルアクセスの権限を持つAPIキーを作成し、dos_で始まる値をコピーします。
2. キーはコードに貼り付けず、JavaScriptが読み取る環境変数DOSYA_API_KEYに保存します。
3. Node.js 18以降を使うプロジェクトで、npm install dosyadevを実行します。
4. 上のサンプルをfirst-upload.mjsとして保存し、同じ場所にreport.pdfを置きます。
5. node first-upload.mjsを実行し、アップロードの割合が100まで上がるのを確認します。
6. 出力された一覧の先頭にreport.pdfがあり、ダウンロードリンクでファイルが開くことを確認します。

## 大きなファイルの場合

50 MiBまでのファイルは1回のリクエストで送信されます。それより大きいファイルは10 MiBのパートに分けて送信され、SDKはパートを1つずつ読み込むため、数GBのファイルでもメモリにすべてが保持されることはありません。フォルダーにすでにある名前でアップロードすると、2つ目のコピーではなく、そのファイルの新しいバージョンが追加されます。ワークスペースのルート以外に置くには、`folderId`を渡してください。

## 期待される結果

スクリプトは、アップロードの進行状況、新しいファイルのID、`report.pdf`が先頭にある一覧、ダウンロードリンクを出力します。リンクは`ttl`に渡した秒数が過ぎると期限切れになり、サーバー側で最大1時間に制限されます。ファイルはWebアプリのワークスペースにも表示されます。

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [APIキーの読み取り、アップロード、バックアップ、フルアクセス権限を選ぶ](/developers/api-key-scopes)
- [dosya SDKでエラーと再試行に対処する](/developers/sdk-errors-retries)
- [Java SDKを使い始める](/developers/sdk-java-get-started)
- [クラウドストレージREST APIクイックスタート](/developers/rest-api-quickstart)
