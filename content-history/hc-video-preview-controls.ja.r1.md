---
{
  "articleId": "hc-video-preview-controls",
  "locale": "ja",
  "revision": 1,
  "title": "動画プレビューの操作を使う",
  "summary": "dosyaで動画プレビューを再生・シークし、ブラウザとモバイルのデコーダーの違いを理解して、停止や未対応形式に安全に対処します。",
  "category": "files",
  "articleSlug": "video-preview-controls",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/components/file-viewer.tsx、apps/web/src/lib/helpers.ts、apps/mobile/src/viewer/stages/VideoStage.tsx、apps/mobile/src/viewer/videoSupport.tsをローカルで確認しました。本番環境のストリーミングはテストせず、本番操作も行っていません。2026-10-23にapps/web/src/components/file-viewer.tsx、apps/web/src/components/video/video-player.tsx、packages/video-player/src/controls.ts、packages/video-player/src/player.tsを限定的に確認しました。現在のWeb動画ではブラウザ標準の操作ではなくdosyaの操作、10秒の移動、再生速度、タイムライン上のコメントマーカーを使用します。ビューアーのヘッダーのダウンロードは現在のバージョンを対象とし、過去のバージョンはその行のリンクからダウンロードします。記事全体の元の確認日を維持し、本番環境のメディア操作は行っていません。",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "動画 プレビュー 操作",
    "メディアとドキュメントのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 7,
  "sourceHash": "4c38cde2d79244f780b07506b654d5e832a10711ab7f1def0b873b485033fc71"
}
---
Webビューアーはブラウザのメディアデコード機能を使い、dosya独自の再生操作で保存された動画を再生します。dosyaはMP4、MOV、AVI、MKV、WebM、WMV、FLVを拡張子で認識しますが、実際の再生はブラウザ、OS、コンテナ内のコーデックにも左右されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" alt="名前を確認したファイルを開き、シークと再生時間を確認し、デコード失敗時にダウンロードする動画プレビューの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>タイムラインや時刻付きコメントを使用する前に、実際のフレームと再生時間が読み込まれることを確認してください。<a class="workflow-map-full" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 始める前に

- ビューアーのヘッダーで選択されたファイル名とバージョンを確認してください。古いバージョンのプレビューでは現在のバージョンに戻らず、そのバージョンをストリーミングします。
- 範囲リクエストに十分な帯域を確保してください。モバイルは3,600秒間有効なストリーミングURLを要求するため、大きなファイルでも通常の5分間の期限後に認可が失われません。
- 完全ロックされたファイルは先に解除する必要があります。閲覧のみのファイルは認証済みのrawルートでプレビューできますが、ロックのポリシーがダウンロードを禁止している場合は保存できません。

## 手順

1. **ファイル**から動画を開いてください。Webではdosyaのプレーヤーが自動再生を試み、再生・一時停止、シークタイムライン、音量、再生速度、全画面の操作を提供します。10秒戻る・進むボタンで短い箇所を確認できます。
2. 再生または一時停止を選び、タイムラインを既知の場面までドラッグし、音量や全画面モードを調整します。タイムラインが使えると判断する前に再生時間のメタデータを待ってください。
3. Webプレーヤーのタイムラインにコメントマーカーがある場合は選択すると、その時刻に移動して一時停止し、対応するコメントを開きます。
4. モバイルでは最初のフレームを待ちます。ネイティブ再生では15秒間フレームがないと**読み込み中**が表示され、再試行や保存の操作が提供されます。
5. 再生できない場合はWebの**ダウンロード**またはモバイルの**スマートフォンに保存**を使い、許可されたローカルコピーを対応プレーヤーで開きます。Webビューアーのヘッダーのダウンロードは古いバージョンのプレビュー中でも現在のバージョンを対象とします。過去のデータにはファイル詳細パネルのバージョン行のダウンロードアイコンを使用してください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="メディアプレビューの周囲にヘッダーとインスペクターが表示されるdosyaのファイルビューアー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>埋め込み動画のデコーダーが内容を拒否した場合も、共通ビューアーのヘッダーでファイルを確認してダウンロードできます。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## プラットフォームごとの動作とエラー

Webには**このブラウザではこの動画をデコードできません。ダウンロードし、あらゆる形式をデコードできるVLCなどのプレーヤーで開いてください。**と表示されます。これはブラウザがコンテナまたはコーデックを拒否したことを意味し、保存されたデータの破損を証明するものではありません。

iOSではネイティブの再生経路がMKV、WebM、AVI、WMV、FLV、OGV、MPG、MPEG、RMVB、TSをAVPlayer非対応と扱います。dosyaのVLCモジュールを含むビルドでは、条件を満たす署名付きファイルをVLCに渡せます。閲覧のみのrawストリームでは、VLCが必要な認可ヘッダーを付けられないため、この代替手段を使用できません。Androidはまずネイティブプレーヤーを試します。

再生とシークはストレージを変更せず、バージョンもアップロードしません。ファイルを保存すると端末にコピーが作られ、dosyaは後から削除できません。

## 期待される結果

対応ファイルではフレームが表示され、有限の再生時間、反応するタイムライン、動作する音声操作を確認できます。デコードまたは最初のフレームの失敗時には明示された対処方法が表示され、クラウドのオブジェクトは変わりません。

## 関連ガイド

- [メディアプレビューの操作](/files/media-preview-controls)
- [ファイルをプレビューする](/files/preview-files)
