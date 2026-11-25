---
{
  "articleId": "hc-workspace-storage-change-allocation",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースのストレージ割り当てを安全に変更する",
  "summary": "オーナーの利用枠内でワークスペースのストレージ上限をGB整数で変更し、上限超過時の動作を理解して、ファイルを削除せず保存された上限を確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-storage-change-allocation",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/settings.tsx、apps/api/src/pages/api/workspaces/[id]/settings.ts、apps/api/src/lib/workspace.ts、apps/api/src/lib/storage-allowance/revoke.ts、packages/test-harness/tests/workspaces.int.test.tsでローカルの実装を確認しました。本番環境の上限は変更していません。",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "ワークスペース ストレージ 割り当て 変更",
    "ワークスペースのストレージ管理",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "968d2c945914f1899ba8d84dc83f7105be36e51aebdd5920efb36242c4d9570e"
}
---
**ワークスペース全体のストレージ上限**は新しくバイトデータを追加する操作の厳格な上限を設定します。現在の使用量より低くすると以後のアップロードはブロックされますが、既存コンテンツは削除されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" alt="上限、割り当て可能なGB、Limit updatedの通知、新しい境界での使い捨てアップロードを示す4段階のワークスペース上限の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>オーナーの共有利用枠内でGB整数の上限または空欄を保存し、保存済みの設定とアップロードへの影響を確認してください。<a class="workflow-map-full" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 操作する人には**設定へのアクセス**と**ワークスペースのストレージ総容量の上限を変更**が必要です。
- ワークスペースの使用量、オーナーの利用枠、所有する各ワークスペースの明示的な上限を確認してください。
- 欄を消去しても解除されるのはこのワークスペース固有の上限だけです。アカウントとメンバーごとの上限は残ります。

## 手順

1. **ワークスペースの設定 → 上限**を開き、**ワークスペース全体のストレージ上限**を探してください。
2. 現在の使用量、保存された上限、**割り当て可能な残り**バッジを記録してください。
3. 1 GB以上の整数を選ぶか、この境界を解除する場合は空欄にしてください。
4. 行の保存操作を選び、**上限を更新しました — 上限を保存しました。**を待ってください。
5. 設定を再読み込みし、保存された値と、使用量がすでに上限を超えている場合の警告を確認してください。
6. 残り容量をすべて埋めようとせず、小さな使い捨てアップロードで新しい境界を確認してください。

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="ワークスペースのストレージ割り当てを安全に変更するための参考画面。dosyaのストレージ内訳。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ワークスペースのストレージ割り当てを安全に変更するための参考画面。dosyaのストレージ内訳。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 割り当てのルールと影響

オーナーのワークスペース全体の明示的な上限の合計は、実効アカウント利用枠を超えられません。上限の編集時には、新しい値を確認する前にそのワークスペースの古い割り当てが戻されます。値はGB整数に丸められ、プランに基づくストレージ利用枠を超えられません。

より厳しい上限によって、収まらなくなった未完了の一時ストレージ許容量が失効する場合があります。権限のある管理者は変更を元に戻せますが、上限超過中に拒否されたアップロードは自動では再開しません。

## 期待される結果

保存されたGB整数の値が再読み込み後も表示され、既存ファイルは変更されません。新たにバイトデータを追加する操作は、ワークスペースとアカウントのうち厳しい方の容量に従って許可または拒否されます。

## トラブルシューティング

**All … GB of your plan is already allocated to workspace limits.** 別の明示的な上限を下げるか利用枠を追加してください。

**You can allocate at most … GB more.** 表示された残りの量以下を入力してください。

**New uploads are blocked until usage drops below the limit.** ゴミ箱のコンテンツを十分に完全削除するか上限を引き上げてください。ゴミ箱に移動するだけでは不十分です。

## 関連ガイド

- [ストレージの割り当てを確認する](/workspaces/storage-allocation)
- [ストレージ使用量を理解する](/uploading/storage-usage)
