---
{
  "articleId": "hc-restic-backup",
  "locale": "ja",
  "revision": 1,
  "title": "resticでdosyaにバックアップする",
  "summary": "S3経由でdosyaのワークスペースに暗号化されたresticリポジトリを作成し、バックアップの実行、リポジトリのチェック、ファイルの復元を行います。",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/api/src/lib/s3/host-style.ts、apps/api/src/lib/s3/bucket-alias.ts、apps/api/src/pages/s3/[...path].ts、apps/api/src/lib/s3/router.ts、apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts、apps/api/wrangler.jsonc、apps/web/src/pages/integrations/s3.tsx、apps/web/src/lib/integrations.ts、apps/web/src/i18n/messages/en.jsonと、既存のガイドs3-connect、nas-backup、duplicati、api-key-backupに照らしてローカルでソースを確認しました。resticのコマンドは、restic自身のS3オプションに従っていますが、本番環境では実行していません。バックアップのキーでresticのバックアップを完了できるかは試していません。",
  "related": [
    "hc-kopia-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "restic",
    "restic S3",
    "restic dosya バックアップ",
    "restic リポジトリ",
    "restic init S3 エンドポイント",
    "restic 復元",
    "S3互換 暗号化バックアップ"
  ],
  "sourceRevision": 1,
  "sourceHash": "b4bbbb44e0b0b55fbe686b0ec9295bc92f5b51571761191c728f783fa7fe1529"
}
---
resticは、データがコンピューターを離れる前に暗号化するコマンドラインのバックアッププログラムです。dosyaはリポジトリをワークスペース内の通常のファイルとして保存し、resticはdosyaのS3ゲートウェイを通じてアクセスします。パスワード、スナップショット、保持のルールはrestic側で管理されます。dosyaはパスワードなしではリポジトリを開けないため、パスワードは大切に保管してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="4つの図で、S3認証情報の作成、resticの環境変数の設定、バックアップの実行、テスト用フォルダーの復元を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>resticはs3.dosya.devと通信し、ワークスペースをバケット、任意のフォルダーをリポジトリとして使います。<a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- dosyaで、バックアップ先のワークスペースの**連携 → S3**を開きます。**接続設定**にある、`ws-`で始まる小文字のバケット名をコピーしてください。この名前でも、**Bucket**の横に表示されるIDと同じワークスペースが開きます。
- エンドポイントには`api.dosya.dev/s3`ではなく`s3.dosya.dev`を使います。resticはパスの最初の部分をバケットとして読み取るため、`/s3`の形式では`s3`という名前のバケットとして扱われます。
- コンピューターの時計が正しいことを確認してください。時計が数分ずれていると、署名付きリクエストがすべて失敗します。

## キーの権限の選び方

resticは通常の動作中にファイルを削除します。コマンドのたびに自身のロックファイルを削除し、`forget --prune`はどのスナップショットにも不要なデータを削除します。**バックアップ**のキーは何も削除できないため、**フルアクセス**を選び、代わりに範囲を制限してください。**「S3」ゲートウェイ**だけを許可し、バックアップ先の**ワークスペース**に固定します。

## 手順

1. **プロフィール → API（APIキー） → API：APIキーを作成**を開いて**フルアクセス**を選び、**制限と有効期限**で**選択したもののみ**、**「S3」ゲートウェイ**、ワークスペースを選択します。**キーを生成**を選択してください。
2. キーの行を展開し、**S3認証情報**の横にある**有効化**を選択して、**アクセスキーID**と**シークレットアクセスキー**を保存します。シークレットは一度しか表示されません。
3. ターミナルで接続情報を設定します。バケットとフォルダーはご自身のものに置き換えてください。

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. `restic -o s3.bucket-lookup=path init`でリポジトリを作成します。求められたらパスワードを決め、このコンピューター以外の場所に保管してください。
5. `restic -o s3.bucket-lookup=path backup ~/Documents`でフォルダーをバックアップし、`restic -o s3.bucket-lookup=path check`を実行してリポジトリを読み取れることを確認します。
6. `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test`で空のフォルダーに復元し、復元したファイルをいくつか開いてください。

## 保持とストレージ

古いスナップショットを間引くには、たとえば`restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune`を実行します。resticが削除したファイルはワークスペースのゴミ箱に移り、完全に削除されるまでストレージに計上されます。完全に削除されるのは、無料プランでは7日後、有料プランでは30日後です。その分の容量に余裕を持たせてください。

リポジトリの管理はresticに任せてください。dosya上でリポジトリのフォルダー内のファイルを名前変更、移動、削除すると、リポジトリが壊れることがあります。実行が`SlowDown`や429のステータスで失敗した場合は、少し待ってから並列ジョブの数を減らしてもう一度お試しください。

## 期待される結果

`restic snapshots`にバックアップが表示され、`restic check`でエラーが報告されず、復元したファイルが通常どおり開けます。ファイル画面では、ワークスペース内の`restic/laptop`にリポジトリのフォルダーが表示されます。

## 関連ガイド

- [Kopiaでdosyaにバックアップする](/integrations/kopia-backup)
- [S3互換クライアントを接続する](/integrations/s3-connect)
- [APIキーの読み取り、アップロード、バックアップ、フルアクセス権限を選ぶ](/developers/api-key-scopes)
- [ゴミ箱の自動保持期間を理解する](/files/trash-retention)
