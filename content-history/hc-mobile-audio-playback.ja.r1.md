---
{
  "articleId": "hc-mobile-audio-playback",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルビューアーで音声を再生",
  "summary": "dosyaモバイルでロックされていない音声を再生し、最大500トラックの再生キュー、前後のトラックへの移動、バックグラウンド操作、署名付きリンクの再試行とスキップを確認します。",
  "category": "files",
  "articleSlug": "mobile-audio-playback",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/player.tsx、apps/mobile/src/player/controller.ts、apps/mobile/src/player/queue.ts、apps/mobile/src/player/service.tsをもとにローカルで実装を確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。2026-10-23の操作ラベルの限定確認：apps/mobile/app/player.tsx:144,156ではaudio.action.previousNextTrackとaudio.action.nextTrack（Previous track / Next track）を使用しています。動作に関する記述は変更していません。",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル音声再生",
    "モバイルメディア表示",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "b7539377f9a89f9d45f16e7a7481d8844fcae79a53907081e668925748fb6216"
}
---
dosyaモバイルは現在のフォルダー、フィルター、並べ替え順から音声の再生キューを作成します。解決されたURLを使って現在のトラックをストリーミングし、次のトラックを必要になる直前に準備します。

<figure class="help-screenshot"><a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp" alt="モバイルの音声ファイル、再生操作、進捗確認、更新を示す暗色の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この手順では、モバイルビューアーでメディアファイルを開き、再生、シークと一時停止を試し、進捗を確認して画面を開き直します。<a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**再生キューのルール**

メンバーにはファイルへのアクセス権が必要です。ロックモードが**なし**の音声行だけが再生キューに入り、閲覧のみのトラックとパスワードでロックされたトラックは除外されます。dosyaは再生可能なトラックが最大500トラックになるまで一覧の次のページを取得します。さらにトラックがある場合は**Queue capped at 500 tracks.**と表示されます。対象が空の場合は**ここには音声ファイルがありません。**と表示されます。

## 手順

1. モバイルの**ファイル**画面で目的のフォルダーを開き、必要なフィルターや並べ替え順を適用して、ロックされていない音声ファイルを開きます。
2. **再生**、**一時停止**、**前のトラック**、**次のトラック**、**シャッフル**、**リピート**の操作を使います。プレーヤー画面が表示されている間、シーク位置は更新されます。
3. 3秒を超えてから**前のトラック**を押すと、現在のトラックを最初から再生します。3秒以内に押すと前のトラックを開き、最初のトラックでは先頭に移動します。
4. **次のトラック**を手動で押すと、最後のトラックから最初のトラックに戻ります。リピートがオフの自動再生は最後で停止します。リピートはオフ、再生キュー、トラックの順に切り替わります。
5. スマートフォンをロックするかアプリをバックグラウンドに移し、システムの再生、一時停止、前へ、次へ、シークの操作を試します。Androidではアプリが強制終了されると再生通知が消えます。


**再生の復旧**

再生エラーが起きると、dosyaはそのトラックの署名付きURLを1回再解決し、読み込み直して保存された位置に戻し、再生を再開します。再試行に失敗すると、**Couldn't play "_title_" - skipping.**という通知が表示されます。エラー時は末尾から先頭に戻らず次に進むため、再生できない最後のトラックが無限に繰り返されることはありません。

ロックされたファイルや音声以外のファイルを単独の再生リクエストとして開くと、**このファイルは再生できません。**が返されます。再生とローカルのメタデータキャッシュによってクラウドコピーや新しいファイルバージョンが作成されることはありません。

## 期待される結果

ロックされていないトラックがフォルダーから作成された再生キューで再生され、再生操作は上記の動作に従います。URLの再取得を1回試み、再生位置を復旧するか安全にスキップします。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [モバイルでダウンロードする](/files/mobile-download-file)
