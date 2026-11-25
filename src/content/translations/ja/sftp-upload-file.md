---
{
  "articleId": "hc-sftp-upload-file",
  "locale": "ja",
  "revision": 1,
  "title": "SFTPでファイルをアップロードする",
  "summary": "dosyaのSFTPでファイルをアップロードし、CLOSEによる確定を待ってリモートのバイトデータを確認します。サポートされない再開や空ファイルの動作も説明します。",
  "category": "integrations",
  "articleSlug": "sftp-upload-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/ftp-server/src/sftp.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/config.ts、apps/ftp-server/src/memory-limit.ts、apps/ftp-server/dosya-sftp.service、packages/test-harness/tests/sftp.int.test.tsを参照してローカルで実装を確認しました。本番環境へのファイルのアップロードは行っていません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP ファイル アップロード",
    "SFTPクライアントの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e933a71af1b56ed4f037188922c17cf80eaac5e4a35c55b879fc97420ee372a"
}
---
SFTPは転送中に書き込みチャンクを受け取りますが、クライアントがファイルハンドルを閉じるまでdosyaへのクラウドアップロードを開始しません。CLOSEの成功と、その後に確認するリモートの名前と容量が決定的な受領確認です。その応答前に進行状況が100%になっても、最終的な確認にはなりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" alt="書き込み可能なdosyaフォルダーを選び、有効なファイル上限を確認し、一意の名前で先頭からアップロードして、最終CLOSEの結果を待つ4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>書き込み可能なdosyaフォルダーを選び、有効なファイル上限を確認し、一意の名前で先頭からアップロードして、最終CLOSEの結果を待つ4段階の手順。<a class="workflow-map-full" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

一覧表示とアップロードが必要な通常のクライアントには**フルアクセス**キーを使用してください。**アップロードのみ**キーはバイトを送信できますが、ダウンロードできず、グラフィカルクライアントに必要な一覧表示もできないことがよくあります。ワークスペースのロールでも別途、SFTPとファイルのアップロードが許可されている必要があります。

## 手順

1. `sftp.dosya.dev:2222`に接続し、目的のワークスペースを開いて、書き込み可能な既存のフォルダーに入ってください。ローカルファイルを選ぶ前に移動先のパスを確認します。
2. 空でなく、有効なSFTPのファイルごとの上限以下の転送元を選択してください。現在のサービスの上限は352 MiBです。ワークスペースのファイル容量ポリシー、キーやロールの制限、容量枠、拡張子のルールによって実際の上限が低くなることがあります。
3. `put`またはクライアントの**アップロード**操作で一意の名前を付けてアップロードしてください。追記や再開は使用しないでください。書き込みハンドルは以前の先頭部分を持たずに開始され、サポートされない読み書き兼用や追記モードは拒否されます。
4. バイト数の表示が完了してもセッションを開いたままにしてください。最終CLOSEの結果を待ちます。**権限がありません**、`close failed: API 429`、ポリシーや容量枠の詳細、または**access to this workspace was revoked while the upload was in flight**が返される場合もあります。
5. フォルダーの一覧を更新し、リモートの容量をローカルの転送元と比較します。同じワークスペースのdosya **ファイル**を開き、名前と場所が一致することを確認してください。確定に成功するとフォルダーのキャッシュは無効化されます。
6. 整合性が重要な場合は、アップロードしたオブジェクトを別のローカルパスにダウンロードしてSHA-256を比較してください。使い捨てのテストファイルは、比較後に承認された方法でのみ削除します。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="ローカルファイルの送信に使うputコマンドをTransferの段階に示したdosyaのSFTP概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ローカルファイルの送信に使うputコマンドをTransferの段階に示したdosyaのSFTP概要。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

既存のファイル名にアップロードすると、そのファイルIDを使うバージョン管理されたアップロード処理が実行されます。独立したコピーが作成されるのではなく、現在のバイトデータが変わり、バージョンが追加されます。置き換える前に元のファイルを保持するか、新しい名前を使用してください。現在、0バイトのCLOSEではファイルは作成されません。

ゲートウェイは安全に再試行できる回数制限のレスポンスと一部のマルチパートのパートを再試行しますが、切断されたセッションをまたぐ永続的なアップロード再開には対応していません。CLOSEの結果が不明な場合は、書き込みを繰り返す前に移動先とバージョンの状態を確認してください。

## 期待される結果

最終CLOSEが成功し、リモートの一覧とdosyaのファイル画面に目的の名前、フォルダー、バイト容量が表示されます。ダウンロードした検証用コピーはローカルの転送元と一致します。上書きした場合は新しい現在のバージョンとして認識されます。

## 関連ガイド

- [SFTPクライアントを接続する](/integrations/sftp-connect)
- [制限付きのキーを使ってSFTPで接続する](/integrations/sftp-restricted-key)
