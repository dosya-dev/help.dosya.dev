---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaの共有リンクを初めて開く",
  "summary": "完全なdosya.devの共有URLを開き、受信者・パスワードの認証と利用できないリンクの状態を区別し、表示された項目を確認してから操作します。",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-09",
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
  "sourceRevision": 5,
  "sourceHash": "e4f656d098689b905f091ac8259ca4e3074f50aab24d89d2de51ad494af85dcf"
}
---
dosyaの公開共有は`/s/<token>`を使用し、アカウントは不要です。完全なURLは機密情報として扱い、ページに表示される認証または利用できない状態に従ってください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="完全なdosya共有URLを確認し、メールとパスワードの認証を順に完了して、表示された項目を使用前に確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アカウントなしで対象のURLを開き、表示される認証だけを完了して、プレビューやダウンロードの前に共有内容を確認してください。<a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. アドレスが想定する`dosya.dev/s/`のパスを使用し、長いトークン全体が含まれていることを確認してください。メール内でリンクが複数行に分かれていると**Invalid share link**または**Link unavailable**が表示される場合があります。
2. 現在のブラウザでURLを開いてください。dosyaアカウントは不要です。このページは検索エンジンによるインデックス登録の対象外です。
3. **This file was shared privately**と表示された場合は招待先メールアドレスを入力し、コードを確認してください。制限付きかつパスワード保護されたリンクではメール確認が先に表示されます。
4. **Password**を求められた場合は、合意した別の経路で送信者から受け取り、**Unlock**を選択してください。完全ロックモードでは成功するまでファイル名、容量、件数、送信者が隠されます。
5. **Link expired**、**Link turned off**、**No longer available**、**Not available in your region**が表示された場合は再試行を止め、その正確なタイトルをオーナーに伝えてください。別の利用可能なリンクやコンテンツを提供できるのはオーナーだけです。
6. アクセス後はプレビューやダウンロードの前に上部バーの名前、容量、形式、有効期限、送信者の表示を確認してください。**Copy link**は送信者が転送を許可している場合だけ使用してください。

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="保護された共有の詳細が表示される前に、パスワードまたは確認を求める受信者向けページ。" width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>現在のリンクに表示された認証を使用してください。両方が有効な場合はパスワードより先に制限付きアクセスの確認が行われます。<a href="/screenshots/password-recipient-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

ブラウザには目的の共有と現在の設定が表示されるか、送信者が変更すべきことを判断できる具体的な利用不可の状態が表示されます。

**ネットワークまたはサービスの障害では、**Could not load this link**と接続が切れた旨の説明が表示されます。ページを更新してみてください。
**公開リンクはURLを持つ人なら誰でも開けます。**

## 関連ガイド

- [利用できないリンクを開く](/sharing/unavailable-link)
- [受信者確認を使用する](/sharing/share-recipient-verification)
