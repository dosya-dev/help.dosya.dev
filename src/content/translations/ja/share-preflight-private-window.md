---
{
  "articleId": "hc-share-preflight-private-window",
  "locale": "ja",
  "revision": 1,
  "title": "プライベートウィンドウで共有リンクを事前確認する",
  "summary": "アカウントやアクセス許可のCookieがない状態で共有をテストし、サーバーが指定する順序で認証を完了して、送信前に有効期限、本人確認、プレビュー、ダウンロードの動作を確認します。",
  "category": "sharing",
  "articleSlug": "share-preflight-private-window",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に現在のコードの動作と照合してローカルで確認しました。本番環境へのデプロイは検証していません。照合先はsrc/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/verify-code.ts、apps/api/src/lib/auth.tsです。",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "共有リンクをプライベートウィンドウで事前確認",
    "共有リンクの配信から終了まで",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a6670e1b0790910d6f04a2268eec1556ee88907aaa5c2a62bf7fb8d681c178d"
}
---
プライベートウィンドウでは、dosyaへのサインインや以前の共有Cookieがない、新しい受信者のセッションを再現できます。すべてのアクセス制御を設定した後、実際に送る最終URLをそのままテストしてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" alt="4段階の図。有効なURLをコピーし、メール認証、パスワード認証の順に完了して、View onlyまたはダウンロード操作を確認し、新しいセッションで再確認する流れを示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>既存のURLを送信する前に、新しいブラウザで認証の順序とダウンロードポリシーを含め、受信者がたどる実際の手順をテストします。<a class="workflow-map-full" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 作成結果または**共有**画面から正確なリンクをコピーします。現在の状態が有効であることを確認してください。無効化されたトークンは再利用できません。
2. プライベートまたはシークレットウィンドウを開き、`/s/<token>`のURL全体を貼り付けます。サインインしないでください。公開共有へのアクセスにdosyaアカウントは不要です。
3. サーバーの順序で認証を完了します。制限付きリンクでは、まず招待されたメールアドレスと6桁のコードが求められます。パスワードで保護されたリンクでは、その後**ロック解除**が表示されます。完全ロックのパスワード認証ではファイルのメタデータは表示されません。
4. アクセス後に上部バーを確認します。ファイル名またはバンドル・フォルダーのタイトル、利用できる場合はサイズ、種類、有効期限の表示、閲覧カウンターが意図した共有と一致している必要があります。
5. 代表的な項目を開き、フォルダーやバンドルのグリッド内を移動します。閲覧のみのリンクには**閲覧のみ**が表示され、ダウンロード操作はありません。ダウンロード可能な項目には**Download · size**または**Download all · size**が表示されます。
6. プライベートウィンドウを閉じ、別の新しいセッションを開いて重要な認証を繰り返します。その後、テストしたのと同じURLを送り、パスワードがある場合は別の手段で伝えてください。

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="プライベートウィンドウでのテスト用に最終リンクをコピーした共有作成の確認画面。" width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>作成後に表示される正確なURLをテストします。重複して新しく作成したリンクには、それぞれ独立した設定と分析情報があります。<a href="/screenshots/share-created-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

最終的なURLそのものが新しいブラウザで動作し、意図した内容だけを表示して、受信者、パスワード、有効期限、ダウンロードの設定が適用されます。

**受信者のアクセス許可とパスワード解除のCookieは30分間有効です。新しいプライベートセッションでは、それらを再利用せずに確認できます。**
**ダウンロードを無効にしても、画面に表示されるものは記録できます。**

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [配信を確認する](/sharing/audit-delivery)
