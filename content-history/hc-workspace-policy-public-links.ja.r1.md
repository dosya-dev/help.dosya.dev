---
{
  "articleId": "hc-workspace-policy-public-links",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースの公開共有リンクを制限する",
  "summary": "新しい公開共有リンクを無効にするかパスワードを必須にし、既定と最大の有効期限を設定して、既存URLと自動的に短縮された期間を正しく確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-policy-public-links",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/settings.tsx、apps/api/src/lib/share/create.ts、apps/api/src/lib/share/update.ts、apps/api/src/pages/api/workspaces/[id]/settings.ts、apps/api/src/lib/share/create.unit.test.tsでローカルの実装を確認しました。本番環境の共有は変更していません。",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "ワークスペース ポリシー 公開リンク",
    "ワークスペースポリシーの適用",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "932e6572effce99fe110f6d1df9eee3c5b6c1845a171001b1c860d030f51bee5"
}
---
ワークスペースのセキュリティ設定は新規および編集する共有リンクを制御します。作成を無効にしても既存URLは失効しないため、有効なリンクは別途確認して失効させる必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" alt="1つのセキュリティルール、Settings updatedの通知、パスワード必須の正確な拒否、古いリンクの別途確認を示す4段階の公開リンクポリシー手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>設定が反映されてから使い捨てリンクを1つテストし、既存URLは別途処理してください。パスワード必須の場合は指定のワークスペースエラーが返されます。<a class="workflow-map-full" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 管理者には**設定へのアクセス**と**設定を管理**が必要です。
- テストする人には**共有リンクを作成**と選択したファイルまたはフォルダーへのアクセスも必要です。
- 使い捨ての項目を用意してください。URLを失効させると、そのトークンについては元に戻せません。

## 手順

1. 対象ワークスペースで**ワークスペースの設定 → セキュリティ**を開いてください。
2. **公開共有リンクを無効化**または**共有リンクにパスワードを必須化**を有効にするか、**共有リンクの最長の有効期限**と**共有リンクの標準の有効期限**を選択してください。
3. 行の保存操作を選び、**設定を更新しました。 — セキュリティ設定を保存しました。**を待ってください。
4. キャッシュの反映後、一般メンバーのセッションから使い捨て項目の共有ダイアログを開いてください。
5. 新しいリンクを1つ試し、返されたURLをプライベートウィンドウで開いて、パスワードと実効有効期限の動作を確認してください。
6. **共有**を開いて古いリンクを別途確認し、ポリシーに合わないものを失効させてください。

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="ワークスペースの公開共有リンク制限に関する参考画面。共有、セキュリティ、メンバー操作のdosyaワークスペースポリシー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ワークスペースの公開共有リンク制限に関する参考画面。共有、セキュリティ、メンバー操作のdosyaワークスペースポリシー。<a href="/screenshots/workspace-policy-security-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## ルールの動作

作成を無効にするとサーバーは**Share links are disabled for this workspace**を返します。パスワードが必須の場合、パスワードを入力しないと**このワークスペースではすべての共有リンクにパスワードが必要です。**が返されます。共有パスワードは8文字以上必要です。

有効期限の上限として画面では制限なし、1、7、30、90、365日を選べます。サーバーは3,650日までの整数を受け付けます。上限より長い期間を指定するとワークスペースの上限に自動的に短縮されます。既定値は最初に選択される値で、上限を超えることはできません。

## 期待される結果

新しいリンクの動作が保存されたルールと一致し、使い捨てURLで実効パスワードと期間を確認でき、削除が必要な古いリンクはそれぞれ失効しています。

## トラブルシューティング

**You don’t have access to workspace settings.** ロールに**設定へのアクセス**がありません。

**You don’t have permission: manage settings.** ページにアクセスできるロールにも、セキュリティ設定を保存する権限が必要です。

**リンクの期限が選択した期間より短くなります。** ワークスペースの最大値によって指定期間が自動的に短縮されます。フォームの入力をそのまま信頼せず、作成したリンクを確認してください。

## 関連ガイド

- [ワークスペースポリシーを設定する](/workspaces/policies)
- [ロールを選ぶ](/workspaces/roles)
