---
{
  "articleId": "hc-media-preview",
  "locale": "ja",
  "revision": 1,
  "title": "画像・音声・動画プレビューの操作を使う",
  "summary": "dosyaで画像、音声、動画をプレビューし、形式ごとの実際の操作とブラウザの制限を理解して、元のファイルを変更せずに問題に対処します。",
  "category": "files",
  "articleSlug": "media-preview-controls",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/components/file-viewer.tsx、apps/web/src/components/file-preview-image.tsx、apps/web/src/lib/helpers.ts、apps/mobile/src/viewer/useFilePreview.tsをローカルで確認しました。本番環境のプレビュー配信はテストせず、本番操作も行っていません。2026-10-23にapps/web/src/components/file-viewer.tsx、apps/web/src/components/video/video-player.tsx、packages/video-player/src/controls.ts、packages/video-player/src/player.tsを限定的に確認しました。現在のWeb動画ではブラウザ標準の操作ではなくdosyaの操作、10秒の移動、再生速度、タイムライン上のコメントマーカーを使用します。ビューアーのヘッダーのダウンロードは現在のバージョンを対象とし、過去のバージョンはその行のリンクからダウンロードします。記事全体の元の確認日を維持し、本番環境のメディア操作は行っていません。",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "画像 プレビュー",
    "動画 プレビュー",
    "音声 プレビュー",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5a470505b6a9468ad51ad1e05384eebca51f22220f7d06c064b28e4ec0e6545"
}
---
dosyaは保存されたメディアのバイトデータを置き換えずにプレビューします。プレビューを開く際に元のファイルまたは生成されたサムネイルを読み取ることはありますが、再生、ズーム、シーク、ビューアーのパネル切り替えでは新しいファイルバージョンは作られません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" alt="画像のズーム、ブラウザでの動画再生、音声操作、元ファイルのダウンロードによる対処を示すdosyaメディアビューアーの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のメディア形式に合う操作を選び、ブラウザが保存形式をデコードできない場合はDownloadを使用します。<a class="workflow-map-full" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 始める前に

- メディアを含むワークスペースで**ファイル**を開いてください。フォルダーの範囲、非表示項目のルール、**完全ロック**のパスワード制御はデータを利用できるかどうかに引き続き適用されます。
- ファイル名、拡張子、表示された容量、バージョンを確認してください。ビューアーは**バージョン**から古いバージョンを開けるため、常に最新のデータが表示されているとは限りません。
- ブラウザでの再生はコンテナとコーデックの両方に左右されます。dosyaはPNG、JPEG、GIF、WebP、AVIF、BMP、SVG、ICO、HEIC、HEIFなどの画像を認識します。動画や音声を認識しても、すべてのブラウザでデコードできるとは限りません。

## 手順

1. **ファイル**でメディアファイルを選び、全画面ビューアーを開きます。**前のファイル**と**次のファイル**、または左右の矢印キーで読み込み済みのファイル間を移動します。
2. 画像では**縮小**、**拡大**、**画面に合わせる**を使用します。デスクトップWebのズームは25%から300%まで25ポイント刻みで変わり、**画面に合わせる**で100%に戻ります。これらのヘッダー操作は狭い画面では非表示です。
3. 動画ではdosyaの再生・一時停止、タイムライン、音量、再生速度、全画面の操作を使用します。10秒戻る・進む操作もあります。ブラウザのポリシーが許可すれば自動再生されます。
4. 音声では**再生**または**一時停止**、シーク、15秒戻る・進む操作、音量、再生速度を使用します。80 MiBを超えると波形解析は省略されますが、通常のシークスライダーは使用できます。
5. **詳細**を開いて種類、リージョン、アップロードした人、容量を確認します。現在のバージョンを端末に保存するにはヘッダーの**ダウンロード**を使用します。古いプレビューを選んでもヘッダーのリンクは変わらないため、過去のデータにはファイル詳細パネルのバージョン行のダウンロードアイコンを使ってください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosyaで開いた対応PNG。画像が中央に表示され、横にファイルのDetailsパネルがあります。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像表示では保存されたファイル名とメタデータが表示され、ズームは画面上の描画だけを変更します。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## デコード失敗とプライバシー

動画のデコードに失敗すると**このブラウザではこの動画をデコードできません。ダウンロードし、あらゆる形式をデコードできるVLCなどのプレーヤーで開いてください。**と表示されます。音声では**このブラウザではこの音声形式をデコードできません。ファイルをダウンロードし、別のアプリで再生してください。**と表示されます。HEICのサムネイル生成が失敗した場合は元ファイルを変更せず、ファイルアイコンが代わりに表示されます。

プレビューのリクエストにはサインイン済みセッションを使用します。ダウンロードするとdosyaのストレージ制御外にローカルコピーが作成され、その後クラウドで削除、無効化、置き換えを行っても回収できません。**編集**の選択は別の変更操作であり、新しいバージョンをアップロードできるため、確認だけが目的なら開かないでください。

## 期待される結果

選択したファイルは変わらず、対応ビューアーがズーム、シーク、再生の操作に応答します。デコード非対応の場合は空の画面が続くのではなく、ダウンロードの手段が明示されます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルをダウンロードする](/uploading/download-files)
