---
{
  "articleId": "hc-kopia-backup",
  "locale": "ja",
  "revision": 1,
  "title": "Kopiaでdosyaにバックアップする",
  "summary": "S3経由でdosyaのワークスペースに暗号化されたKopiaリポジトリを作成し、スナップショットの作成、検証、ファイルの復元を行います。",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/api/src/lib/s3/host-style.ts、apps/api/src/lib/s3/bucket-alias.ts、apps/api/src/pages/s3/[...path].ts、apps/api/src/lib/s3/router.ts、apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts、apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts、apps/api/wrangler.jsonc、apps/web/src/pages/integrations/s3.tsx、apps/web/src/lib/integrations.ts、apps/web/src/i18n/messages/en.jsonと、既存のガイドs3-connect、nas-backup、duplicati、api-key-backupに照らしてローカルでソースを確認しました。Kopiaのコマンドは、Kopia自身のS3フラグに従っていますが、本番環境では実行していません。バックアップのキーでKopiaのスナップショットを完了できるかは試していません。",
  "related": [
    "hc-restic-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "Kopia",
    "Kopia S3",
    "Kopia dosya バックアップ",
    "Kopia リポジトリ 作成 S3",
    "Kopia 復元",
    "Kopia メンテナンス",
    "S3互換 暗号化バックアップ"
  ],
  "sourceRevision": 1,
  "sourceHash": "9c13f7e47a6a7fd05130eb7b5ec47640e6be6be4e5478a39f78c6baf2eb33772"
}
---
Kopiaはフォルダーの暗号化された重複排除スナップショットを作成するツールで、コマンドラインまたはKopiaUIアプリから使えます。dosyaはリポジトリをワークスペース内の通常のファイルとして保存し、KopiaはdosyaのS3ゲートウェイを通じてアクセスします。リポジトリのパスワードとスナップショットのポリシーはKopia側で管理されます。パスワードを失ったリポジトリは、dosyaでは復旧できません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="4つの図で、S3認証情報の作成、Kopiaリポジトリの作成、スナップショットの作成、テスト用フォルダーへの復元を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopiaはs3.dosya.devに接続し、ワークスペースをバケットとして使います。プレフィックスによって、リポジトリごとに専用のフォルダーに分かれます。<a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- バックアップ先のワークスペースで**連携 → S3**を開きます。**接続設定**にある、`ws-`で始まる小文字のバケット名をコピーしてください。この名前でも、**Bucket**の横に表示されるIDと同じワークスペースにアクセスできます。
- Kopiaのエンドポイントにはホスト名`s3.dosya.dev`を指定します。Kopiaはホスト名だけを受け付けるため、ここでは`api.dosya.dev/s3`は使えません。
- コンピューターの時計が正確か確認してください。時計がずれていると、署名付きリクエストが失敗します。
- `--retention-mode`と`--retention-period`は設定しないでください。これらにはS3 Object Lockが必要ですが、dosyaのゲートウェイは対応していません。

## キーの権限の選び方

Kopiaは通常の動作の一部としてオブジェクトを削除します。メンテナンスでは不要になったインデックスとデータのblobが削除され、このメンテナンスはスナップショットの後に自動でも始まります。**バックアップ**のキーはすべての削除を拒否するため、**フルアクセス**を選び、**「S3」ゲートウェイ**だけを許可して、バックアップ先の**ワークスペース**に固定してください。

## 手順

1. **プロフィール → API（APIキー） → API：APIキーを作成**を開いて**フルアクセス**を選び、**制限と有効期限**で**選択したもののみ**、**「S3」ゲートウェイ**、ワークスペースを選択します。**キーを生成**を選択してください。
2. 新しいキーを展開し、**S3認証情報**の横にある**有効化**を選択します。ダイアログを閉じる前に**アクセスキーID**と**シークレットアクセスキー**をコピーしてください。
3. リポジトリを作成します。バケットと認証情報はご自身のものに置き換えてください。

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. 求められたらリポジトリのパスワードを決め、このコンピューター以外の場所に控えを保管してください。
5. `kopia snapshot create ~/Documents`でスナップショットを作成し、`kopia snapshot verify`を実行して読み戻せることを確認します。
6. `kopia snapshot list ~/Documents`でスナップショットIDを調べ、`kopia restore <snapshot-id> ~/kopia-restore-test`で復元して、いくつかのファイルを開いてください。

別のコンピューターからリポジトリにアクセスするには、同じフラグと同じパスワードで`kopia repository connect s3`を使います。

## 保持とストレージ

Kopiaは`kopia policy set`で設定した独自の保持ポリシーを適用します。メンテナンスで削除されたblobはワークスペースのゴミ箱に移り、完全に削除されるまでストレージに計上されます。完全に削除されるのは、ワークスペースのオーナーが無料プランなら7日後、有料プランなら30日後です。Kopiaの小さなファイルの一部は頻繁に書き換えられ、書き換えのたびに以前の内容がそのファイルのバージョン履歴に残ります。

リポジトリのフォルダーはKopiaに任せてください。dosya上でファイルを移動、名前変更、削除すると、スナップショットを読み取れなくなることがあります。コマンドが`SlowDown`やHTTP 429で失敗する場合は、少し待ってから同時に実行するジョブを減らしてください。

## 期待される結果

`kopia snapshot list`にスナップショットが表示され、`kopia snapshot verify`がエラーなく終わり、復元したファイルが開けます。ファイル画面では、ワークスペース内の`kopia/laptop`にリポジトリが表示されます。

## 関連ガイド

- [resticでdosyaにバックアップする](/integrations/restic-backup)
- [S3互換クライアントを接続する](/integrations/s3-connect)
- [APIキーの読み取り、アップロード、バックアップ、フルアクセス権限を選ぶ](/developers/api-key-scopes)
- [ゴミ箱の自動保持期間を理解する](/files/trash-retention)
