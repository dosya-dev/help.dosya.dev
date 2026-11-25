---
{
  "articleId": "hc-ai-app-permissions",
  "locale": "ja",
  "revision": 1,
  "title": "AIアプリの権限を確認する",
  "summary": "AIの同意画面の各ラベルを理解し、認可を読み取り可能な1つのワークスペースに限定し、不要な任意のアカウントアクセスを外して、不審なコールバック先を拒否します。",
  "category": "integrations",
  "articleSlug": "ai-app-permissions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/connect/ai.tsx、apps/web/src/lib/ai-brands.ts、apps/api/src/lib/oauth/consent.ts、apps/api/src/lib/oauth/consent.unit.test.ts、apps/api/src/lib/oauth/server.ts、apps/api/src/lib/oauth/server.unit.test.ts、apps/api/src/pages/api/oauth/consent.ts、apps/api/src/pages/api/oauth/consent.unit.test.ts、apps/api/src/mcp-principal.ts、apps/api/src/mcp-gateway.ts、apps/api/src/lib/plans.ts、apps/web/src/pages/profile/ai-apps.tsxの原典をローカルで確認しました。ローカルの原典と単体テストの契約を調査しました。本番環境でOAuthの承認や拒否は送信していません。",
  "related": [
    "hc-ai-app-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "AIアプリのスコープ",
    "ファイル読み取りスコープ",
    "アカウントアクセス",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "1043645b4967ed0a1911980cb138a663ce06d188792e51aff74dc5821dbe17ef"
}
---
同意画面はAI接続で実際に適用される境界です。dosyaは`files.read`と`account.read`のみを認識し、認可を1つのワークスペースに紐付け、認識できない要求スコープを破棄します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" alt="コールバックのバッジ、ワークスペース選択、必須のファイル読み取りスコープ、任意のアカウントスコープを示す権限確認図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず接続先を確認し、ワークスペースを選んで、クライアントが実際に必要とする任意のアクセスだけを残してください。<a class="workflow-map-full" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 各コントロールの意味

| 同意画面のコントロール | 許可されるアクセス |
| --- | --- |
| **読み取り可能なワークスペース** | コネクターの主体をその1つのワークスペースIDに制限します。他のワークスペースとVaultは認可の対象外です。 |
| **_workspace_のファイルを検索して読み取る** | 必須の`files.read`スコープです。ファイルの発見と読み取りを許可するため、dosyaはこれなしの接続を提供しません。 |
| **プランとストレージの表示** | 任意の`account.read`です。クライアントがプランとストレージの情報を読み取れます。ファイルだけが必要な場合は選択を解除してください。 |
| **アクセスを許可（_name_）** | 表示された接続先と選択したスコープの組み合わせを承認します。 |
| **拒否** | リクエストを拒否として完了し、使用可能な認可を作成しません。 |

このページには、このコネクターに常に適用される2つの除外事項も記載されています。内容の変更、共有、削除はできず、選択されていないワークスペースやVaultのデータを開くこともできません。ワークスペースのロールによってアクセスできるファイルがさらに少ない場合があります。OAuth権限によってメンバーとしてのアクセスが拡大することはありません。

## 手順

1. アプリのアイデンティティを、直前に行った操作と照合してください。**確認済み：**で始まるバッジは、自己申告のアプリ名ではなく正確なコールバックのホスト名に基づきます。dosyaは現在、ブランドの検証に`claude.ai`、`claude.com`、`chatgpt.com`、`chat.openai.com`を認識します。
2. **未確認 · _host_に送信**は接続先の表示として扱ってください。そのホストが意図して設定したクライアントのものである場合にのみ承認してください。localhostへのコールバックは、想定したローカルアプリがアクセスを待っている間だけ続行してください。
3. **読み取り可能なワークスペース**を確認してください。メニューにはメンバーになっている対象の非E2EEワークスペースが表示されます。選択してもメンバーへの追加やロールの変更は行われません。
4. **_workspace_のファイルを検索して読み取る**は選択したままにしてください。資源サーバーが必須とし、クライアントがリクエストから省略しても常に追加されます。
5. クライアントにアカウント情報が必要か判断してください。不要な場合は**プランとストレージの表示**の選択を解除してください。dosyaが任意のスコープを許可するのは、クライアントが要求し、画面に表示され、選択されたままの場合だけです。
6. 画面下部の**アクセス先：_host_**とサインイン中のメールアドレスを確認してください。どちらかが想定と異なる場合は**拒否**を選択し、クライアントのリクエストを閉じて、再試行前に調査してください。
7. 承認後、**プロフィール → 連携済みのAIアプリ**を開き、行のワークスペースとチップを選択内容と照合してください。チップには**ファイルの読み取り**と**プランとストレージ**が使用されます。

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="OAuthによるAIの同意認可には適用されないAPIキーのプロトコル、ワークスペース、有効期限の制限。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>これらのAPIキーの制限は再利用可能な開発者用の認証情報に適用されます。AIの同意認可は読み取り専用で、選択したワークスペースに制限され、**連携済みのAIアプリ**から管理します。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

保存された接続にはワークスペースが1つだけ指定され、常に**ファイルの読み取り**が表示されます。**プランとストレージ**は`account.read`を承認した場合にのみ表示されます。選択したワークスペースでの読み取りは成功します。書き込み、共有、削除、別のワークスペースの確認、E2EEスペースへのアクセスはコネクターの権限モデルの対象外です。

接続を解除して認可を取り消せます。これにより以降のトークン使用は停止しますが、クライアントがすでに受け取ったファイルの内容やアカウント情報は回収できません。無料プランの制限は認可ごとに別々に数えられ、**テキストの読み取り100回**と**画像変換25回**で、UTCの深夜にリセットされます。現在の有料プランの標準設定では両方とも無制限です。

## 安全に拒否または復旧する

- コールバックホスト、クライアントのアイデンティティ、サインイン中のメールアドレス、ワークスペースが想定と異なる場合は**拒否**を選択してください。
- **このアプリが読み取れるワークスペースがありません。エンドツーエンド暗号化されたスペースは連携できません。**はアカウントに選択可能な対象がないことを意味します。コネクターの要件を満たすためだけにE2EEスペースからデータを移すと、そのセキュリティ境界が変わります。
- **許可**を使用できない場合はワークスペースを選択してください。ワークスペースの値が空の間、ボタンは無効のままです。
- 有効期限が切れた同意リクエストは`410`を返し、画面には最初からやり直すよう表示されます。10分間有効なハンドルは延長も再利用もできません。
- 認識されないスコープは表示も許可もされません。クライアントが画面にない権限を受け取ったと主張する場合は、その行の接続を解除し、外部クライアントの問題として扱ってください。

## 関連ガイド

- [AIアプリの接続](/integrations/ai-app-connect)
- [APIキーの権限を選ぶ](/developers/api-key-scopes)
