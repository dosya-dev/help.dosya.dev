---
{
  "articleId": "hc-desktop-audio-queue",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリで再生キューを使う",
  "summary": "同じフォルダーの音声ファイルを既存の順序で再生し、別のトラックを選択します。キューの端で前後の移動や自動送りがどう動作するかも説明します。",
  "category": "desktop",
  "articleSlug": "desktop-audio-queue",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx、apps/desktop/src/renderer/components/files/audio/QueuePanel.tsx、apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts、apps/desktop/src/renderer/lib/file-type.ts、apps/desktop/tests/e2e/audio-viewer.spec.tsのコードをローカルで確認しました。同じフォルダーのファイルの絞り込み、固定されたキュー順、キューの端での移動、3秒後の再開ルール、自動的に次のトラックへ進む動作を確認しました。本番環境での動作は再テストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "デスクトップ 音声 再生キュー",
    "デスクトップ メディア再生",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6088a10e7fe95e4be7e1c44f024c70784c059b6b51718eca43a4daec4031fc15"
}
---
デスクトップのキューは、現在のファイルビューアーに読み込み済みの同じフォルダーの音声ファイルから自動的に作成され、既存の順序に従います。キューパネルに並べ替えや追加の操作はありません。

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp" alt="音声プレーヤーの次の再生パネル。同じフォルダーのトラックがビューアーの固定順に並び、再生中の行が強調表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>次の再生は、ビューアーにある同じフォルダーの音声ファイルから作成され、手動では並べ替えられません。<a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 始める前に

認識される音声ファイルがほかに1件以上あるフォルダーから音声ファイルを開いてください。**次の再生**タブはキューに複数のトラックがある場合のみ表示されます。アクセスはファイルの権限に従い、キュー専用のプランやロールの設定はありません。

## 手順

1. 最初のトラックを開き、**次の再生**を選択してください。バッジにはビューアーの同じフォルダーの一覧にある音声ファイル数が表示されます。
2. 強調表示された行を確認してください。各行には順番、トラック名、ファイル容量が表示され、再生中の行には再生インジケーターが表示されます。
3. 別の行を選択すると、そのファイルが開きます。ファイルはコピーも移動もされず、ビューアーに選択したクラウドファイルが表示されます。
4. 現在のトラックが最後でなければ、**次のトラック**で次に進みます。最初の3秒以内に**前のトラック**ボタンを選択すると前の項目が開きます。3秒後は現在のトラックが00:00から再開されます。
5. トラックを最後まで再生し、自動送りを確認してください。再生が終わると、次のキュー項目があれば開き、最後の項目で停止します。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="読み込み済みの同じフォルダーの音声ファイルが次の再生の順序を決める、dosyaデスクトップライブラリ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>キューはこのビューアーの内容を引き継ぎます。順序を確認する前に、フォルダーと表示されている同じフォルダーのファイルを確認してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">画像を原寸大で開く</a>。</figcaption></figure>

キーボード操作は少し異なります。**Shift+Right Arrow**は次のトラックを開き、**Shift+Left Arrow**は再生経過時間にかかわらず常に前のトラックを開きます。入力欄、選択欄、編集可能なコントロールへの入力中は、これらのキーは無視されます。

## 結果

キューの行を選択すると、その音声ファイルが開きます。再生完了後は既存の順序で最後まで進みます。キューの使用によって保存済み項目の名前や順序などが変更されることはありません。

## トラブルシューティング

**次の再生**がない場合は、フォルダーに戻り、対応する音声ファイルが同じフォルダーに複数ある状態でトラックを開いてください。ファイル一覧が絞り込まれているか不完全な場合、キューが1件になることがあります。

次または前に進めない場合は、すでにキューの端に達していないか確認してください。再生自体ができない場合、プレーヤーには**「このアプリではこの音声形式をデコードできません。ファイルをダウンロードして別のアプリで再生してください。」**と表示されます。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [再生キューを管理する](/files/audio-queue)
