---
{
  "articleId": "hc-share-deliver-file-bundle",
  "locale": "ja",
  "revision": 1,
  "title": "複数のファイルを1つのリンクで送付する",
  "summary": "同じワークスペースの1〜100件のファイルに対して1つのリンクを作成し、受信者とダウンロードの設定を行ってから、公開バンドル全体を確認して送付します。",
  "category": "sharing",
  "articleSlug": "share-deliver-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：apps/api/src/lib/share/access.ts、apps/web/src/components/share-modal.tsx、apps/api/src/pages/api/files/share-bundle.ts、apps/api/src/lib/share/recipients.ts、apps/api/src/lib/share/downloads.ts、src/components/share/ShareShell.astro。2026-10-23にapps/web/src/components/share-modal.tsx、apps/api/src/pages/api/files/share-bundle.ts、apps/api/src/lib/share/create.ts、apps/api/src/pages/api/share/[token]/download-all.ts、src/components/share/ShareShell.astroを限定的に確認しました。現在のバンドル作成項目とZIPの動作を修正し、無視されるバンドル設定やすべての画像の派生ファイルを保証しないよう、一般的なダウンロードポリシーの手順を限定しました。記事全体の既存のレビュー日と画像の対象範囲は維持しています。本番環境で共有操作は行っていません。",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "ファイルバンドルを共有",
    "共有リンクの送付から終了まで",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e2f01842054776112b86ca0d688d52f1e6e230a1f9812b9760912fe59f63fc"
}
---
バンドルは複数のファイルを1つのURLで共有します。選択するファイルは削除されておらず、表示可能で、許可された範囲内にあり、同じワークスペースに属している必要があります。1つのリンクに含められるファイルは最大100件です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" alt="同じワークスペースのファイルを選び、リンクまたはメールでの送付を選択し、一部の送信結果を確認してBundleの各タイルをテストする4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>確認済みのファイルに対して1つのリンクを作成し、再試行前に送信失敗を確認して、受信者向けのバンドルと利用可能なダウンロード操作を検証してください。<a class="workflow-map-full" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**で、同じワークスペースの削除されていないファイルを1〜100件選択してください。`create_share_links`が必要で、すべての項目が表示可能かつ許可されたフォルダーの範囲内にある必要があります。
2. **共有**を選択し、選択した項目が**・すべてを同じリンクで共有**を使用する旨の表示を確認してください。重複するID、存在しないファイル、別のワークスペースのファイル、非表示の対象は拒否されます。
3. メールで送付するには**メールで共有**、URLを受け取った人が使えるリンクには**リンクで共有**を選択してください。メール共有は重複を除いて最大50件の受信者アドレスに対応します。転送されたURLによるアクセスを許可しない場合は**招待した人のみ開けます**をオンのままにしてください。
4. **有効期限**と、必要なら8文字以上のパスワードを設定してください。現在のバンドル用エンドポイントが保存するのは、有効期限、パスワード、受信者のアクセス、タイトル、メッセージです。Webダイアログの閲覧のみ、メタデータ削除、ダウンロード制限の項目はバンドル作成時には適用されません。
5. バンドルを作成または送信してください。一部のみ成功した場合は送信できなかったアドレスが表示されます。すべてのメールが失敗した場合、リンクが作成された後に**Could not send email**と表示されます。再試行で別の有効なリンクを作らないよう、先に**共有**を確認してください。閲覧のみまたはダウンロード上限は後からモバイルで追加してください。
6. 作成されたURLをプライベートウィンドウで開き、ファイル数と名前を確認してください。複数のファイルが表示される場合、ページには複数のファイルのグリッドが表示されます。各タイルを開いて確認してください。ダウンロードが許可されている場合、**Download all**は表示中のバンドル項目を1つのZIPとして要求します。アーカイブには10,000項目と5 GiBの上限があり、リンクのアクセス制限とダウンロード制限も適用されます。

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="新しく作成されたURLとコピー操作を示す共有作成の確認画面。" width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>バンドルを作成したら、その1つのURLをコピーし、選んだ経路で送付する前に正確なアドレスをテストしてください。<a href="/screenshots/share-created-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

1つの有効な共有URLで確認済みのバンドルが開き、有効期限、パスワード、受信者の制限が適用されます。後からモバイルで編集してもURLは変わりません。

**元のファイルを変更または削除すると、共有で提供できる内容も変わります。バンドルは独立したアーカイブではありません。**
**新しいバンドルを作成しても、同じファイルを含む古いリンクは無効化されません。**

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [送付を監査する](/sharing/audit-delivery)
