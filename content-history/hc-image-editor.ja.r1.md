---
{
  "articleId": "hc-image-editor",
  "locale": "ja",
  "revision": 1,
  "title": "Webアプリで画像を編集する",
  "summary": "dosyaのプレビューからブラウザの画像エディターを開き、切り抜きや注釈を行って新しいバージョンを保存し、読み込みや保存の失敗に対処します。",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-15にapps/web/src/components/file-viewer.tsx、apps/web/src/lib/helpers.ts、アップロードセッションの手順、src/pages/image-editor.astroの実装を確認しました。本番環境のファイルでエディターは使用していません。",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-preview-image-load-failure",
    "hc-web-command-search"
  ],
  "keywords": [
    "オンライン 画像エディター",
    "クラウドストレージ 画像編集",
    "画像 切り抜き",
    "画像 注釈",
    "画像 バージョン履歴",
    "ブラウザ 写真エディター"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab35c273347481f8556fda491eea5892b60adcd3a112fcfc5f27abdbf9fd87fb"
}
---
dosyaでは対応画像をWebのプレビューからダウンロードと再アップロードをせずに編集できます。エディターには切り抜き、回転、寸法変更、注釈、描画、フィルター、調整、ステッカー、フレームがあります。保存に成功すると結果は**同じファイルの新しいバージョン**としてアップロードされます。

WebプレビューはPNG、JPG/JPEG、GIF、WebP、AVIF、BMP、SVG、ICO、HEIC、HEIFの名前に**編集**を提供します。実際のデコードはブラウザとファイルのバイトデータにも左右されます。TIFFとDNGはこの方法ではエディターで開けません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="ファイルのプレビューを開いてからインスペクターで新しく保存されたバージョンを確認するまでのWeb画像編集の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイル名を確認し、限定的な見た目の変更を行って、共有や以前の版の削除の前に新しいバージョンを確認してください。<a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順：画像を編集して保存する

1. **ファイル**を開き、目的のワークスペースとフォルダーを選んで画像のプレビューを開きます。
2. 上部バーで**編集**を選択する前に、ビューアーで完全なファイル名と現在のバージョンを確認します。
3. エディターのオーバーレイにファイルが読み込まれるまで待ち、切り抜き、回転、注釈、フィルター、調整、ステッカー、フレームの必要な操作を使用します。
4. 適切なズームで画像全体を確認し、処理する前に意図しない変更を元に戻します。
5. エディターの保存または処理操作を1回使用し、**保存済み**と**画像を新しいバージョンとして保存しました。**の通知を待ちます。
6. インスペクターの**バージョン**タブを開き、最新の項目を選んで、編集後のファイルを配布する前に以前のバージョンと比較します。

## 保存と保持

保存時は既存のファイルIDでアップロードセッションを作成し、描画された画像データを別のバージョンとして送信します。ファイル名は同じファイルレコードに紐付いたままです。したがって最新のプレビューは変わりますが、リンクとワークスペース内の場所は引き続きそのファイルを指します。

保存しても以前のデータは直ちに消去されません。**バージョン**で以前の項目を確認または復元できます。保持はアカウントのバージョンポリシーに従います。既定では最新の10バージョンが保持され、Freeでは履歴は7日間、現在の有料プランのポリシーでは期限がありません。新しく描画されたデータにもストレージとアップロードの制限が適用されます。

処理前にXでエディターを閉じると、保存していない編集状態は破棄されます。重要な編集は閉じる前に保存するか、再現できるよう意図した設定を記録してください。

## メッセージへの対処

**エディタを利用できません。 — 画像エディタを利用できません。** ページを1回更新してファイルを開き直してください。詳細に読み込みの失敗やHTTPステータスがある場合はサポートのために保存します。ファイル拡張子が対応一覧にあり、現在のアカウントが元のファイルを読み取れることを確認してください。

**アップロードできませんでした。 — アップロードを開始できませんでした。** 描画された出力の保存は開始されませんでした。再試行する前にアップロード権限、空きストレージ、ワークスペースのポリシー、ファイルのロックを確認してください。

**保存できませんでした。 — 保存できませんでした。** 可能ならエディターを開いたままにし、接続とストレージの余裕を確認してください。新しいバージョンが表示されていないことを確認してから再試行します。完了済みの保存を繰り返すと別のバージョンが作られる場合があります。

**新しいプレビューが変わっていないように見えます。** **バージョン**を開き、バージョン番号を比較してください。新しい項目があるのにキャッシュされた画像が表示される場合はプレビューを更新します。

## 期待される結果

最新のプレビューに編集後の画像が表示され、バージョン一覧に新しい番号の項目が追加されます。以前の画像は保持期間内であれば比較または復元できます。

## よくある質問

### 編集すると別のファイルができますか？

いいえ。処理後の画像は既存ファイルの新しいバージョンになります。独立した名前のファイルが2件必要な場合は、先にコピーしてください。

### 元の画像を復元できますか？

はい。そのバージョンがアカウントの保持ポリシーの範囲内にある間は可能です。復元前にバージョン一覧で該当する版を確認してください。

## 関連ガイド

- [画像・音声・動画プレビューの操作](/files/media-preview-controls)
- [バージョン履歴と以前のバージョンの復元](/files/version-history)
- [画像プレビューが読み込まれない場合](/files/preview-image-load-failure)
- [Command-KまたはCtrl-Kで全体検索を開く](/files/search-with-command-k)

