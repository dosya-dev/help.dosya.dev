---
{
  "articleId": "hc-share-recipient-download-file",
  "locale": "ja",
  "revision": 1,
  "title": "共有からダウンロード可能なファイルを保存する",
  "summary": "必要な認証を完了し、表示されるDownload操作を使用します。閲覧のみ、ダウンロード上限、アーカイブ容量、中断した転送への対応も確認します。",
  "category": "sharing",
  "articleSlug": "share-recipient-download-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：apps/api/src/lib/share/access.ts、src/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token]/download.ts、apps/api/src/pages/api/share/[token]/download-all.ts、apps/api/src/lib/share/downloads.ts。2026-10-23にsrc/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token]/download-all.ts、apps/api/src/pages/api/share/[token]/unlock.ts、apps/api/src/lib/share/apply-update.tsを限定的に確認しました。現在のバンドルZIPの提供とネットワークエラーからの復旧に合わせて修正しました。レスポンスがないことはリクエストが処理されなかった証拠にはならず、パスワード変更は独立したトークン・IP単位の制限をリセットしません。記事全体の既存のレビュー日と画像の対象範囲は維持しています。本番環境で受信者側の操作は行っていません。",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "共有 受信者 ファイル ダウンロード",
    "共有リンクの受信者アクセス",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d1bcb396bb183aaa934d54842b8c4e7589d45fd6e677e6510429ab6d5e2b7e7"
}
---
アクセスが許可されると、ダウンロード可能な項目には**Download · size**が表示されます。フォルダーと複数ファイルのバンドルでは、アクセスとダウンロードのポリシーが許す場合、**Download all · size**からZIPを取得できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" alt="共有の認証を完了し、利用可能なファイルまたはフォルダーのダウンロード操作を使用し、閲覧のみの状態に対処して、保存したファイル名とバイトデータを確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosyaが受信者に表示する操作を使用し、アーカイブとポリシーの制限を守って、ダウンロードが完了したローカルファイルを表示された項目と比較してください。<a class="workflow-map-full" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 共有URL全体を開いてください。制限付きの場合は招待先メールのコードを確認し、パスワードで保護されている場合は送信者から受け取ったパスワードを入力してください。dosyaアカウントは不要です。
2. 上部バーの名前、容量、ファイル形式を確認してください。フォルダーまたはバンドル全体ではなく1件だけが必要な場合は、先に対象のタイルを開いてください。
3. 1件の項目には**Download · size**を選択してください。フォルダーや複数ファイルのバンドルでは、**Download all · size**で表示される共有ファイルのZIPを1つ作成します。上限は10,000項目と5 GiBです。1件だけが必要な場合は先にそのタイルを開いてください。
4. 画面の操作欄に**View only**と表示された場合、ダウンロード操作はなく、受信者が制限を解除する方法もありません。送信者にダウンロード可能な新しいリンクを依頼してください。画面をキャプチャすることはできますが、元のファイルではありません。
5. **Download limit reached**と表示された場合は繰り返し再試行しないでください。送信者がモバイルで上限を引き上げるか解除するか、別のリンクを発行する必要があります。
6. ブラウザのダウンロードが完了するまで待ち、ローカルのファイル名とバイト容量をページの表示と比較してください。ネットワークが中断した場合は、リンクが有効な間に同じリンクから再試行してください。

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="保護または制限された共有でダウンロード操作が表示される前の受信者向け認証画面。" width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>まず表示された認証を完了してください。その後、受信者向けの操作欄にダウンロード操作または閲覧のみの案内が表示されます。<a href="/screenshots/password-recipient-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

許可されたファイルまたはフォルダー・バンドルのアーカイブが選択したダウンロード操作で届きます。保存されたファイルを確認してください。表示される元ファイルの合計容量は圧縮後のZIP容量ではなく、ポリシーによる拒否は明示されます。

アーカイブが拒否される場合は**Too many files to archive at once (max 10000)**または**Archive too large (max 5 GiB)**と表示されます。
**元の対象の削除、無効化、期限切れ、リージョン制限により、以前は有効だったURLが利用できなくなる場合があります。**

## 関連ガイド

- [利用できないリンクを開く](/sharing/unavailable-link)
- [受信者確認を使用する](/sharing/share-recipient-verification)
