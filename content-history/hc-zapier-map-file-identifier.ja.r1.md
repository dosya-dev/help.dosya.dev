---
{
  "articleId": "hc-zapier-map-file-identifier",
  "locale": "ja",
  "revision": 1,
  "title": "Zapierでdosyaのファイル識別子をマッピングする",
  "summary": "Zapierでdosyaの安定したFile IDをマッピングし、ルートと不明なフォルダーを区別して、バージョンが変わっても操作対象を意図したファイルに保ちます。",
  "category": "integrations",
  "articleSlug": "zapier-map-file-identifier",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/zapier/src/lib/file-row.js、apps/zapier/src/triggers/new-file.js、apps/zapier/src/searches/find-file.js、apps/zapier/src/lib/files.jsでローカルの実装を確認しました。このZapierの手順の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "Zapier ファイル識別子 マッピング",
    "Zapier ワークフローの信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a307458d91413f172844e7b51a473d35354969fbec6bb9e4d9fd51b786a40a6"
}
---
dosyaのファイル名は重複や変更があり得ます。Zapierは安定した識別子を`id`と`file_id`の両方で出力します。どちらも同じファイルレコードを識別し、`name`は表示用のデータです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" alt="固有のファイルのテスト、File IDまたはfile_idのマッピング、nullのfolder_idをルートとして扱うこと、後続IDと送信元の照合を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>固有のファイルのテスト、File IDまたはfile_idのマッピング、nullのfolder_idをルートとして扱うこと、後続IDと送信元の照合を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 送信元のdosyaトリガーまたは**Find a File**ステップで、固有の名前を持つ機密でないファイルを使ってテストし、返された項目を確認してください。
2. ファイルを要求する後続のdosya操作に**File ID**（`file_id`）をマッピングしてください。トップレベルの`id`も同一で、Zapierがトリガー配信を重複排除できるよう存在します。
3. **File name**を識別子としてマッピングしないでください。異なるフォルダーに同じ名前を付けることができ、後で名前を変更しても安定したファイルIDは変わりません。
4. `folder_id`は振り分けにのみ使用してください。フォルダーIDの`null`はワークスペースのルートを明示的に意味し、連携がフォルダーの確認に失敗したことを意味しません。
5. バージョンが重要な場合は**New File**のWebhookまたはトリガーサンプルから`version`を使用してください。**Find a File**は2つの検索経路で一貫したバージョン項目を返さないため、意図的にバージョンを保証しません。
6. 後続のテストを1回実行し、返されたファイルIDを送信元の出力と比較してください。保存済みサンプルを使う場合は公開前に更新し、テストレコードがまだ存在して選択したワークスペースに属することを確認してください。

トリガーの`file`項目は遅延ポインターです。Zapierがバイトデータをダウンロードするのは後続ステップが実際にその項目を使用したときだけです。名前またはIDだけのマッピングではファイル転送やダウンロードの送信量消費は発生しません。

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Zapierでのファイル識別子のマッピングに関する参考画面。dosyaのZapier連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zapierでのファイル識別子のマッピングに関する参考画面。dosyaのZapier連携の概要。<a href="/screenshots/zapier-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

操作は正確で安定したdosyaファイルIDを受け取り、名前が重複した場合やバージョンが追加された場合も意図したレコードを対象にします。フォルダーの振り分けでは`null`をルートとして扱い、検索レスポンスにないバージョンを作り出しません。

## 関連ガイド

- [dosyaをZapierに接続する](/integrations/zapier)
- [Zapierの問題を解決する](/troubleshooting/zapier)
