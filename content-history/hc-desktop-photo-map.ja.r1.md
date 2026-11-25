---
{
  "articleId": "hc-desktop-photo-map",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリで写真マップを開く",
  "summary": "現在のワークスペースのマップを開き、GPSとおおよその位置を区別し、スキャン中や背景を表示できない場合に対処して、マップ上のファイルやフォルダーを開きます。",
  "category": "desktop",
  "articleSlug": "desktop-photo-map",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/pages/MapPage.tsx、apps/desktop/src/renderer/lib/map/map-pins.ts、apps/desktop/src/renderer/lib/map/map-cluster.ts、apps/api/src/pages/api/map/pins.ts、apps/api/src/lib/location/origin.ts、apps/desktop/tests/e2e/map.spec.tsのコードをローカルで確認しました。EXIFとIPの情報源、アップロード元の記録設定による制限、件数表示、空の状態と背景の状態、初期表示、クリック先、読み取り専用の動作を確認しました。本番環境での動作は再テストしていません。",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "デスクトップ 写真 マップ",
    "デスクトップのマップ、重複、メディア",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "715f051dfa1b54aa714d79e834913c8885a67ebe5c5f3aaff3dd7ac4c0f43fa9"
}
---
デスクトップの**マップ**には、現在のワークスペースで利用できる位置が表示されます。写真のGPSメタデータから正確なピンが作られます。ワークスペースでアップロード元の記録が有効な場合、アップロード時のIPデータからファイルやフォルダーのおおよその位置が算出され、マップに標準で表示されることがあります。

<figure class="help-screenshot"><a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp" alt="正確なGPSピン、おおよそのアップロード位置、件数、空の状態を示すワークスペースのマップ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>ステータス表示では、現在のワークスペースのGPSによる位置、おおよその位置、スキャン中の位置情報を区別できます。<a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

サインインし、対象のワークスペースを選んで、デスクトップのナビゲーションから**マップ**を選択してください。マップはアクセス可能な位置情報を読み取ります。開いてもGPSメタデータの追加、ファイルの移動、アップロード履歴の変更は行われません。

## 手順

1. ステータス表示を確認します。**保存場所あり：2件**、**3件のおおよその保存場所**、**1件をスキャン中…**などの値が表示されます。
2. 記録されたアップロード時のIPによる位置を含めるには、**おおよその保存場所を表示**を有効のままにします。GPS由来の項目だけを表示する場合はオフにします。ワークスペースのアップロード元の設定で記録されなかったおおよその位置は、この切り替えでは復元できません。
3. 最初の検索結果が自動的に画面内に表示されるまで待ちます。周辺のピンとの位置関係が分かるよう、初期表示のズームレベルは最大12に制限されます。
4. ファイルのマーカーを選択すると、そのファイルのビューアーが開きます。フォルダーのマーカーを選択すると、**ファイル**のそのフォルダーに移動します。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="マップへの移動先とファイルへの戻り先を示すdosyaデスクトップのワークスペースナビゲーション。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ファイルのピンを選択するとビューアーが開き、フォルダーのピンを選択するとファイル内の場所に戻ります。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

正確な座標はEXIFデータに由来します。一方、おおよその座標はコンテンツを作成した場所ではなく、アップロードに使ったネットワークを反映する場合があります。ピンを人物の居場所の証拠とする前に、この違いを考慮してください。

## 操作後の状態

選択したワークスペースでアクセス可能な位置情報付きの項目が表示されます。ピンを選択すると、対応するファイルやフォルダーを変更せずに開きます。

## トラブルシューティング

**「マップの背景を現在利用できません。ピンは引き続き使用できます。」**は、背景地図を読み込めなかったものの、マーカーは引き続き操作できることを示します。

位置が判明した項目がない場合は**「位置情報付きの写真はまだありません」**と表示されます。処理中の場合は代わりに**「保存場所のあるファイルやフォルダーはまだありません」**と**「ファイルの保存場所をスキャン中…」**が表示されます。おおよその位置を非表示にしている場合は、**「表示するピンはありません」**に続いて**「保存場所はすべておおよその位置です。上の切り替えをオンにすると表示できます。」**と表示されることがあります。

おおよその位置のマーカーやフォルダーが表示されない場合は、そのワークスペースでアップロード元の記録が有効か確認してください。無効にするとIP由来の記録はマップに表示されません。おおよその位置の切り替えは、APIが返す記録を絞り込むだけです。

## 関連ガイド

- [マップを使う](/files/file-map)
- [重複を確認する](/files/review-duplicates)
