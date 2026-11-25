---
{
  "articleId": "hc-s3-rotate-access-key-safely",
  "locale": "ja",
  "revision": 1,
  "title": "S3アクセスキーを中断なくローテーションする",
  "summary": "S3に対応した別のAPIキーを作成して有効にし、一度だけ表示されるシークレットを保存します。すべてのクライアントを移行してテストした後、古いキーを安全に失効させます。",
  "category": "integrations",
  "articleSlug": "s3-rotate-access-key-safely",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にリリース済みの実装と照合し、「S3アクセスキーを中断なくローテーションする」をローカルで確認しました：`apps/web/src/components/api-keys/api-keys-section.tsx`、`apps/api/src/pages/api/me/api-keys/s3-credentials.ts`、`apps/api/src/pages/api/me/api-keys/[id].ts`、`apps/web/src/lib/api-keys.ts`。本番環境は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーで処理されます。未リリースの動作は記載していません。失効キャッシュに関する限定的な修正を2026-10-22にapps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.tsおよびAPIキーとキャッシュの対象テストで確認しました。記事全体のlastReviewed日は変更していません。本番の認証情報は使用していません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3アクセスキー 安全なローテーション",
    "S3互換接続の信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe1360d800e7368e8ad7ca17083468f78fc2e3e40d9535bb27ba1ee5d52e808b"
}
---
S3認証情報は1つのdosya APIキーに属し、その場で再生成することはできません。安全にローテーションするには、別のAPIキーを作成して新しいS3認証情報のペアを有効にし、動作を確認してクライアントを移行してから、古いキーを失効させます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" alt="S3アクセスキーを中断なくローテーションする4段階の手順図。古いAPIキーの制限を複製してワークスペース、フォルダーの範囲、上限を維持します。代替キーでS3を有効にして生成し、アクセスIDと一度だけ表示されるシークレットを保存します。すべてのS3クライアントを新しいキーに移行して許可されたリクエストの成功を確認し、古いキーを失効させ、そのアクセスIDが拒否されることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、古いAPIキーの制限を複製して範囲と上限を維持し、代替キーでS3を有効にしてアクセスIDと一度だけ表示されるシークレットを保存する手順を示します。すべてのS3クライアントを移行して許可されたリクエストの成功を確認し、古いキーを失効させてアクセスIDが拒否されることを確認します。<a class="workflow-map-full" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

古いアクセスキーIDのすべての使用先を洗い出してください。親キーのスコープ、S3の利用設定、ワークスペースまたはフォルダーアンカー、IP範囲、利用可能時間、有効期限、使用量の制限を記録します。**重複した設定を作成**は表示されている制限をコピーしますが、使用量の制限は空になり、有効期限は**有効期限なし**に戻ります。

新しい40文字のS3シークレットは一度だけ表示されます。コマンドライン、スクリーンショット、チケットではなく、クライアントのシークレットマネージャーに保存してください。

## 手順

1. **プロフィール → API（APIキー）**を開き、古いキーを展開して**重複した設定を作成**を選択します。
2. ローテーション用と分かる名前を新しいキーに付け、必要な使用量の制限と有効期限を再設定します。**「S3」ゲートウェイ**を有効にしたまま、**キーを生成**を選択します。
3. 新しい行を展開して**有効化**を選択し、**S3認証情報**に表示される新しい**アクセスキーID**、**シークレットアクセスキー**、エンドポイント、リージョンを保存します。
4. 1つのテストクライアントに新しいペアを設定し、対象のワークスペースまたはプレフィックスでスコープに許可された操作を確認します。
5. すべての本番クライアントで古いペアを置き換え、必要に応じて再起動または再読み込みし、新しいキーでリクエストが成功することを確認します。
6. 古いAPIキーの行で**招待を取り消す**を選択してAPIキーを無効化し、取り消せない操作の確認ダイアログで確定します。下記のキャッシュ期間を考慮し、影響のないリクエストで古いS3 IDが**InvalidAccessKeyId**として拒否されることを確認します。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="「S3アクセスキーを中断なくローテーションする」の参照画面：dosyaのS3互換アクセスの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「S3アクセスキーを中断なくローテーションする」の参照画面：dosyaのS3互換アクセスの概要ページ。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

新しいリクエストは代替ペアで認証されます。古いAPIキーを削除すると、通常のAPIキーキャッシュと紐付くS3認証情報キャッシュの両方の無効化が始まりますが、別のワーカーアイソレートやエッジキャッシュでは、画面上の確認後もしばらく認可が残る場合があります。APIキーキャッシュのTTLは5分です。テスト済みの代替ペアを使い続け、古いペアでのリクエストが拒否されるまで、影響のない操作を試してください。テストが終わるまで両方を有効にしておけば、ダウンタイムはありません。

新しいS3認証情報のペアを有効にできない場合は、代替キーにS3が含まれ、有効期限が切れておらず、ユーザーのロールでS3が許可されたワークスペースに固定されていることを確認してください。**S3 credentials already exist for this API key. Delete and recreate to regenerate.**は、その場でのシークレットのローテーションに対応していないことを示します。

## 関連ガイド

- [S3互換ツールで接続する](/integrations/s3-connect)
- [S3アクセスの問題を解決する](/troubleshooting/s3)
