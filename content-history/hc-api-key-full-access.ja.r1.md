---
{
  "articleId": "hc-api-key-full-access",
  "locale": "ja",
  "revision": 1,
  "title": "フルアクセスのAPIキーを安全に作成",
  "summary": "アクセス範囲、プロトコル、接続元、使用量、有効期限に明確な制限を設けたフルアクセスキーを作成し、必要な変更操作と設定した範囲を検証します。",
  "category": "developers",
  "articleSlug": "api-key-full-access",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/web/src/components/api-keys/create-key-dialog.tsx、apps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/lib/api-keys.ts、apps/api/src/pages/api/me/api-keys/s3-credentials.ts、apps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/kv-cache.ts、apps/api/src/lib/kv-defer.ts、apps/api/src/middleware.tsを照合してローカルで確認しました。本番環境の状態：改訂されたフルアクセスの手順は実環境での検証を待っています。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "APIキー フルアクセス",
    "APIキー操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "0a8f282a19dc24e0e504a47534ff19d0a733fe6616060f4f491c41909529f3ee"
}
---
**フルアクセス**では、他の条件の下でその認証情報に許可されるすべての種類の操作が可能になります。アカウントのメンバーロールと設定されたすべての制限は引き続き適用されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" alt="フルアクセスの選択、SFTP用のIP制限を避けながら別のS3認証情報を有効化、必要な操作のテスト、設定した範囲の検証を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フルアクセスの選択、SFTP用のIP制限を避けながら別のS3認証情報を有効化、必要な操作のテスト、設定した範囲の検証を4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## フルアクセスが必要か判断

画面ではこの権限を**アカウントでできるすべての操作です。読み取り、アップロード、移動、削除。**と説明しています。名前変更、移動、共有の作成、削除などの管理操作が必要なクライアントに選んでください。読み取りやレポート用のクライアント、取り込み専用のジョブには、より限定された権限を使用してください。

## 手順

1. **プロフィール → API（APIキー）**に移動し、**API：APIキーを作成**を押して、**用途**に用途を示す名前を入力してください。
2. **何ができますか？**で**フルアクセス**を選び、**制限が最も少ない**バッジを読んでから先に進んでください。
3. **制限と有効期限**を開き、クライアントが使用するプロトコルだけを選んでください。アカウント全体へのアクセスが不要な場合は、ワークスペースを1つに固定してください。
4. クライアントに適している場合は、許可するIP範囲、利用可能な時間帯、使用量の上限、30日または90日の有効期限を設定してください。SFTPを使う必要があるキーにはIP範囲を追加しないでください。
5. **キーを生成**を押し、一度だけ表示される`dos_…`の値を保存してください。S3の場合は行を展開し、**「S3」の認証情報**の**有効化**を選び、別のアクセスキーID、一度だけ表示されるシークレット、エンドポイント、リージョンをテスト前に保存してください。
6. 本番データへのアクセスを許可する前に、除外したプロトコルや別のワークスペースなど、設定した範囲外への安全なアクセスを試み、拒否されることを確認してください。

## 有効な権限

フルアクセスでも、現在のメンバーロール、ワークスペースのポリシー、ワークスペースやフォルダーの固定、非表示やロックされたデータ、プロトコルの選択、IPや時間の条件、使用量の制限、プランの上限、バックアップのロックは上書きされません。該当する各ルールによってリクエストの範囲が狭まります。

フォルダーアンカーはWebDAVとS3でのみ有効です。RESTで管理する場合は、フォルダーアンカーを設定せずワークスペースを固定してください。プロキシは利用者の接続元アドレスを確認できないため、IP制限付きのキーではSFTPを使用できません。キーは作成後に編集できません。制限を変更する必要がある場合は、**重複した設定を作成**を使うと新しいシークレットが作成されます。

`dos_…`の値は**「キー名」の準備ができました。**ダイアログにのみ表示され、S3のシークレットは認証情報の有効化時にのみ表示されます。取り消すとキーの行が削除され、元に戻せません。またRESTとS3のキャッシュ項目の無効化が予約されます。キャッシュされた認証結果は最大5分間残る場合があります。アクセスの遮断が完了したと判断する前に、クライアントを停止し、廃止したすべての認証情報が拒否されることを確認してください。

## 期待される結果

認証情報を使ってクライアントに必要な管理上の変更操作と読み取りを実行できます。一方、意図的に除外したワークスペース、プロトコル、接続元、時間帯にはアクセスできません。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「フルアクセスのAPIキーを安全に作成」の参考画面。Get API KeyとView SDKsのリンクがあるdosyaのREST API概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「フルアクセスのAPIキーを安全に作成」の参考画面。Get API KeyとView SDKsのリンクがあるdosyaのREST API概要ページ。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーを作成](/developers/api-key)
- [キーのスコープを選択](/developers/api-key-scopes)
