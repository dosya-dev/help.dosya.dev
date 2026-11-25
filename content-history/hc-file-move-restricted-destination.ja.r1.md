---
{
  "articleId": "hc-file-move-restricted-destination",
  "locale": "ja",
  "revision": 1,
  "title": "アクセスが制限されたフォルダーに移動する前に確認する",
  "summary": "アップロード権限、アクセス範囲、移動先の表示状態、ロック、バックアップ保護、名前の競合を確認して、ファイルを移動できない原因を調べます。",
  "category": "files",
  "articleSlug": "file-move-restricted-destination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/pages/api/files/[id]/move.ts、apps/api/src/lib/repo/file-move.ts、apps/web/src/pages/files.tsxと照合しました。本番環境の権限は変更していません。",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "ファイル移動 制限された移動先",
    "ファイルの移動とコピーの保護",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "56034ee2efadb9c7022f6e1dd04940a1a72279f369b6927edb2deb7743e7fbcc"
}
---
移動先がフォルダー選択画面に表示されても、サーバーの最終的な権限チェックで拒否される場合があります。ワークスペースへのアクセス範囲の拡大を依頼する前に、原因となるルールを特定してください。

<figure class="help-screenshot"><a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp" alt="移動先の選択画面を開き、ロールとアクセスルールを確認し、許可された移動先を試して一覧を更新する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この手順図は、制限された移動先に移動する前の権限確認を示しています。<a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**必要な権限。** ファイルの移動には`upload_files`が必要です。この権限がない場合、通常、Webページでは**移動先…**が非表示になりますが、直接リクエストすると`You don't have permission to move files`が返されることがあります。

## 手順

1. 移動元が表示され、ロックされていないことを確認してください。ファイル自体がロックされている場合は`This file is locked and cannot be moved`、上位フォルダーがロックされている場合は`This file is inside a locked folder. Unlock the folder to move it.`が返されます。
2. **移動先…**を開き、同じワークスペース内の移動先を選択してください。選択画面に表示されていることを最終的な許可と見なさないでください。
3. フォルダーへのアクセスが制限されたメンバーの場合、移動元と移動先の両方が制限の起点フォルダー内にあることを確認してください。APIは`This file is outside the folder you're confined to`または`You cannot move a file outside the folder you're confined to`を返すことがあります。
4. 移動先が存在し、表示可能で、ロックされていないことを確認してください。APIの応答には`Target folder not found`や`Target folder is locked`があります。
5. 同名のファイルがないか確認してください。競合すると`A file with this name already exists in the target folder`が返され、dosyaは上書きしません。
6. 許可された移動先で再試行し、同じファイルIDが移動先に表示され、移動元のフォルダーから消えたことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Root、Projects、Brand assets、Client contractsとCancel、Moveが表示された英語の移動先フォルダー選択画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>スクリーンショットには移動先候補のツリーが表示されています。選択後もAPIはアクセス範囲、表示状態、ロックのルールを適用します。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**保護されたバックアップフォルダー。** バックアップ保護が有効な間は、稼働中のWordPressバックアップを移動元にも移動先にもできません。保護を回避しようとせず、通常のワークスペースフォルダーを選ぶか、バックアップでサポートされているライフサイクルに従ってください。

**拒否された場合。** 移動が拒否されても、フォルダー参照、ファイルのデータ、バージョン、ストレージ割り当ては変わりません。現在のWeb通知は**移動できませんでした。 — ファイルを移動できませんでした。**です。APIの詳細メッセージが表示されない場合も、ロール、アクセス範囲、ロック、移動先、名前の競合を確認してください。

**問い合わせ。** ファイルID、移動元フォルダーID、希望する移動先のID、現在のワークスペース、取得できる場合はAPIの正確な応答を伝えてください。ロックの認証情報や復旧用の秘密情報は共有しないでください。

## 期待される結果

許可された移動先に既存のファイルIDが表示され、元のフォルダーには表示されなくなります。リクエストが拒否された場合、部分的なコピーは作成されず、ファイルは元のパスに残ります。

## 関連ガイド

- [移動の権限とファイルの保存場所の動作を確認する](/files/move-and-rename)
- [2つ目のオブジェクトが必要な場合にコピーを使う](/files/copy-file)
