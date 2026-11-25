---
{
  "articleId": "hc-workspace-create-custom-role",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースのカスタムロールを作成する",
  "summary": "詳細な権限、アクセス条件、使用量上限を持つワークスペースのカスタムロールを作成し、割り当てに使用できることを確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-create-custom-role",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にカスタムロール編集画面、権限の登録情報、ロール作成・更新API、付与可能な権限の上限、入力検証、ロールの統合テストをローカルで確認しました。本番環境のロールは作成していません。",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "ワークスペース カスタムロール 作成",
    "カスタムロール 権限",
    "ワークスペース アクセス条件",
    "クラウドストレージ ロール"
  ],
  "sourceRevision": 6,
  "sourceHash": "f8c6b874040d41c4d8ea7924ca8b436a99f948a5974df466014ecd194f65d3eb"
}
---
カスタムロールはワークスペース権限と、任意のネットワーク、時間帯、使用量の制限を組み合わせます。組み込みのオーナー、管理者、メンバー、閲覧者の権限が必要な作業に対して広すぎる、または狭すぎる場合に作成します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" alt="ロール名から権限、アクセス条件、使用量の上限、割り当て準備の確認までのカスタムロール作成。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>必要な最小限の権限を定義し、必要な運用上の制限を追加してから、人に割り当てる前にロールを保存します。<a class="workflow-map-full" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 要件と制限

作成者はワークスペースに所属し、**ロールを管理**を持つ必要があります。自分がすでに持つ権限だけを有効にできます。上限外の行は**この権限を持っていないため、付与できません。**とともに無効になります。古いリクエストや細工されたリクエストが画面を回避した場合、サーバーは許可されないキーを示します。

ロール名は1〜50文字で指定します。新しいロールはすべての権限が無効な状態で始まり、そのワークスペース専用のカスタムロールとして作成されます。保存しても既存メンバーや招待中のメンバーには割り当てられません。

編集画面では36個の操作が**ファイル**、**フォルダー**、**共有**、**チーム**、**ワークスペースの識別情報**、**ワークスペースの上限**、**ワークスペース全般**、**ファイル管理**、**ページへのアクセス**、**プロトコルへのアクセス**に分類されます。機能とそれを表示するページは別の場合があります。たとえば**共有リンクを作成**と**共有へのアクセス**は手順の異なる部分に対応します。

## 手順

1. **チーム**を開き、**ロールガイド**の**カスタムロールを作成**を選択するか、**ワークスペースの設定**を開いてロールのセクションに進みます。
2. **ロールの基本情報**で`External reviewer`など具体的な**ロール名**を入力します。
3. **権限**で必要な操作とページだけを有効にします。**任意のファイルを削除**、**ロールを管理**、**ファイルとフォルダーをロック**、**ファイルとフォルダーを非表示**などの破壊的な操作には特に注意してください。
4. ネットワークの制限が必要な場合は**許可するIP範囲**にCIDR値をカンマ区切りで追加します。RESTと同期はリクエストのアドレスを評価し、WebDAVとS3も各ゲートウェイで同じ条件を適用します。SFTPゲートウェイはメンバーの元のアドレスを検証できないため、IP許可リストのあるロールのアクセスを拒否します。
5. 必要に応じて**利用可能時間に制限**を有効にし、タイムゾーン、曜日、開始・終了時刻を選びます。
6. **利用制限**で**毎分のリクエスト数**、**日次の送信データ量（GB）**、**最大ファイルサイズ（MB）**、**同時転送数の上限**を無制限にする場合は空欄にし、制限する場合は正の値を設定します。
7. **ロールを作成**を選択し、**ロールを作成しました。 — 新しいロールを割り当てられるようになりました。**を待ちます。
8. **既存のロール**で新しい行に**カスタム**と表示され、有効な権限の数が確認結果と一致することを確認します。

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="ロールの名前、分類された権限スイッチ、任意のアクセス条件、使用量上限の項目を表示するカスタムロール編集画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>編集画面は権限と制限をまとめて保存します。使用量の項目が空欄の場合、その項目にはロール単位の上限がありません。<a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 制限の組み合わせ

ロールの条件はそのロールを割り当てられたすべてのメンバーに適用されます。個別のAPIキーの制限はロールの制限と共通する範囲で適用され、どちらも他方を広げることはできません。4つの使用量上限はすべてのプロトコルに適用されます。IP許可リストはREST、同期、WebDAV、S3を制限し、SFTPは元のクライアントアドレスを検証できないため、そのロールでは使用できなくなります。

定義の作成時には誰にも割り当てられていないため通知は送られません。後から管理者が割り当て済みカスタムロールの権限スイッチを編集すると、保持者全員に追加・削除された権限を説明するアプリ内通知が届きます。現在、条件や使用量上限の変更ではこの権限変更通知は送られません。

## 作成エラーへの対処

- **Role name is required**は前後の空白を除いた名前が空であることを示します。
- **Role name too long (max 50)**は名前を短くする必要があります。
- **You don't have permission to manage roles**はロールに**ロールを管理**がないことを示します。
- **You can't grant permissions you don't hold yourself: ...**は付与可能な上限を超える権限を示します。そのスイッチを解除するか、オーナーにロール作成を依頼してください。
- **サーバーに接続できません。接続を確認して、もう一度お試しください。** 確定していません。再接続してもう一度送信してください。

カスタムロールを後から削除するには、割り当てられた全メンバーを別のロールに移し、そのロールを使用する保留中の招待と有効な招待リンクをすべて無効化する必要があります。削除すると定義は完全に消えるため、後処理の前に再割り当てしてください。

## 期待される結果

カスタムロールが**既存のロール**に表示され、意図した権限数とアクセス条件、数値の上限が保存され、条件を満たすメンバーと招待のロール選択欄で使用できます。

## 関連ガイド

- [ロールを理解する](/workspaces/roles)
- [メンバーのロールを変更する](/workspaces/workspace-change-role)
