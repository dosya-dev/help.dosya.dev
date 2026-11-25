---
{
  "articleId": "hc-desktop-transfer-concurrency",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップの転送並行数を調整する",
  "summary": "デスクトップ同期の並行数と帯域幅の制限を設定し、実際のワーカー数を理解して、コンピューターに負荷をかけすぎずに転送速度を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に`apps/desktop/src/renderer/pages/SyncPage.tsx`、`apps/desktop/src/main/sync/types.ts`、`transfer-concurrency.ts`、`index.ts`の実行中のセマフォ更新を確認しました。この改訂では本番環境の動作を検証していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "デスクトップ 転送 並行数",
    "デスクトップ同期の詳細設定",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "2a6c815b677b42356ee77691e248b76af8ec12307d4de5ae98d875724d65648d"
}
---
**同期 → 設定**で転送速度とCPU、メモリ、ディスク、ネットワークの使用量のバランスを調整してください。**同時転送数の上限**には範囲1〜10と初期値3が表示されます。この範囲内の値をお使いください。現在の保存処理は10を超える値や小数を含む正の数を受け付けます。設定を保存するとエンジンにすぐ反映され、実行中の作業に再起動は不要です。

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" alt="最大同時転送数を変更して設定を保存し、実際の転送進捗を確認する手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>同期設定で基本の並行数を設定して保存し、数値だけでなく実際のアップロードやダウンロードで結果を確認してください。<a class="workflow-map-full" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## 始める前に

- テスト中は重要なフォルダーを変更しないでください。複数の転送を実行できるよう、不要になってもよいファイルを複数含むペアを使用してください。
- 変更前に**同時転送数の上限**、**アップロード上限（KB/s）**、**ダウンロード制限（KB/s）**の値を控えてください。
- ペアが**一時停止中**、**オフライン**、**待機中**、**要確認**、**権限が必要**の状態でないことを確認してください。並行数ではこれらの状態を回避できません。
- これはデバイス全体の同期設定であり、ワークスペースのロールやプランの設定ではありません。サインインしたメンバーには対象のクラウドファイルの読み取りと書き込みの権限が必要です。

## 手順

1. **同期**を開き、**設定**を選択して**同時転送数の上限**を探してください。
2. 数値コントロールに表示される範囲の整数**1**〜**10**を入力してください。初期値の**3**から始めます。性能に制約のあるコンピューターや接続では1〜2を選び、デバイスとネットワークの応答に問題がなければ1ずつ増やしてください。現在の保存処理とエンジンは正の小数や10を超える値も受け付けますが、サポート対象の設定として検証されておらず、予想外のワーカー数になる場合があります。
3. 帯域幅が制約になっている場合は**アップロード上限（KB/s）**または**ダウンロード制限（KB/s）**を設定してください。**0**は無制限を意味します。各上限はファイルごとではなく、すべての転送で共有されます。
4. **設定を保存**を選択してください。**同期設定を保存しました。**と表示されます。アプリは速度の値をバイト毎秒で保存し、実行中の転送制限を更新します。
5. **概要**に戻り、テスト用ペアの**今すぐ同期**を選択して進捗を確認してください。実行中の行には割合、ファイル数やバイト数、速度、推定時間が表示されることがあります。**アクティビティ**を開くと、スキャンや比較とデータ転送を区別できます。

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="並行数の変更を評価するためのタイムスタンプ付き操作を示すdosyaデスクトップの同期アクティビティ画面。" width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>新しい転送枠を評価する際、アクティビティでペアが比較、スキャン、アップロード、ダウンロードのどれを行っているか確認できます。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

この数値は基本の転送枠であり、常にその数のネットワークリクエストが発生する保証ではありません。通常の同期処理は、保存された正の値をペア間で共有する転送セマフォに使用します。直接の署名付きURLバッチでは、まず値を切り捨ててから、より大きなワーカープールを算出します。通常または混在ファイルには`min(12, max(2, floor(setting) × 2))`を使用し、**256 KiB以下**のファイルにはその通常数の最大2倍、上限16のワーカーを使用できます。初期値3では、これらのバッチの上限は通常ファイルで6、小さいファイルで12です。ファイルが1件だけの場合や、スキャン、APIの制限、帯域幅の上限によって、枠が使い切られないこともあります。

## 確認できる結果

**設定を保存**後、転送が多いテストサイクルは新しいデバイス全体の枠で続行されます。ファイルはペアのモードで指定された転送先に届き、アプリも引き続き使用できます。直接アップロード用に算出されたワーカー数の個別カウンターは表示されないため、1つの進捗バーから並行数を推測せず、完了したファイル、速度、エラーを確認してください。

## トラブルシューティング

**値が予想どおりに動作しない。** 1〜10の整数に戻してください。コントロールにはその範囲が表示されますが、現在の保存処理は上限や整数を強制しません。ここで0を無制限の意味で使用しないでください。0が無制限を意味するのは2つの帯域幅フィールドだけです。

**値を増やすと遅くなる。** 前の値に戻してください。小さいファイルが多数ある場合や、ディスクの競合、サーバーのレート制限、共有帯域幅の上限により、ワーカーを増やしても効果がない場合があります。**待機中**の行はサーバーの再試行タイミングに従って再開します。

**転送がまだ順番に行われているように見える。** 対象となるファイルが複数同時に準備されていることを確認してください。大きなファイル1件、スキャン段階、競合、1件だけのキューでは並列処理を確認できません。

**設定は保存されたがファイルの転送に失敗した。** 概要の**N件のファイルが未同期です。**を展開し、ファイルごとの理由を確認してください。並行数を変更しても、権限、ストレージ上限、ロック、利用できないローカルパスの問題は解決しません。

## 関連ガイド

- [同期を診断する](/desktop/sync-issues)
- [同期モードを選ぶ](/desktop/sync-modes)
