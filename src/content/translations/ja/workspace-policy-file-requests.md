---
{
  "articleId": "hc-workspace-policy-file-requests",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースポリシーでファイルリクエストを管理する",
  "summary": "ロール権限とリクエストごとの制限でファイルリクエストへのアクセスを制御し、ゲストのアップロードがフォルダー、件数、容量、種類、有効期限に従うことを確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-policy-file-requests",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/file-requests.tsx、apps/api/src/pages/api/file-requests/create.ts、apps/api/src/pages/api/file-requests/index.ts、packages/test-harness/tests/file-requests.int.test.tsでローカルの実装を確認しました。本番環境のリクエストは作成していません。",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "ワークスペース ポリシー ファイルリクエスト",
    "ワークスペースポリシーの適用",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "0b5541eeb69b6b77186a7008c5e27607b0148581e9bba5805475db24c7b1b82a"
}
---
dosyaにワークスペース全体の「ファイルリクエストを無効にする」スイッチはありません。この公開アップロード経路はロール権限、送信先の範囲、各リクエストに保存された制限で管理します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" alt="ロールの権限、安全な送信先の範囲、リクエストごとの保護、許可されたアップロードの確認と失効を示す4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>最小権限と明示的な制限を適用してください。負数または整数でないファイル数は、使い捨ての公開URLをテストする前に拒否されます。<a class="workflow-map-full" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- リクエストの作成には**ファイルをアップロード**が必要です。URLによって未認証のゲストにアップロード権限が委任されるためです。
- リクエストの一覧には**自分の共有リンクを表示**または**すべての共有リンクを表示**が必要です。フォルダー制限によって表示される送信先も絞られます。
- Vaultと完全ロックされたフォルダーの外に使い捨ての送信先を用意してください。

## 手順

1. カスタムロールの編集画面を開き、どのロールに**ファイルをアップロード**を付与し、自分の共有レコードまたはすべての共有レコードを確認できるようにするか決めてください。
2. 最小権限のロールを保存し、それを割り当てたテストメンバーで再読み込みしてください。
3. **ファイルリクエスト**を開き、そのメンバーの範囲内の有効なフォルダーを送信先とする使い捨てリクエストを作成してください。
4. 分かりやすいタイトルと、必要な有効期限、最大ファイル数、最大ファイル容量、拡張子の許可リスト、パスワード、受信者アドレスを設定してください。
5. 発行されたゲストURLをプライベートセッションで開き、許可されたサンプルと選んだ制限を超えるサンプルを1つずつアップロードしてください。
6. 許可されたアップロードだけが送信先に表示されることを確認し、公開URLがファイルを受け付けないようリクエストを失効させてください。

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="ファイルリクエストのポリシー確認に関する参考画面。共有、セキュリティ、メンバー操作のdosyaワークスペースポリシー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ファイルリクエストのポリシー確認に関する参考画面。共有、セキュリティ、メンバー操作のdosyaワークスペースポリシー。<a href="/screenshots/workspace-policy-security-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 適用される制限

パスワードは8文字以上必要です。負の有効期限や容量、負数または整数でないファイル数は拒否されます。有効な受信者アドレスは最大100件処理され、予約されたサービスアドレスは黙って除外されず拒否されます。

リクエストの送信先には、存在しないフォルダー、別のワークスペースのフォルダー、非表示、Vault、完全ロックの対象を指定できません。フォルダーに制限された作成者はその範囲内に限定されます。ゲストのアップロードにもワークスペースの拡張子、ファイル容量、ストレージ、同時実行、ロックの制御が適用されます。

## 期待される結果

権限を持つメンバーは意図したリクエストレコードだけを作成・表示でき、ゲストの有効なファイルは選択した範囲に保存され、無効なサンプルは拒否されます。失効させるとURLは使用できなくなります。

## トラブルシューティング

**You don’t have upload permission in this workspace.** ゲストへのアップロード権限を委任すべきロールに限り、**ファイルをアップロード**を追加してください。

**Destination folder not found**または**folder_locked.** Vaultと完全ロックの外にある、表示可能で有効な送信先を選択してください。

**メンバーのリクエスト一覧が空です。** **自分の共有リンクを表示**も**すべての共有リンクを表示**も持っていないか、フォルダーの範囲が送信先を含んでいません。

## 関連ガイド

- [ワークスペースポリシーを設定する](/workspaces/policies)
- [ロールを選ぶ](/workspaces/roles)
