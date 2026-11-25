---
{
  "articleId": "hc-audio-queue-wrong-track",
  "locale": "ja",
  "revision": 1,
  "title": "再生キューで意図しないトラックが再生される場合",
  "summary": "同じ一覧に読み込み済みの音声、現在の行のバー、直接選択、前へボタンとショートカットの異なる動作を確認し、Webの再生キューを修正します。",
  "category": "files",
  "articleSlug": "audio-queue-wrong-track",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/audio-player.tsx、apps/web/src/components/audio/queue-panel.tsx、apps/web/src/components/audio/use-audio-keys.tsとそれらに対応するテストをもとにローカルで確認しました。本番環境での再生キューの再生は再テストしていません。",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "再生キューのトラックが違う",
    "音声再生のトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "193b4c3656751a5e21c7e03a48ab0d2333878f05c5b35e5cd79ac49f49421181"
}
---
Webビューアーはファイルビューアーの一覧に読み込まれた、同じ場所の音声から**次の再生**で始まる見出しの下の再生キューを作成します。再生キューを補うために未表示のページを取得したり、別のフォルダーを検索したりすることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" alt="再生キューの修復手順：3本のバーがある現在の行を調べ、読み込み済みの目的の音声を選択し、順送りを試してプレーヤーの表示が一致することを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>3本のバーがある現在の行を調べ、読み込み済みの目的の音声を選択し、順送りを試してプレーヤーの表示が一致することを確認します。<a class="workflow-map-full" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- フォルダーに戻って現在の一覧を確認し、目的のファイルを開き直してください。
- Webの再生キューにはビューアーに渡された音声項目だけが含まれます。ワークスペースの別の場所にあるファイルは自動追加されません。
- 再生キューの操作は再生を制御するだけで、クラウドのファイルを移動または複製しません。

## 手順

1. **次の再生**で始まる見出しを開きます。現在の行では番号の代わりに3本のバーが表示されます。再生中は動き、一時停止中は静止します。
2. その行の拡張子を除いたファイル名と容量を大きなタイトルと比較します。埋め込みタグにより、表示されるトラック名がクラウドのファイル名と異なる場合があります。
3. 目的の行を選択します。行を直接選ぶとビューアーはそのファイルに移動し、前のトラックのA-Bリピートはリセットされます。
4. **次のトラック**を試します。再生が自然に終了した場合も順に次へ進み、最後の行には次の移動先がありません。
5. 画面上の**前のトラック**ボタンを試します。3秒を超えている場合は現在のトラックを0から再生し直し、3秒以下の場合は前の行に移動します。
6. 代わりにShift+左矢印を使う場合、ショートカットは常に前の行への移動を指示し、ボタンの3秒の再開ルールは適用されません。


### 目的の行がない場合

ビューアーを閉じ、正しいフォルダーや一覧ページを読み込んでからトラックを開き直し、目的の音声がビューアーに渡されるようにしてください。ブラウザの再生キューでは行の個別追加や削除、ドラッグによる並べ替えはできません。表示されている**再生キューをシャッフル**と**再生キューをリピート**ボタンには現在クリック時の処理がないため、順序を修正できません。

デコードできない場合、dosyaには**このブラウザではこの音声形式をデコードできません。ファイルをダウンロードし、別のアプリで再生してください。**と表示されます。そのトラックは選択されたままブラウザで音が出ない場合があります。音だけで判断せず、ファイル名とエラー状態で特定してください。

## 期待される結果

バーが表示された行、メインプレーヤーの表示、聞こえる音声が同じファイルを指します。その後のスキップは表示された順序に従い、クラウドオブジェクトは編集されません。

## 関連ガイド

- [音声の再生キューを管理する](/files/audio-queue)
- [音声のキーボード操作を使う](/files/audio-keyboard-controls)
