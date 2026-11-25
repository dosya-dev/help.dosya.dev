---
{
  "articleId": "hc-audio-queue",
  "locale": "ja",
  "revision": 1,
  "title": "音声の再生キューを管理する",
  "summary": "dosyaのWebとモバイルの再生キューを使い、順序、モバイルでの500トラックの上限、トラックをデコードまたは読み込めない場合の対処を確認します。",
  "category": "files",
  "articleSlug": "audio-queue",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/audio-player.tsx、apps/web/src/components/audio/queue-panel.tsx、apps/mobile/src/player/queue.ts、apps/mobile/src/player/controller.tsをもとにローカルで確認しました。本番環境での再生はテストしておらず、本番操作も行っていません。",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "音声の再生キュー",
    "メディアとドキュメントのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "b63a223d0885d06aff148ec93e8551f5669c31b4c62733a314c50abc106ac9de"
}
---
Webビューアーは読み込み済みのファイル一覧にある音声ファイルから**次の再生**で始まる見出しの下の再生キューを作成します。モバイルでは同じフォルダー、フィルター、並べ替え順の残りのページも取得できますが、再生可能なトラック500件で止まります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-workflow-map-2026-10-14.webp" alt="再生キューの手順。次の再生の順序、現在のトラックの表示、行の直接選択、スキップ操作、モバイルの上限を示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>表示された順序を確認し、行を選ぶか前後のトラックへの操作を使って再生キューの移動を試します。<a class="workflow-map-full" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 目的のフォルダーから制限のない音声ファイルを開いてください。モバイルではロックモードが**なし**でないファイルは再生キューから除外されます。ロックされた音声は解除後に別のインライン再生経路を使える場合があります。
- モバイルの現在のファイル一覧の並べ替えとフィルターを確認してください。後続ページの取得時もその一覧順が維持されます。
- Webでは**次の再生**で始まる見出しの下の再生キューのために未表示の一覧ページを取得しません。現在のビューアーのファイル一覧にないトラックは、同じフォルダー内の別の場所にあっても表示されません。

## 手順

1. 音声のプレビューを開始し、**次の再生**で始まる見出しを探します。件数は現在のビューアーで利用できる同じ一覧の音声の数です。
2. 現在の行を探します。番号が3本のバーに変わり、再生中は動き、一時停止中は静止します。
3. 別の行を選択してそのトラックに直接移動します。選択したファイルに合わせてプレーヤーの再生元、タグ、波形、リピート状態、現在の位置が更新されます。
4. **次のトラック**で1行先に進みます。Webではトラックが自然に終了した場合も次の行に進みます。最後の項目では操作が無効になります。
5. **前のトラック**を使います。現在のトラックが3秒を超えている場合は0から再生し直し、3秒以下の場合は前の行を選択します。再生キューの先頭では無効になります。
6. モバイルでは**シャッフル**で現在再生中のトラックより後だけをランダムに並べ替え、元の順序に戻すこともできます。**リピート**はオフ、再生キュー、トラックの順に切り替わります。対象トラックが500件を超えるフォルダーでは**再生キューの上限は500トラックです。**と表示されます。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Webの再生キューの元となるファイル一覧を示すdosyaのメディアビューアー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Webの再生キューは開いているビューアーが保持する同じ一覧の音声に従い、クラウドオブジェクトを移動または複製しません。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 現在のWebの制限と対処

Webの**次の再生**で始まる見出しの下の一覧は読み取り専用です。行を選択すると再生が変わりますが、ドラッグによる並べ替えや削除の操作はありません。表示されている**再生キューをシャッフル**と**再生キューをリピート**ボタンには現在、Webプレーヤーで順序を変更する処理がないため、この2つで順序が変わったと思い込まず、行とスキップ操作で確認してください。

Webで**このブラウザではこの音声形式をデコードできません。ファイルをダウンロードし、別のアプリで再生してください。**と表示された場合、再生キューはそのままですが、そのトラックはブラウザで再生できません。ダウンロードすると別のローカルコピーが作成されます。再生キューの操作自体はクラウドのファイルを移動、コピー、名前変更、削除しません。Webの再生キューはプレイリストとして保存されず、再構築されます。

## 期待される結果

強調表示された行と聞こえるトラックが一致し、直接選択とスキップ操作は表示順に従います。モバイルの再生キューは500件で止まります。クラウドのファイルは元のフォルダーに残ります。

## 関連ガイド

- [メディアプレビューの操作](/files/media-preview-controls)
- [ファイルをプレビューする](/files/preview-files)
