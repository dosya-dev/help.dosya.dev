---
{
  "articleId": "hc-audio-repeat-shuffle",
  "locale": "ja",
  "revision": 1,
  "title": "リピートとシャッフルのモードを選ぶ",
  "summary": "Web版では再生キューのシャッフルとリピートが現在動作しないことを確認し、順番どおりの再生とA-Bリピートを使います。",
  "category": "files",
  "articleSlug": "audio-repeat-shuffle",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/audio-player.tsx、apps/web/src/components/audio/audio-modes.ts、apps/web/src/components/audio/queue-panel.tsxと対応する単体テストをローカルで確認しました。本番環境の再生操作は再テストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "音声 リピート シャッフル",
    "高度な音声再生",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "10b3d621e45010ddb0c7450d3916ae526374440a5161e73ada5755a8a16e1394"
}
---
ブラウザのプレーヤーには**再生キューをシャッフル**と**再生キューをリピート**が表示されますが、現在これらの操作にクリック処理はなく、再生は変わりません。Web版の再生キューは表示順のままです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" alt="Web版のシャッフルと再生キューのリピートが動作しないことを確認し、順番どおりの選択またはA-Bリピートを使い、行の順序が変わらないことを確かめる流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Web版のシャッフルと再生キューのリピートが動作しないことを確認し、順番どおりの選択またはA-Bリピートを使い、行の順序が変わらないことを確かめます。<a class="workflow-map-full" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### 現在使える操作

件数が表示される**次の再生**で始まる欄では行を直接選択でき、**前のトラック**と**次のトラック**で一覧内を移動できます。トラックが最後まで再生されると、同じ階層の次のトラックに進みます。最後のトラックから最初には戻りません。1件のファイル内でのA-Bリピートは、再生キューのリピートとは別に実装されています。

## 手順

1. 同じ階層に読み込み済みの音声ファイルが2件以上ある状態で音声ファイルを開き、**次の再生**で始まる欄を展開してください。
2. 行の順序を控えてください。中ほどの行を選択し、選択中を示す3本のバーを確認してください。
3. **再生キューをシャッフル**を押してください。行の順序、選択中の状態、モードの表示が変わらないことを確認してください。このアイコンをランダム再生の確認表示と考えないでください。
4. **再生キューをリピート**を押してください。これもWeb版プレーヤーではトラックや再生キューのリピートを有効にしません。
5. 区間を繰り返すには**A-B**を使います。開始位置で1回、終了位置でもう1回押し、3回目で解除します。dosyaでは区間の最小長は2秒で、必要な場合は終了位置をAから少なくとも2秒後に移動します。
6. 通常の再生では、行を直接選択するかスキップ操作を使い、表示順に進むことを確認してください。


### モードの詳細

別のファイルに位置を安全に引き継げないため、別のトラックを開くとそれまでのA-B区間は解除されます。設定したスリープタイマーは別の機能で、トラックを変えても残る場合があります。再生速度は0.5×、0.75×、1×、1.25×、1.5×、1.75×、2×の順に切り替わりますが、再生キューの順序は変わりません。

再生キューの操作ではアップロード済みのデータは変更されません。そのため、操作を試した後にクラウドのデータを復元する必要はありません。ブラウザでシャッフルやリピートが動作しているように見える場合は、報告する前に選択中の行と一覧の順序を比べて再読み込みしてください。現在のWeb版のコードには、これらのアイコンによる状態変更がありません。

## 操作後の状態

Web版では同じ階層のトラックが一覧順に再生され、動作しないシャッフルとリピートのアイコンでは順序は変わりません。A-Bリピートは現在のトラックの選択した区間だけを繰り返します。

## 関連ガイド

- [音声の再生キューを管理する](/files/audio-queue)
- [再生キューで違うトラックが再生される場合](/files/audio-queue-wrong-track)
