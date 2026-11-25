---
{
  "articleId": "hc-duplicates-troubleshoot-scan",
  "locale": "ja",
  "revision": 1,
  "title": "重複スキャン結果の問題を解決する",
  "summary": "スキャン状態、完全一致の条件、ファイル容量の上限、再試行回数、現在のワークスペースでの表示範囲を確認し、結果が表示されない、または進まない原因を調べます。",
  "category": "files",
  "articleSlug": "duplicates-troubleshoot-scan",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/pages/api/duplicates.ts、apps/api/src/pages/api/internal/duplicate-hash-scan.ts、apps/api/src/lib/duplicates/plan.ts、apps/web/src/pages/duplicates.tsx、apps/cron/src/index.ts、apps/cron/wrangler.jsoncと照合しました。本番環境のキューは確認していません。",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "重複 スキャン 問題",
    "重複ファイルの整理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c871c0a5dfeda73a717e19614bfc9fae9f513dc1480d4e752b07bed9cd9c911"
}
---
重複の結果は、対象ファイルに内容のハッシュが付与されてから表示されます。そのため、スキャン中は画面が空の場合があります。また、候補ファイルがバイト単位で完全に一致しない場合も空のままになります。

<figure class="help-screenshot"><a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp" alt="重複画面を開き、スキャンの進行を待ち、候補ファイルが完全に一致するか確認して結果を更新する4段階の問題解決手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この手順図は、スキャンの遅延と、似たファイルが完全な重複ではない場合を区別する手順を示します。<a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**画面の状態を確認する** 候補が残っている間、dosyaは**ファイルをスキャン中**を表示し、スキャンの進行に応じて結果が表示されると案内します。ウェブ画面は15秒ごとに確認します。リクエストに失敗すると**重複ファイルを読み込めませんでした。**と**再試行**が表示されます。**重複ファイルは見つかりませんでした**だけで判断しないでください。重複スキャンはワークスペースごとに有効化が必要で、APIが`scan_enabled: false`を返した場合も現在の画面には同じ空のメッセージが表示されます。

## 手順

1. 現在のワークスペースとアクセス範囲を確認してください。メンバーであることと`access_files`が必要です。フォルダーへのアクセスが限定されている場合はそのサブツリー内の結果に限られ、非表示ファイルは除外されます。
2. ワークスペースで重複スキャンが有効か確認してください。初期状態では無効で、`change_duplicate_scan`権限を持つ人が有効にする必要があります。画面に設定がない場合は、ワークスペースのオーナーまたはサポートに`/api/duplicates?workspace_id=...`の応答の確認を依頼してください。`scan_enabled: false`は重複の判定がまだないことを意味します。
3. **ファイルをスキャン中**が表示される場合は、画面を少なくとも15秒間開いたままにしてから更新してください。定期ワーカーは2分ごとに実行される設定のため、新たにキューに入ったファイルはすぐに処理が始まらない場合があります。
4. 候補ファイルを見た目のプレビュー以外の方法で比較してください。グループ化にはバイト数と内容のハッシュの両方が一致する必要があります。似た画像やエクスポート、メタデータが異なるドキュメントは完全一致しません。
5. 容量を確認してください。1回のスキャンでは最大100件、合計384 MiBまで処理できます。256 MiBを超えるファイルは、このスキャナーでは大きすぎると判定されます。処理できなかった候補は3回試行すると再試行が停止します。
6. 100グループを超える場合、画面に表示されるのは解放可能な容量が大きい100グループだけですが、合計にはすべてのグループが含まれます。表示中のグループを整理すると、下位のグループが表示されます。
7. **再試行**は画面の読み込みに失敗した場合だけ使ってください。ブラウザで繰り返し再試行してもファイルの上限は変わらず、使い切ったハッシュの試行回数もリセットされません。

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="完全一致する2グループと解放可能な合計55 MBを示す重複画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>この画面はハッシュからグループが作成された後の結果を示しており、スキャン中や空の状態とは異なります。<a href="/screenshots/duplicate-groups-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**現在のストレージの制限** 定期スキャナーは対応するD1からファイルの行を読み取ります。ファイルレコードやオブジェクトキューがDurable Objectストレージの経路にしかないワークスペースは、このワーカーでは処理されません。その場合、結果が空なのは内容が重複していないためではなく、現在の実装による可能性があります。

**問い合わせ時の情報** ワークスペースID、対象ファイルのID、バイト数、アップロード時刻、**ファイルをスキャン中**が続いているか、正確な読み込みエラーを記録してください。ハッシュ処理を促すためだけに大きなファイルを繰り返し再アップロードしないでください。ストレージを余分に消費しても、スキャナーのファイルごとの上限は変わりません。

## 期待される結果

対象となるバイト単位で同一のファイルが最終的に同じグループに表示されるか、スキャンの無効化、アクセス範囲、表示権限、容量、再試行の上限、未対応のストレージ経路、または実際のバイトの違いが原因と判明します。

## 関連ガイド

- [スキャン後に完全一致の重複結果を確認する](/files/review-duplicates)
- [重複の問題を調べた後にファイルを復元する](/files/restore-deleted)
