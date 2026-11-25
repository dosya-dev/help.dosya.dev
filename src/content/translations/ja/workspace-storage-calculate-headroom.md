---
{
  "articleId": "hc-workspace-storage-calculate-headroom",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースの使用量と空き容量を比較する",
  "summary": "任意のワークスペース上限とオーナーのアカウント利用枠から使用可能な残り容量を計算し、小さい方を予定する転送量と比較します。",
  "category": "workspaces",
  "articleSlug": "workspace-storage-calculate-headroom",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/dashboard.tsx、apps/web/src/components/layout/profile-menu.tsx、apps/api/src/lib/quota.ts、apps/api/src/lib/kv-cache.ts、apps/api/src/lib/upload/measured-quota.tsでローカルの実装を確認しました。本番環境のストレージは変更していません。",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "ワークスペース ストレージ 残り容量 計算",
    "ワークスペースのストレージ管理",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c380671702a05da4d17c806171adede8dbc62e33d3c92862fefd7c27de9c7e1"
}
---
使用可能な残り容量は現在のワークスペースとオーナーのアカウントの両方に制限されます。明示的なワークスペース上限は最大値であり、容量の予約ではないため、他のワークスペースが共有アカウントの利用枠を消費する場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" alt="アカウントメニューの合計、ワークスペースの使用量と上限、オーナー全体の差し引き、許容量の余裕を考慮した小さい方の結果を示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ダッシュボードのストレージはワークスペース単位です。アカウント合計はアカウントメニューにあり、一時的な許容量により表示上の空きがアップロード時の実際の容量を上回ることがあります。<a class="workflow-map-full" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- ワークスペースが利用枠を確認しているアカウントの所有であることを確認してください。共有ワークスペースは各オーナーの利用枠を消費します。
- 追加するすべてのファイルを含め、予定する転送の正確なバイト数を記録してください。
- ゴミ箱のコンテンツは完全削除が完了するまで使用量に含まれます。

## 手順

1. アカウントメニューを開き、オーナー全体の使用量と合計ストレージを記録してください。ダッシュボードの数値は現在のワークスペースだけを示します。
2. 転送先のワークスペースに切り替え、**ワークスペースの設定 → 上限**を開いてください。
3. 現在のワークスペースの使用量と**ワークスペース全体のストレージ上限**を記録してください。上限が空欄の場合、ワークスペース固有の上限はありません。
4. 表示上のアカウント残量を`owner entitlement − usage across owned workspaces`で計算してください。
5. ワークスペースの上限がある場合、表示上の上限の残りを`cap bytes − workspace used bytes`で計算してください。1 GBを1,073,741,824バイトとして換算します。
6. 負でない残量の小さい方を予定する転送量と比較し、同時アップロードの余裕を残してください。

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="ワークスペースの使用量と空き容量を比較するための参考画面。dosyaのストレージ内訳。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ワークスペースの使用量と空き容量を比較するための参考画面。dosyaのストレージ内訳。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 他に確認する制限

上限とちょうど等しい容量は許可されますが、別の同時確定によって完了前に空き容量が消費されることがあります。ワークスペースに空きがあっても**メンバーごとのストレージ**が制限となる場合があり、最大ファイル容量、拡張子ルール、ロールと認証情報の上限は別です。

表示値は丸められ、進行中の書き込みがすでに確保した一時ストレージ許容量を含みません。アップロード時の判定ではワークスペースの許容量とオーナー全体の許容量の合計を両方差し引くため、表示上の残量が確定時に使用できる容量を上回る場合があります。サーバーは確定時に実測バイト数を一体の処理で判定します。この計算は計画の目安であり、容量の予約ではありません。

## 期待される結果

アカウントまたはワークスペースのどちらが制限になる可能性があるか特定し、表示されない許容量、同時書き込み、その他のポリシーの余裕を見込みながら予定バイト数が収まるか見積もれます。

## トラブルシューティング

**上限からの計算より空き容量が少なくなります。** 所有する別のワークスペースが共有アカウントの利用枠を消費しています。

**合計の残量があるのにアップロードが拒否されます。** **メンバーごとのストレージ**、ファイル容量のポリシー、ロールの制限、正確な容量枠エラーを確認してください。

**計算中に値が変わりました。** 両方の画面を更新して再計算してください。表示を確認しても容量は予約されません。

**画面に表示された空きより少ないバイト数でも拒否されます。** 進行中の操作が、表示された使用量の合計に含まれないワークスペースまたはオーナーの許容量を保持している可能性があります。完了を待ってから再計算してください。

## 関連ガイド

- [ストレージの割り当てを確認する](/workspaces/storage-allocation)
- [ストレージ使用量を理解する](/uploading/storage-usage)
