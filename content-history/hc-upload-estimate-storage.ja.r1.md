---
{
  "articleId": "hc-upload-estimate-storage",
  "locale": "ja",
  "revision": 1,
  "title": "大容量のアップロード前にストレージを見積もる",
  "summary": "元ファイルのバイト数を合計してワークスペースの空き容量と比較し、バージョン、ゴミ箱、同時アップロード、ワークスペースのストレージ上限を考慮します。",
  "category": "uploading",
  "articleSlug": "upload-estimate-storage",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルコードを確認しました。この改訂版の本番環境での動作は検証していません。照合先はapps/web/src/components/layout/dashboard-sidebar.tsx、apps/web/src/lib/upload-limits.ts、apps/api/src/pages/api/workspaces/[id]/upload-limits.ts、apps/api/src/lib/quota.ts、apps/api/src/lib/upload/measured-quota.tsです。",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "アップロード前のストレージ見積もり",
    "アップロードの準備と事前確認",
    "dosyaヘルプ",
    "ファイルのアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f70b8a3502aed4652dc16cc742c8cc497f5a1af08eee15f77ad93c82705986b"
}
---
ワークスペースの切り替え画面には合計ストレージに対する**free of**の値が表示され、サイドバーには**ストレージ**の使用量と合計が表示されます。アップロードの事前確認では`storage_remaining_bytes`の目安も読み取ります。この目安は60秒間キャッシュされた容量制限の値に基づくため、同時に実行されるバッチが収まることを保証せず、警告として示されます。

サーバーによる最終的な制限判定は、ワークスペースをまたいだアカウントオーナーの合計利用可能容量と、ワークスペースに設定されたより低いストレージ上限の両方を使います。ゴミ箱内のファイルは完全に削除されるまで容量を消費し、同じ名前のアップロードは既存のストレージをバイト単位で置き換えるのではなく、保持されるバージョンを追加する場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" alt="4段階のストレージ見積もり図。元ファイルのバイト数の合計、ワークスペースの空き容量、処理中のデータの余裕分、ワークスペース全体のStorage per memberルールを示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>元ファイルの容量を合計し、対象のワークスペースを確認して余裕を確保します。メンバーごとの制限による拒否は、メンバーに適用されるワークスペース全体の1つの設定として解釈します。<a class="workflow-map-full" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. OSで元ファイルを選択し、合計バイト数を記録します。フォルダーの項目だけでなく、中のファイルをすべて数えてください。
2. dosyaのワークスペース切り替えを開き、対象ワークスペースの**free of**の値を確認します。差し引き計算をする前にワークスペース名を確認してください。
3. サイドバーの**ストレージ**の使用量と合計を確認します。値が合わない場合は、別の進行中の転送、オーナーの利用可能容量を使っている別のワークスペース、ワークスペースの上限を調べます。
4. 別のタブやデバイスで進行中のアップロードや、新しいバージョンとなる同名の項目に備えて余裕を加えます。ゴミ箱内のファイルは完全に削除するまで容量を消費します。
5. **アップロード**を開き、最終的な**フォルダー**を設定して、小さな代表ファイルを1件追加します。後のバッチが現在の目安を超える場合、dosyaは**すべて収まらない可能性があります。**と警告し、おおよその超過量を示します。
6. サンプルが**完了**になるまで待ってワークスペースのストレージ表示を更新し、残りの元ファイルを追加します。サーバーが測定したバイト数を再確認する間、各行を確認してください。

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="サイドバーにStorageの使用量と合計のメーターがあり、Uploadボタンが強調表示された英語版dosyaのファイル画面。" width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>ファイル画面のサイドバーでは、強調表示された<strong>Upload</strong>で転送を始める前に、ワークスペースのストレージ使用量を確認できます。<a href="/screenshots/files-upload-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

アップロード予定の元ファイルの合計がワークスペースの現在の空き容量表示を下回り、同時に起きる変更に十分な余裕があります。大きなバッチを始める前に、テスト用の項目が意図したフォルダーで完了します。

サーバーの拒否が**You've used ... across all your workspaces**で始まる場合、オーナーのアカウント全体の利用可能容量が制限になっています。ゴミ箱を空にするかアップグレードしてください。**This workspace has a N GB storage limit and this doesn't fit**は、ワークスペースの上限がより低いことを意味します。そのワークスペースのゴミ箱を空にするか、オーナーまたは管理者に上限の引き上げを依頼してください。メンバーごとの制限による拒否では**You've reached your N GB per-member storage limit**と表示されます。これはメンバーに一律に適用されるワークスペース全体の**メンバーごとのストレージ**設定です。オーナーまたは管理者にそのワークスペース設定の引き上げを依頼してください。

## 関連ガイド

- [dosyaにファイルとフォルダーをアップロードする](/uploading/files-and-folders)
- [容量に注意が必要な転送の各状態を確認する](/uploading/progress-and-states)
