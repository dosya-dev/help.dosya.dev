---
{
  "articleId": "hc-trash-file",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルを削除済みに移動する",
  "summary": "1件のファイルを削除済みに移動し、Live Photoの関連ファイルを含めるか選択します。ストレージへの影響を把握し、復元可能な削除結果を確認します。",
  "category": "files",
  "articleSlug": "trash-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/files/purge.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "ファイルをゴミ箱に移動",
    "ゴミ箱と復元",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "4301b5e2052ab8754fd82d0bda889f9dea8edbfdddd2cabbe0e8d71a5780e52c"
}
---
通常のファイルの削除は復元可能な削除です。行は通常のフォルダーから**削除済み**に移り、バイトデータは完全に削除されるまでワークスペースのストレージを使用し続けます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-file-workflow-map-2026-10-14.webp" alt="ファイルのDeleteを選び、ファイル名と任意のLive Photo関連ファイルを確認し、確定してDeletedを開くライトとダークの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>後から行う完全消去ではなく、復元可能な最初の削除を示しています。<a class="workflow-map-full" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**で目的の通常のファイルを探し、名前、フォルダー、詳細を確認してください。ロールには`delete_any_file`、またはその項目をアップロードした場合は`delete_own_files`が必要です。
2. 行またはビューアーのメニューを開き、**削除**を選択してください。ロックされたファイル、ロック解除が必要なフォルダー内のファイル、ロックされたWordPressバックアップ内のコンテンツは拒否されます。
3. **ファイルを削除しますか？**でファイル名を確認してください。項目がゴミ箱に移動し、完全に削除されるまでストレージを使用し続けることが表示されます。
4. Live Photoの静止画の場合は、**併せて削除 [video name]**の選択を維持するか決めてください。ライブラリでペアが一緒に表示される場合でも、関連する動画は別のクラウドファイルです。
5. **削除**を1回選択し、**削除しました。 — 「[name]」を削除しました。**を待ってください。リクエスト中は確認ボタンが無効になり、2回目のクリックで直前にゴミ箱に移動した項目が完全に消去されるのを防ぎます。
6. **削除済み**を開き、行を探してください。元のフォルダーには表示されなくなり、復元と完全削除が削除済み状態で利用可能な操作になります。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="ゴミ箱もストレージ使用量に含まれるという通知と削除済み項目3件を表示するdosyaの削除済み画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>削除済み画面は通常のファイル削除後の復元場所です。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**削除できない場合。** APIは`This file is locked and cannot be deleted`、`This file is inside a locked folder. Unlock the folder to delete it.`、`You don't have permission to delete this file`を返す場合があります。繰り返し確定するのではなく、該当する制限を修正してください。

## 期待される結果

選択したファイルは通常のフォルダーから消えて削除済みに表示され、復元可能なままです。復元可能な削除後もバイトデータは保持されるため、この段階でストレージ使用量は減りません。

## 関連ガイド

- [削除済みからファイルを復元する](/files/restore-deleted)
- [取り消せない完全削除を理解する](/files/permanently-delete-files)
