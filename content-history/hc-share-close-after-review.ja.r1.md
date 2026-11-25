---
{
  "articleId": "hc-share-close-after-review",
  "locale": "ja",
  "revision": 1,
  "title": "レビュー完了後に共有リンクを閉じる",
  "summary": "必要なアクティビティの証拠を保存し、正しい共有リンクを無効化して、ログを削除せずにURLが恒久的な無効化状態を返すことを確認します。",
  "category": "sharing",
  "articleSlug": "share-close-after-review",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：apps/web/src/pages/shared.tsx、apps/web/src/pages/share-analytics.tsx、apps/api/src/pages/api/shares/[id]/revoke.ts、src/components/share/ShareShell.astro。",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "レビュー後に共有を閉じる",
    "共有リンクの送付から終了まで",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "9b8416b715249585fae2647ea5923f214f1ccd43b54750d4e095e425b5532bd9"
}
---
無効化は取り消せません。選択した共有URLは直ちに使えなくなりますが、分析記録や元のファイル、フォルダー、バンドルは削除されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" alt="対象の共有を正確に特定し、分析情報を保存し、取り消せない無効化を確認して、古いURLにLink revokedと表示されるか試す4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>対象のトークンを無効化する前に必要な管理側の証拠を保存し、公開URLが恒久的な終了状態を返すことを確認してください。<a class="workflow-map-full" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **共有** → **自分が作成**を開き、対象のリンクを選んで、表示名とURLを照合してください。`view_all_shares`、または作成者であることに加えて`view_own_shares`が必要です。フォルダーのアクセス範囲も適用されます。
2. 終了前にリンクの分析を確認してください。選択した7日、30日、90日の表示と必要な最新イベントの行を記録してください。無効化しても消去されませんが、先に状況を保存しておくと後から確認しやすくなります。
3. 分析ページで**招待を取り消す**（共有リンクを無効化する操作）を選択し、**このリンクを無効化**を読んで**リンクを無効化**を確定してください。確認画面には、リンクを持つ人は直ちにアクセスできなくなり、操作は取り消せないと表示されます。
4. **共有リンクを無効化しました。**を待ってください。ページは**無効化済み**に変わり、**リンクをコピー**がなくなり、**新しいリンクを作成**が表示されます。再度無効化すると**Already revoked**が返されます。
5. 古いURLをプライベートウィンドウで開いてください。**Link turned off**という見出しと、送信者がリンクを無効化したため開けない旨の説明が表示され、公開APIはHTTP 410を返します。
6. **共有**に戻り、無効化済みの行を監査記録として残してください。アクセスを再開する必要がある場合に限り、別のリンクを作成してください。古いトークンが再び有効になることはありません。

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="後で閉じるリンクを特定するためのURLと送付操作を示す、共有作成の確認画面。" width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>作成時に正確なURLを記録し、後の**Revoke**操作とプライベートウィンドウでのテストが目的のリンクを対象にするようにしてください。<a href="/screenshots/share-created-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

古いURLは恒久的に使用できなくなり、分析情報と無効化時刻は引き続き表示されます。元のコンテンツはワークスペースに残ります。

**無効化はリンク単位です。同じコンテンツへの他の共有リンクは引き続き使えます。**
**管理側のページには関連する対象が必要なため、対象が見つからない場合は無効化できないことがあります。**

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [送付を監査する](/sharing/audit-delivery)
