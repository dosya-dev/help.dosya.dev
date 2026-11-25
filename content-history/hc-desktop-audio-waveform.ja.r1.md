---
{
  "articleId": "hc-desktop-audio-waveform",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップの音声波形で再生位置を移動する",
  "summary": "デスクトップの音声プレビューで正確に再生位置を移動し、キーボードでジャンプします。大きなトラックや非対応のトラックで通常の再生位置コントロールに切り替わる条件も説明します。",
  "category": "desktop",
  "articleSlug": "desktop-audio-waveform",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx、apps/desktop/src/renderer/components/files/audio/Waveform.tsx、apps/desktop/src/renderer/components/files/audio/usePeaks.ts、apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts、packages/audio-player/src/peaks/extract.ts、apps/desktop/tests/e2e/audio-viewer.spec.tsのコードをローカルで確認しました。分析上限80 MiB、キーボードによる5秒と十五秒のジャンプ、キャッシュされたピーク、代替の再生位置コントロール、デコードエラーを確認しました。本番環境での動作は再テストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "デスクトップ 音声 波形",
    "デスクトップ メディア再生",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "1206ac3e97dcc1062c6026f8a1f99c3739998b1ad3013b84c6d2c4f668c45a4b"
}
---
デスクトップの音声プレビューでは、分析可能なトラックに再生位置を移動できる波形が表示されます。これは再生を補助する機能です。再生位置の移動はプレーヤーの現在位置のみを変え、音声ファイルやそのクラウドメタデータを編集しません。

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp" alt="再生位置を移動できる波形、経過時間、代替のSeekスライダーの条件を示す音声プレビュー。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>表示されたバーで正確に再生位置を移動できます。80 MiBを超えるファイルや分析できなかった場合は、アクセシブルなSeekスライダーが代わりに表示されます。<a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 始める前に

現在のワークスペースで閲覧できる音声ファイルを開いてください。dosyaではMP3、WAV、OGG/OGA、Opus、FLAC、AAC、M4A、MKA、WMAの拡張子をこのプレーヤーで開きます。ただし再生にはChromiumに必要なコーデックがあることが条件です。波形の分析上限は**80 MiB**です。

## 手順

1. **ファイル**で音声ファイルを開き、再生時間が表示されるまで待ってください。
2. 波形上でポインターを動かして位置の時刻を確認し、目的の位置をクリックまたはドラッグしてください。塗りつぶされた部分は再生済みの音声、縦の再生ヘッドは現在位置を示します。
3. 波形にフォーカスを置き、**Left Arrow**または**Right Arrow**を押すと5秒移動します。通常再生中は**J**と**L**で15秒ジャンプし、**スペース**または**K**で再生と一時停止を切り替えます。フォーム欄にフォーカスがある間はショートカットは無視されます。
4. 波形の左にある経過時間と右にある合計時間を比較してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="再生位置の移動を試す前に対象の音声ファイルを開くdosyaデスクトップのファイル画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>このデスクトップのファイル画面から対象のクラウドトラックを開いてから、再生ヘッドと時間表示を比較してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">画像を原寸大で開く</a>。</figcaption></figure>

プレーヤーは計算したピークをファイルIDとバージョンごとにキャッシュします。トラックが80 MiBを超える場合、分析用のダウンロードに失敗した場合、または分析ストリームをデコードできない場合は、**シーク**という標準の範囲コントロールに切り替わります。この切り替え自体で音声再生が止まることはありません。

## 結果

再生ヘッドが選択した時刻に移動し、そこから再生が再開します。再生位置はローカルのプレーヤーの状態なので、新しいファイル、バージョン、アクティビティイベントは作成されません。

## トラブルシューティング

プレーヤーに**「このアプリではこの音声形式をデコードできません。ファイルをダウンロードして別のアプリで再生してください。」**と表示された場合は、ファイルをダウンロードして対応するプレーヤーで開いてください。WMAファイルや、拡張子から非対応のコーデックを判別できないファイルが代表例です。

平らな再生位置スライダーのままの場合は、ファイルが80 MiB以下であることを確認し、安定した接続でもう一度お試しください。ピークを生成できない場合も、スライダーで再生位置を移動できます。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [再生キューを管理する](/files/audio-queue)
