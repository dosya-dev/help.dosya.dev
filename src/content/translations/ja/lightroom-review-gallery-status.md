---
{
  "articleId": "hc-lightroom-review-gallery-status",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaでLightroomギャラリーの状態を確認する",
  "summary": "現在のワークスペースのギャラリー行で写真、クライアント、選択、リンクの状態を確認し、リンクを開いて公開コレクションを検証します。",
  "category": "integrations",
  "articleSlug": "lightroom-review-gallery-status",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/lightroom.tsx、apps/api/src/pages/api/galleries/index.ts、apps/api/src/lib/galleries/store.ts、apps/api/src/lib/galleries/limits.ts、apps/api/src/lib/galleries/access.tsに照らしてローカルでコードを確認しました。本番ギャラリーのデータは取得していません。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom ギャラリーの状態を確認",
    "Lightroomギャラリーのライフサイクル",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "d16d27b08133cfb73b042ff76a4ddfd7e54b3e5f84d039436064527cb9669ddd"
}
---
**連携 → Lightroom Classic**の**ギャラリー**テーブルには、現在のdosyaワークスペースの情報が表示されます。状態の表示専用であり、公開とギャラリーの編集は引き続きLightroom Classicで行います。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" alt="現在のワークスペースを選び、ギャラリーの写真数とリンク状態を確認し、サインアウトした状態でギャラリーを試す4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のワークスペースを選び、ギャラリーの写真数とリンク状態を確認し、サインアウトした状態でギャラリーを試す4段階の手順です。<a class="workflow-map-full" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp">画像を原寸で開く</a>。</figcaption></figure>

## 手順

1. dosyaで公開コレクションを受け取ったワークスペースに切り替え、**連携 → Lightroom Classic**を開いてください。
2. ギャラリーのタイトルを探し、その下の写真数を確認してください。サーバーには最大10,000件のギャラリー項目を登録できます。
3. **クライアント**列を確認してください。お気に入りが有効な場合は名前付きクライアントと選択の合計が表示され、それ以外は**選択を無効化**と表示されます。
4. **共有リンク**を正確に確認してください。状態は**有効**、**パスワードで保護**、**リンクの有効期限切れ**、**リンクを無効化しました**、**リンクを削除済み**のいずれかです。取り消し済みや期限切れのリンクはURLが保存されていても使えません。
5. リンクが存在する場合は**コピー**を使用するか、開くアイコンを選択してください。クリップボードにアクセスできない場合、dosyaは**リンクをコピーできませんでした。**と表示し、アドレスバーからコピーするよう案内します。
6. クライアントに送る前にサインアウトしたブラウザでリンクを開き、タイトルと表示された写真を目的のLightroomコレクションと照合してください。

画面はギャラリーAPIのページを新しい順に読み込みます。現在のUIでは最大20ページです。サーバーの各ページは既定で50行、上限は100行です。別のメンバーが作成したギャラリーは、すべての共有を閲覧できるロールを持ち、そのギャラリーフォルダーが許可されたアクセス範囲内にある場合にのみ表示されます。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「dosyaでLightroomギャラリーの状態を確認する」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「dosyaでLightroomギャラリーの状態を確認する」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカードです。<a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">画像を原寸で開く</a>。</figcaption></figure>

## 結果の確認

現在のワークスペースの行に、目的のタイトル、登録済み写真数、クライアントと選択の状態、現在のリンク状態が表示されます。開いた公開ギャラリーは、別の場所にある似た名前の行ではなく、公開コレクションと一致します。

カードに**ギャラリーはまだありません。Lightroom Classicからコレクションを公開すると、ここに表示されます。**と表示された場合は、ワークスペースとアカウントの両方を確認してください。**ギャラリーを読み込めませんでした。もう一度お試しください。**は取得時の問題を示し、ギャラリーが空であることを意味しません。

## 関連ガイド

- [ギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [ギャラリーのオプションを編集する](/integrations/lightroom-edit-gallery-options)
