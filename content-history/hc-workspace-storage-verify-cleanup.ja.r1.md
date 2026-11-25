---
{
  "articleId": "hc-workspace-storage-verify-cleanup",
  "locale": "ja",
  "revision": 1,
  "title": "整理後のストレージを確認する",
  "summary": "完全削除でワークスペースの容量が解放されたことを確認し、ゴミ箱と完全削除を区別して、バージョンや同時の操作が落ち着いた後にバイト数を照合します。",
  "category": "workspaces",
  "articleSlug": "workspace-storage-verify-cleanup",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/files/purge.ts、apps/api/src/pages/api/files/batch-delete.ts、apps/api/src/lib/files/prune-versions.ts、apps/web/src/pages/dashboard.tsx、apps/api/src/lib/upload/measured-quota.tsをローカルで確認しました。本番環境のファイルは削除していません。",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "ワークスペース ストレージ 整理 確認",
    "ワークスペース ストレージ制御",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "b517d8b947873c2755977a7a7b4c9e612a502cf18f0a749426800ac81a224986"
}
---
ファイルをゴミ箱に移しても`storage_used_bytes`は減りません。保存されたオブジェクトと計上済みのバージョンを完全削除したときにのみ容量が戻ります。この操作は元に戻せません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" alt="使用量の基準値、ゴミ箱への移動後も変わらないストレージ、元に戻せない完全削除、更新後のバイト数の照合を示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>基準値を記録し、確認済みのゴミ箱の項目だけを完全削除して、削除したバイト数と同時の変更を更新後の合計と照合します。<a class="workflow-map-full" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 不要な項目だけを選び、操作前にファイルとバージョンの容量を記録してください。
- 測定中のアップロード、コピー、インポート、バージョン作成を中断するか、計算に含めてください。
- 完全削除するとファイル、バージョン、共有の情報、コメント、関連履歴を復元できません。

## 手順

1. 対象ワークスペースのストレージ表示を開き、整理前の使用バイト数を記録します。
2. 選択した項目をゴミ箱に移し、この段階では使用量が減らないことを確認します。
3. フォルダーと中のすべてのファイルや保存済みバージョンを含め、ゴミ箱の選択内容を再確認します。
4. 完全削除またはゴミ箱を空にする操作を選び、元に戻せないことを示す確認画面で確定します。
5. 完全削除とストレージカウンターの更新が完了するまで待ち、ワークスペースとアカウントの表示を更新します。
6. 基準値から新しい値を引き、完全削除したバイト数と同時のストレージ変更を考慮して結果を照合します。

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="整理後のストレージ確認に関する参考画面。ワークスペースの使用量と空き容量を表示するdosyaストレージの内訳。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>整理後のストレージ確認に関する参考画面。ワークスペースの使用量と空き容量を表示するdosyaストレージの内訳。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 容量が解放されるタイミング

ゴミ箱は復旧のため内容を保持するため、引き続き使用量に計上されます。完全削除では保存されたオブジェクト、ファイルの行、関連バージョンを削除し、ワークスペースのカウンターをゼロ未満にならないよう減らします。バージョン保持期間による削除でも別途容量が解放される場合があります。

表示される合計は丸められることがあり、事前確認用の容量枠キャッシュは最大約60秒遅れる場合があります。正確に比較するには正確な容量と他の操作が少ない時間帯を使用してください。

## 期待される結果

ゴミ箱への移動後は使用量が変わらず、完全削除後にのみ減少します。測定した差は削除されたバージョンと同時の書き込みから説明できます。

## トラブルシューティング

**使用量が変わりません。** ゴミ箱に残っているのではなく完全削除されたことを確認し、容量枠キャッシュの期間が過ぎてから更新してください。

**減少量が表示されたファイル容量より小さくなりました。** 一部のバージョンやフォルダーの内容が残っていないか、新しいアップロードが発生していないか確認してください。

**減少量が想定より大きくなりました。** バージョンの整理や別の管理者による削除が同時に行われた可能性があります。アクティビティの時刻と正確な項目の記録を確認してください。

## 関連ガイド

- [ストレージの割り当てを確認する](/workspaces/storage-allocation)
- [ストレージ使用量を理解する](/uploading/storage-usage)
