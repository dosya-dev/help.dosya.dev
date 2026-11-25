---
{
  "articleId": "hc-desktop-sync-workspace-quota",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースのストレージがいっぱいになったときにデスクトップ同期を復旧する",
  "summary": "アカウント、ワークスペース、メンバーのどのストレージ上限に達したかを特定し、容量を空けるか増やして、停止したデスクトップアップロードの完了を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-workspace-quota",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/sync/remote-client.ts、apps/api/src/lib/quota.ts、apps/api/src/lib/upload/measured-quota.ts、apps/desktop/src/renderer/pages/DashboardPage.tsx、apps/desktop/src/renderer/pages/WorkspaceDashboardPage.tsx、apps/desktop/src/renderer/pages/SettingsPage.tsx、apps/desktop/src/renderer/pages/FileBrowserPage.tsxのコードをローカルで確認しました。本番環境のストレージ上限は変更していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "デスクトップ同期 ワークスペース容量上限",
    "デスクトップ同期の失敗の詳細",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fee4bad464ae7e9c258c92cafe72fd0ec2301178699a3ef96472b5271139da3"
}
---
デスクトップからのアップロードは、アカウントオーナーのプラン、ワークスペースのストレージ上限、またはメンバーごとの上限によって停止する場合があります。サーバーのメッセージで、どの容量を変更する必要があるか分かります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" alt="容量上限で停止したアップロードの4段階の手順図。上限のメッセージをコピーし、容量がいっぱいの範囲を特定し、必要なら確認済みのゴミ箱の項目を完全に削除して、クラウドファイルを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ペアの**再試行**を使う前に、表示されたアカウント、ワークスペース、メンバーの上限を解消し、対象のアップロードのパスと容量を確認します。<a class="workflow-map-full" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

**同期**で失敗した項目を開き、メッセージ全体を控えてください。よくあるメッセージは次のとおりです。

表示されるメッセージの例：

- **You've used {used} of {limit} across all your workspaces. Empty the trash to free up space, or upgrade...**
- **This workspace has a {capGb} GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.**
- **You've reached your {N} GB per-member storage limit**
- **Another upload just filled the remaining space - try again.**

ワークスペースとアカウントのストレージ画面には、使用量、空き容量、上限が表示されます。ゴミ箱の項目は完全に削除するまで容量を消費します。

## 手順

1. デスクトップの問題の行から、失敗したファイルのパス、バイト単位の容量、容量上限のメッセージ全体をコピーします。
2. 表示されたアカウントまたはワークスペースのストレージ使用量を開き、オーナーのプラン、ワークスペースの上限、メンバーの割り当てのどれがいっぱいか確認します。
3. **完全に削除**は元に戻せないことを理解したうえで、不要と確認したゴミ箱の項目だけを完全に削除します。
4. さらに容量が必要な場合は、ワークスペースのオーナーまたは管理者に該当するワークスペースかメンバーの設定の上限引き上げを依頼するか、アカウントオーナーにプランのアップグレードを依頼します。
5. 同期に戻り、一覧のすべてのエラーが再実行可能になってからペアの**再試行**を使います。失敗したファイルの一覧が残っていない場合にのみ**今すぐ同期**を使います。
6. アップロードしたファイルが想定どおりの容量でクラウドのパスに表示され、容量上限のエラーが問題から消えたことを確認します。

容量の測定から確定までの間に別のアップロードが残り容量を使い切ることがあります。そのファイルを再試行する前に現在の使用量を確認してください。

## 期待される結果

該当する上限内に十分な容量ができると、待機中のアップロードが完了し、デスクトップの問題が消えます。クラウド上のオブジェクトで最終的なパスと容量を確認できます。

設定を変更できるのがオーナーか管理者だけの場合は、メンバーは正確なメッセージと必要なファイル容量を伝えてください。**再試行**を繰り返してもストレージは増えません。

## 関連ガイド

- [同期の問題を診断する](/desktop/sync-issues)
- [競合を解決する](/desktop/sync-conflicts)
