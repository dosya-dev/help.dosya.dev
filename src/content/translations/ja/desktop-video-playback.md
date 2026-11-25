---
{
  "articleId": "hc-desktop-video-playback",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリで動画を再生する",
  "summary": "デスクトップのビューアーでクラウド上の動画をストリーミングし、標準の再生コントロールを使います。Chromiumが動画や音声のコーデックをデコードできない場合の対処も説明します。",
  "category": "desktop",
  "articleSlug": "desktop-video-playback",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/FileViewer.tsxとapps/desktop/src/renderer/lib/file-type.tsをもとにローカルでソースを確認しました。振り分けられる拡張子、raw URLによるストリーミング、標準コントロール、自動再生の要求、コーデックエラーの表示、ダウンロードによる代替手段を確認しました。動画再生専用のテストは見つからず、本番環境の動作は再テストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "デスクトップ 動画 再生",
    "デスクトップ メディア再生",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "97052c2e92cc57ccbd322b5e50f98c19872296d28c0eff2abd2ecd3722c91b8b"
}
---
デスクトップのビューアーは、選択したクラウド上のファイルをChromium標準の動画プレーヤーにストリーミングします。動画を開く操作や再生位置の移動は読み取り専用で、新しいバージョンは作成されません。ダウンロードすると別のローカルコピーが保存されます。

<figure class="help-screenshot"><a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp" alt="標準の動画再生、タイムライン、音量、全画面、ダウンロードによる対処を備えたデスクトップのファイルビューアー。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>対応するコンテナーはChromiumのコントロールでストリーミング再生されます。対応していないコーデックの場合はダウンロードを選べます。<a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

dosyaはMP4、MOV、AVI、MKV、WebM、WMV、FLVのファイルを動画画面に振り分けます。拡張子によってビューアーが決まりますが、再生できるかどうかはインストールされたデスクトップのランタイムで利用可能なコーデックにも依存します。使用中のワークスペースでファイルを閲覧する権限が必要です。

## 手順

1. **ファイル**から動画を開いてください。ビューアーは自動再生を要求しますが、OSやランタイムの方針によっては**再生**を押す必要があります。
2. 標準のタイムラインで再生位置を移動し、スピーカーのコントロールで音量を変更してください。
3. 標準の全画面コントロールを選択し、終了するときは同じコントロールまたは**Esc**を使用してください。
4. 再生位置を移動して一時停止した後、現在の位置が正しいことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="再生する動画を選択し、再生後に戻るためのdosyaデスクトップのファイル画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>視聴後にファイル画面に戻り、再生操作によって保存済みの動画が置き換えられたり変更されたりしていないことを確認します。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

再生にはアクセス権のあるファイルのraw URLが使われます。dosyaが動画全体をユーザーに見えるローカルファイルとして先に保存することはありません。再生位置、音量、全画面表示は一時的なビューアーの状態です。

## 操作後の状態

対応するストリームはChromiumの再生、一時停止、タイムライン、音量、全画面のコントロールに応答します。ビューアーを閉じても、クラウドに保存されたオブジェクトは変更されません。

## トラブルシューティング

**このアプリではこの動画をデコードできません。ダウンロードして、すべてをデコードできるVLCなどのプレーヤーで開いてください。**と表示された場合は、**ダウンロード**を選択して保存したコピーを適切なプレーヤーで開いてください。AVIやWMVのコンテンツ、DTS音声や10ビット動画を含むMKVファイルは、正しい画面に振り分けられてもコーデックに対応できない場合があります。

デコードに関するメッセージが表示されずに再生が止まる場合は、ネットワークへの接続を確認してファイルを開き直してください。拡張子だけでは、含まれるすべてのストリームへの対応は保証されません。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [音声のキューを管理する](/files/audio-queue)
