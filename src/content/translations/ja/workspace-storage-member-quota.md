---
{
  "articleId": "hc-workspace-storage-member-quota",
  "locale": "ja",
  "revision": 1,
  "title": "メンバーのアップロードが容量上限に達した場合",
  "summary": "アップロードしたメンバーごとのストレージ拒否を調べ、ワークスペースとアカウントの容量と比較して、再試行前に適切な上限の空きを作るか上限を引き上げます。",
  "category": "workspaces",
  "articleSlug": "workspace-storage-member-quota",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/settings.tsx、apps/api/src/lib/quota.ts、apps/api/src/lib/upload/measured-quota.ts、apps/api/src/lib/upload/init-gates.ts、apps/api/src/lib/repo/repo-d1/gates.ts、apps/api/src/lib/workspace-do/repo/gates.ts、apps/api/src/lib/files/purge.tsをローカルで確認しました。本番環境のアップロードは再試行していません。",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "ワークスペース メンバー ストレージ上限",
    "ワークスペース ストレージ制御",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "3ba92472ac6c45b6fc2408a92be80048a9dc6b0edc0ed7a3ae07e2a579a317de"
}
---
**メンバーごとのストレージ**は各アップロード者に計上されたバイト数を測定し、ワークスペースに空きがあってもその人のアップロードを拒否できます。ワークスペース全体の上限とは独立しています。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" alt="ワークスペース全体のルール、ゴミ箱への移動による有効な使用量の即時減少、完全削除時の広い範囲の計算、再試行を示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ゴミ箱への移動でアップロード者ごとの有効な合計は直ちに減ります。ワークスペースとアカウントのストレージには、元に戻せない完全削除まで計上され続けます。<a class="workflow-map-full" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- ファイル容量、現在のワークスペース、アップロード者のアカウント、完全なエラーメッセージを記録してください。
- 設定を編集する人には**設定へのアクセス**と**メンバーあたりのストレージを変更**が必要です。
- ファイルをゴミ箱に移すと有効なメンバーごとの合計から除外されますが、ワークスペースとアカウントには完全削除まで計上されます。完全削除は元に戻せません。

## 手順

1. ワークスペースやアカウントのメッセージではなく、**You’ve reached your _N_ GB per-member storage limit**がアップロード時に表示されていることを確認します。
2. **ワークスペースの設定 → 上限**を開き、**メンバーごとのストレージ**と**ワークスペース全体のストレージ上限**を確認します。
3. メンバーに計上されたバイト数と新しいファイルの合計を、1 GB = 1,073,741,824バイトとしてメンバーごとの上限と比較します。
4. そのアップロード者に計上された不要なファイルをゴミ箱に移して合計を減らすか、許可される範囲でメンバーごとの値を引き上げて保存します。
5. 有効な行または保存した上限の更新後に再試行します。ワークスペースまたはアカウントのストレージ上限にも空きが必要な場合にのみ、ゴミ箱を完全削除してください。
6. 失敗したアップロードを1回再試行し、ワークスペースオーナーの残り容量を超えずに完了することを確認します。

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="メンバーのアップロードが容量上限に達した場合の参考画面。ワークスペースの使用量と空き容量を表示するdosyaストレージの内訳。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>メンバーのアップロードが容量上限に達した場合の参考画面。ワークスペースの使用量と空き容量を表示するdosyaストレージの内訳。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 上限の相互作用

メンバーごとの値を引き上げてもオーナーのプランのストレージ上限を超えることはできず、ワークスペース全体の上限も回避できません。アップロードは認証情報、ロール、ファイル、メンバー、ワークスペース、アカウントの各制限を満たす必要があります。

最後の実測バイト数の予約は一体の処理として行われるため、同時の2つの書き込みが同じ残りのワークスペース容量を両方とも確保することはありません。再試行が成功すると確定したバイト数だけワークスペースの使用量が増えます。

## 期待される結果

有効な使用量と新しいファイルの合計がメンバーごとのルールに収まり、より広い両方のストレージ上限も満たされると、管理された再試行が成功します。ゴミ箱への移動でメンバーの制限を解消できても、より広い上限の計上は完全削除まで変わりません。

## トラブルシューティング

**同じメンバーのメッセージが残ります。** ゴミ箱に移したファイルがそのメンバーによるアップロードで、有効な状態でなくなったことを確認してください。別の人のファイルではそのメンバーの計上量は減りません。

**エラーがワークスペースまたはアカウントの上限に変わりました。** メンバー上限は解消されましたが、ゴミ箱はより広い合計に引き続き計上されています。不要な内容を完全削除するか、該当する上限を引き上げてください。

**1つのクライアントだけで失敗します。** その経路の認証情報固有の最大ファイル容量とロールの使用量上限を確認してください。

## 関連ガイド

- [ストレージの割り当てを確認する](/workspaces/storage-allocation)
- [ストレージ使用量を理解する](/uploading/storage-usage)
