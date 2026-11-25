---
{
  "articleId": "hc-desktop-unsupported-media",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリで対応していないメディアを扱う",
  "summary": "デスクトップでメディアをプレビューできない場合は、ダウンロードしたコピーを対応アプリで開き、クラウド上のファイルが変更されていないことを確認します。",
  "category": "desktop",
  "articleSlug": "desktop-unsupported-media",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/renderer/components/files/FileViewer.tsx、apps/desktop/src/renderer/components/files/OfficePreview.tsx、apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsxのローカルソースを確認。本番環境でのメディアのダウンロードは再実行していません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "デスクトップ 非対応メディア",
    "デスクトップ メディア再生",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "4cb1bc7daa4c61cc3881f8c0c65e5f860f90a0913c6fcf70263980930638be8c"
}
---
保存されたファイルが正常でも、画面内のプレビューを表示できないことがあります。dosyaからファイルをダウンロードし、保存したコピーをそのコーデックまたは形式に対応するアプリで開いてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" alt="非対応メディアを扱う4つの手順図。ビューアーのメッセージを読み、ダウンロードを選び、保存して外部で開いて確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>プレビューに対応していない場合は表示上の制限と考え、ダウンロードしたファイルを確認用のコピーとして使用してください。<a class="workflow-map-full" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

選択したファイルの名前、拡張子、サイズ、ワークスペースを確認してください。ロールに`download_files`が必要です。この権限がない場合、ファイルのメタデータが見えていても復旧操作は使えません。

ビューアーには**このファイルの種類はプレビューできません。代わりにダウンロードしてください。**と表示されることがあります。Office変換、動画と音声のデコードにもそれぞれ代替メッセージがあります。2 MiBを超えるテキストファイルは画面内でプレビューされず、構文の強調表示は300 × 1024 UTF-16コード単位までに制限されます。

## 手順

1. デスクトップビューアーでメディアファイルを開き、保存されたデータが破損していると決めつけず、プレビューまたはデコードの正確なメッセージを記録してください。
2. 対応していないメディアの拡張子とサイズを、元ファイルまたは想定されるdosyaのアップロード受領情報と比較してください。
3. デスクトップビューアーで**ダウンロード**を選択し、保存ダイアログで信頼できるローカルの保存先を選んでください。
4. **ダウンロード済み**の通知を待ち、表示されたパスを控えて、必要なら**フォルダー内で表示**を使用してください。
5. 保存したコピーを対応するローカルアプリで開き、メディア、ドキュメントまたはテキストの内容を確認してください。
6. dosyaに戻り、ダウンロード後も元のクラウドパスとメタデータが変わっていないことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="「デスクトップアプリで対応していないメディアを扱う」の参考画面。dosyaデスクトップアプリの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「デスクトップアプリで対応していないメディアを扱う」の参考画面。dosyaデスクトップアプリの概要ページ。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

ダウンロードはローカルコピーを作成する操作で、クラウド上のファイルは変更しません。デスクトップアプリには、この代替手段として**Open with**操作はありません。保存後に外部アプリで開いてください。

## 操作結果

保存したローカルコピーが対応アプリで開き、想定したファイルと一致します。ダウンロードは移動、名前の変更、削除を行わないため、クラウド上の項目は元のパスに残ります。

通知に**ダウンロードできませんでした。**と表示された場合は、`download_files`、ディスクの空き容量、接続を確認してください。別のアプリでも開けない場合は、正常な元ファイルから再アップロードする必要があるかもしれません。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [音声キューを管理](/files/audio-queue)
