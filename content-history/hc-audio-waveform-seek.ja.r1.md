---
{
  "articleId": "hc-audio-waveform-seek",
  "locale": "ja",
  "revision": 1,
  "title": "波形を使って音声をシークする",
  "summary": "ブラウザの波形をクリックまたはドラッグし、5秒単位のキー操作やホバー時の時刻表示を使って正確にシークします。80 MiBの解析制限時の代替表示も説明します。",
  "category": "files",
  "articleSlug": "audio-waveform-seek",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/waveform.tsx、apps/web/src/components/audio/use-peaks.ts、apps/web/src/components/audio/audio-player.tsx、packages/audio-player/src/peaks/extract.tsを使ってローカルで検証しました。本番環境の波形操作は再テストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "音声 波形 シーク",
    "音声再生の高度な操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "27f0079a8e0f2b1e664f6a33411d1d30e1be6276ffa01b4465c71eb8f84e0d6d"
}
---
ウェブの波形では、横方向の位置が現在のトラックの再生時間に対応します。解析で900個のピーク値を生成し、キャンバスが現在の幅に収まるバーの数に合わせて再サンプリングします。時刻付きコメントのボタンはキャンバスの上の別の行にあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" alt="波形を使ったシーク：ポインターを重ねて時刻を確認し、シーク領域をクリックまたはドラッグして、矢印キーでの5秒移動を試し、新しい再生位置の経過時間を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>波形を使ったシーク：ポインターを重ねて時刻を確認し、シーク領域をクリックまたはドラッグして、矢印キーでの5秒移動を試し、新しい再生位置の経過時間を確認します。 <a class="workflow-map-full" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### 始める前に

- ブラウザがメディアの再生時間を取得するまで待ってください。
- 波形解析が元のファイル全体を取得するのは、ファイルのサイズが80 MiB以下の場合だけです。
- 内容の分からない箇所へ移動する前に音量を下げてください。

## 手順

1. 対応する音声ファイルを開き、プレーヤーの情報の下にある波形を探してください。
2. 波形の上でポインターを動かしてください。浮動する時刻ラベルに、その横位置に対応する時刻が表示されます。
3. 狙った位置を1回クリックし、新しい再生位置と経過時間の`mm:ss`の値を比較してください。
4. 波形を押したままドラッグして連続的に位置を調整し、目的の時点で離してください。
5. 波形にフォーカスを移し、左矢印または右矢印キーで移動先を5秒ずつ変更してください。値はゼロからトラックの再生時間までの範囲に制限されます。
6. 波形の上に時刻付きコメントのボタンがある場合は、それを選択すると保存されたミリ秒単位の位置にシークし、コメントが開きます。


### 描画と代替表示

ピークの抽出では8 kHzでデコードし、結果を900個の値にまとめます。描画時には、表示領域に応じたバーの数に合わせて、再サンプリングした各区間の最大値をキャンバスに使用します。取得に成功したデータはファイルIDとバージョンをキーにキャッシュされます。波形は620 msかけて伸びて表示されます。動きを減らす設定ではすぐに表示されます。

80 MiBを超えるファイルや、取得またはデコードできなかったファイルでは、dosyaは通常の**シーク**スライダーを表示します。再生時間が分かれば、この代替スライダーでも再生位置を移動できます。解析はすべてブラウザ内で行われるため、サーバーの波形処理を待っていることを意味するものではありません。

再生位置の変更、コメントの選択、ピークのキャッシュによって新しいバージョンが作成されたり、データが変更されたりすることはありません。後からアップロードしたバージョンには専用のキャッシュキーが割り当てられます。

## 期待される結果

クリック、ドラッグ、キー操作、またはコメントで指定した位置に再生位置が移動し、経過時間も変わります。ピークを利用できない場合は、代替スライダーでシークできます。

## 関連ガイド

- [メディアファイルをプレビューする](/files/media-preview-controls)
- [音声をシークできない場合の対処](/files/audio-troubleshoot-seek-unavailable)
