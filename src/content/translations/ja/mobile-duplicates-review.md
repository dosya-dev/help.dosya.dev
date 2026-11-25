---
{
  "articleId": "hc-mobile-duplicates-review",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで完全に重複するファイルを確認",
  "summary": "モバイルで内容が同一のファイルを確認し、最新のコピーを残す方法、表示上限の100グループ、選択した重複ファイルを安全にゴミ箱へ移動する方法を説明します。",
  "category": "files",
  "articleSlug": "mobile-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/duplicates.tsx、apps/mobile/src/duplicates/api.ts、apps/mobile/src/duplicates/select.ts、apps/api/src/pages/api/duplicates.tsをローカルでソースレビューしました。本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "モバイル 重複 確認",
    "モバイル ファイルツール",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "78c5c53291850bc667ebb501650193dfe524d3e53b542e54593bbeb6f2111771"
}
---
**重複**画面はコンテンツのハッシュでファイルをグループ化するため、名前が一致するだけではグループになりません。アクティブなワークスペースのみを対象とし、ファイルのハッシュ計算中は一覧の一部だけが表示されることがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" alt="コンテンツのハッシュによるグループ、最新のバッジとフォルダーパス、最新以外の選択、コピーが残らない警告、ゴミ箱への移動を示す重複確認の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>重複確認の手順：ハッシュ計算を待ち、内容が同一の各グループを確認し、最新のコピーを残すか手動で選択し、解放可能なバイト数を確認してから選択したファイルをゴミ箱に移動します。<a class="workflow-map-full" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

各グループ内のファイルは新しい順に並びます。先頭のファイルに**最新**バッジが付き、各行にフォルダーパスまたは**ワークスペースの最上位**が表示されます。

## 手順

1. ヘッダーでワークスペースを確認し、**設定** → **重複**を開いてください。
2. **Still scanning _N_ files - this list will fill in.**と表示された場合は、15秒ごとの確認を待ち、ハッシュ計算を続けてください。
3. 表示された各グループを開き、ファイル名、コピー数、解放可能なバイト数、フォルダーパス、**最新**マーカーを比較してください。
4. コピーを個別に選択するか、**最新以外をすべて選択**を使って表示中のすべてのグループの古いコピーを選択してください。
5. 選択した件数とバイト数を確認してください。いずれかのグループですべてのコピーを選択した場合は、コピーが残らないという警告を読んでください。
6. **ゴミ箱**を選択し、**ゴミ箱に移動**を確定して、通知と更新されたファイル一覧を確認してください。

### 表示と削除の制限

サーバーは規模の大きい順に最大100グループを返し、同時に実際のグループ総数も報告します。さらにグループがある場合、画面には**Showing the 100 largest groups of _N_. Clean these up and the rest move up.**と表示されます。

削除は500件のファイルIDごとに分割して送信されます。選択したファイルはすぐに消去されず、ゴミ箱に移動します。**Moved _N_ to trash**はすべての分割処理が完了した後にのみ表示されます。現在のリクエスト経路では、一部のみ成功した場合の件数は返されません。

後の分割処理が失敗した場合、dosyaはリクエストのエラーを表示します。具体的なメッセージがない場合は**ゴミ箱に移動できませんでした。**を表示します。先行する分割処理でファイルが移動済みの可能性があるため、重複の問い合わせ結果も更新します。残っているものを確認せずに、前回と同じ全選択を繰り返さないでください。**Couldn’t check for duplicates.**には**再試行**があり、**No duplicates / Nothing in this workspace is stored twice.**とは別の状態です。重複スキャンが無効な場合、APIは`scan_enabled: false`も返しますが、リリース済みのモバイルのマッピング処理はそのフィールドを破棄します。そのため、モバイルではスキャンが有効で重複がない場合と、ワークスペースで一度もスキャンしていない場合に同じ**重複はありません**の状態が表示されます。空の状態を重複がない証拠と判断する前に、この画面以外でワークスペースの重複スキャン設定を確認してください。

## 操作後の状態

確認したファイルIDのファイルだけがゴミ箱に移動し、選択したバイト数分の容量が解放可能になり、重複一覧が更新されます。**最新以外をすべて選択**を使うと少なくとも1件のコピーが残ります。手動ですべてのコピーを選択できるのは、明示的な警告の後に限られます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [重複を確認](/files/review-duplicates)
