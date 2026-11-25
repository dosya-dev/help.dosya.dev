---
{
  "articleId": "hc-audio-troubleshoot-seek-unavailable",
  "locale": "ja",
  "revision": 1,
  "title": "音声をシークできない場合の対処",
  "summary": "波形解析ができない場合に通常のシークスライダーを使い、80 MiBの解析制限と再生時間の要件を確認します。",
  "category": "files",
  "articleSlug": "audio-troubleshoot-seek-unavailable",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/use-peaks.ts、apps/web/src/components/audio/waveform.tsx、apps/web/src/components/audio/audio-player.tsx、packages/audio-player/src/peaks/extract.tsを使ってローカルで検証しました。本番環境のシークは再テストしていません。",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "音声 シークできない トラブル",
    "音声再生のトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "59308074c3c0b3f2feafd45d22b2fbd08952f68b69201eefa05544da99b243c9"
}
---
波形の生成とメディアのシークは別の処理です。ピーク解析ができない場合でも、音声プレーヤーが有効な再生時間を取得できれば、dosyaは通常の**シーク**スライダーを表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" alt="音声のシークを復旧する流れ：波形と通常のSeekスライダーを区別し、再生時間を確認して、小さいファイルをテストし、80 MiBの制限またはデコードの制限を特定します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>音声のシークを復旧する流れ：波形と通常のSeekスライダーを区別し、再生時間を確認して、小さいファイルをテストし、80 MiBの制限またはデコードの制限を特定します。 <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-seek-unavailable-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### 波形が表示されない理由

ブラウザがピーク解析のために元のファイル全体をダウンロードするのは、ファイルのサイズが80 MiB以下の場合だけです。8 kHzでデコードし、結果を900個のピークにまとめ、ファイルIDとバージョンごとにキャッシュします。ファイルが大きすぎる場合や、元データを取得またはデコードできなかった場合は、代わりのスライダーが使われます。

## 手順

1. ファイルを開き、メディアのメタデータを待ってください。キャンバスの波形と**シーク**という通常のスライダーのどちらが表示されるか確認します。
2. 通常のスライダーが表示された場合は、再生時間が表示されてからつまみをドラッグしてください。プレーヤーがキー入力を処理するときは、修飾キーなしの左矢印または右矢印でも再生位置を5秒移動できます。
3. 経過時間が変わることを確認してください。シークはゼロから判明している再生時間までの範囲に制限されるため、再生時間が`0`と報告されるストリームでは後の位置に移動できません。
4. 小さく正常と分かっている音声ファイルで試してください。そこで波形が表示されれば解析は利用でき、元のファイルが80 MiBを超えたか、デコードできなかった可能性があります。
5. プレーヤーに**このブラウザではこの音声形式をデコードできません。ファイルをダウンロードし、別のアプリで再生してください。**が表示される場合は、対応するローカルプレーヤーを使うか、別途変換したテスト用コピーをアップロードしてください。


### 再試行の効果

ピークの抽出はブラウザで行われるため、サーバーの処理キューを待つ必要はありません。同じバージョンを開き直すと一時的な取得失敗から復旧することがあります。取得に成功してキャッシュされたピークは、そのファイルとバージョンで再利用されます。異なるデータをアップロードすると、別の解析対象になります。

波形のピークがなくても代替スライダーは表示されることがあります。ゼロのままの場合は、存在しないバックグラウンド処理を繰り返し待つのではなく、ブラウザの対応状況と元の再生時間を確認してください。再生操作と解析はクラウド上のデータを変更しません。

## 期待される結果

900個のピーク値から描画された波形、または通常の**シーク**操作で、有効な時刻に再生位置を移動できます。表示やシークが引き続きできない場合には、記載された容量またはデコードの制約が原因となることがあります。

## 関連ガイド

- [波形を使って音声をシークする](/files/audio-waveform-seek)
- [音声再生のトラブルシューティング](/files/audio-troubleshoot-no-playback)
