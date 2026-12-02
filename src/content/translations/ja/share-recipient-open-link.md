---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "ja",
  "revision": 2,
  "title": "dosyaの共有リンクを初めて開く",
  "summary": "dosya.devの共有URLを省略せずに開き、受信者確認やパスワードの入力と利用できないリンクの表示を見分け、内容を確認してから操作する方法を説明します。",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：src/pages/s/[token].astro、src/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/meta.ts。",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "共有 受信者 リンクを開く",
    "共有リンクの受信者アクセス",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "2817ad5e397f637114a492d796b7c2c0f01f47f78272fa46a49bf3da68a1e1e5"
}
---
dosyaの公開共有のURLには`/s/<token>`が含まれ、開くのにアカウントは必要ありません。URL全体は機密情報として扱い、ページに表示される認証の案内や、利用できない旨の表示に従ってください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="完全なdosya共有URLを確認し、メールとパスワードの認証を順に完了して、表示された項目を使用前に確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アカウントなしで対象のURLを開き、表示される認証だけを完了して、プレビューやダウンロードの前に共有内容を確認してください。<a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. アドレスのパスが`dosya.dev/s/`で始まり、末尾の長いトークンまで欠けずに含まれていることを確認してください。メール内でリンクが途中で改行されていると、**Invalid share link**または**Link unavailable**が表示されることがよくあります。
2. 最新のブラウザでURLを開いてください。dosyaアカウントは不要です。このページは、検索エンジンにインデックスされないよう意図的に設定されています。
3. **This file was shared privately**と表示された場合は、招待されたメールアドレスを入力し、コードを確認してください。制限付きでパスワードも設定されたリンクでは、メールアドレスの確認が先に求められます。
4. **パスワード**を求められた場合は、送信者と決めておいた別の連絡手段で受け取り、**ロック解除**を選択してください。完全ロックモードでは、ロックを解除するまでファイル名、容量、件数、送信者が隠されます。
5. **リンクの有効期限切れ**、**共有リンクを無効化しました。**、**ファイルを削除しました**、**Region restricted**のいずれかが表示された場合は、何度も試さずに、表示されたタイトルをそのままオーナーに伝えてください。使える別のリンクやコンテンツを用意できるのはオーナーだけです。
6. アクセス後は、プレビューやダウンロードの前に、上部バーの名前、容量、形式、有効期限、送信者の表示を確認してください。**リンクをコピー**は、送信者が転送を許可している場合にだけ使用してください。

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="保護された共有の詳細が表示される前に、パスワードまたは確認を求める受信者向けページ。" width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>このリンクで表示された認証を行ってください。両方が設定されている場合は、パスワードより先に制限付きアクセスの確認が行われます。<a href="/screenshots/password-recipient-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

ブラウザに目的の共有と現在の設定が表示されます。表示されない場合は、送信者が何を変更すればよいか判断できる、具体的な利用不可の理由が表示されます。

**一般的な**Something went wrong**と**Could not load the shared file.** Try refreshing the page.**が表示される場合は、ネットワークまたはサービスの障害を示しています。**
**公開リンクは、URLを持つ人なら誰でも開けます。**

dosyaアカウントをお持ちの場合は、共有されたファイルの自分用のコピーを保存できます。[共有されたファイルを自分のdosyaに保存する](/sharing/share-recipient-save-to-dosya)を参照してください。

## 関連ガイド

- [利用できないリンクを開く](/sharing/unavailable-link)
- [受信者確認を使用する](/sharing/share-recipient-verification)