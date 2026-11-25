---
{
  "articleId": "hc-audio-keyboard-controls",
  "locale": "ja",
  "revision": 1,
  "title": "キーボードで音声再生を操作する",
  "summary": "Space、K、J、L、M、矢印キーでブラウザの音声を操作します。シーク時間、再生キューの移動、入力欄にフォーカスがある場合の例外を説明します。",
  "category": "files",
  "articleSlug": "audio-keyboard-controls",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/use-audio-keys.ts、apps/web/src/components/audio/audio-player.tsx、apps/web/src/components/audio/audio-player.test.tsxをもとにローカルで確認しました。本番環境でのキーボード操作は再テストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "音声のキーボード操作",
    "高度な音声再生",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "196dd68c30b2038e337251464d09381ebec05d69407811513e59fdcaa5e3a5c6"
}
---
dosyaのブラウザ音声ビューアーは、プレーヤーを開いている間、ショートカットを有効にします。入力によって再生が変わらないよう、テキスト欄、選択欄、編集可能なコントロールでのキー入力は無視します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" alt="音声のキーボード操作手順：再生を許可し、編集可能なコントロールからフォーカスを外して、対応するシークとミュートのキーを試し、各キーで1回だけ反応することを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>再生を許可し、編集可能なコントロールからフォーカスを外して、対応するシークとミュートのキーを試し、各キーで1回だけ反応することを確認します。<a class="workflow-map-full" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### ショートカット一覧

- SpaceまたはKで再生と一時停止を切り替えます。
- Jで15秒戻り、Lで15秒進みます。
- 左右の矢印キーで5秒ずつ移動します。
- Shift+左矢印で再生キューの前のトラック、Shift+右矢印で次のトラックを選択します。
- Mでミュートを切り替えます。

## 手順

1. Webビューアーで再生可能な音声ファイルを開き、**再生**を一度選択してブラウザにメディア再生を許可します。
2. テキスト入力欄、選択ボックス、編集可能なコメント欄からフォーカスを外します。
3. SpaceまたはKを押し、再生・一時停止アイコンと経過時間が連動して変わることを確認します。
4. JとLを押して15秒の移動を試します。先頭や末尾付近では、移動先は0から既知の再生時間までの範囲に収まります。
5. 矢印キーだけを押して5秒の移動を試します。処理された矢印キーによって外側のファイルビューアーが移動することはありません。
6. **次の再生**で始まる見出しの下の再生キューに同じ一覧の音声がある場合は、Shift+左矢印とShift+右矢印を使います。Shift+左矢印は常に前の行への移動を指示します。画面上の**前のトラック**ボタンとは異なり、3秒を超えたトラックを先頭から再生し直すことはありません。
7. Mを押し、音量アイコンにミュートまたは解除の状態が反映されることを確認します。


### ショートカットが反応しない場合

Meta、Control、Altを組み合わせたキーは無視されます。入力欄、テキストエリア、選択欄、編集可能な要素にフォーカスがある場合もコマンドは無視されます。プレーヤーの背景をクリックして再度お試しください。再生キューの前後移動は一覧の端で止まります。

プレーヤーに**このブラウザではこの音声形式をデコードできません。ファイルをダウンロードし、別のアプリで再生してください。**と表示される場合、ショートカットでブラウザがファイルをデコードできるようにはなりません。ダウンロードするとローカルコピーが作成されますが、クラウドのファイルは修復されません。

## 期待される結果

対応するショートカットを押すたびに、経過時間、再生状態、ミュート状態、または再生キューの現在の行が1回だけ変わります。元のファイルと再生キューの順序は変わりません。

## 関連ガイド

- [音声の再生キューを管理する](/files/audio-queue)
- [波形を使って音声の再生位置を移動する](/files/audio-waveform-seek)
