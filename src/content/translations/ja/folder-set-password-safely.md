---
{
  "articleId": "hc-folder-set-password-safely",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーのパスワードを安全に設定する",
  "summary": "8文字に関するルールに従ってフォルダーのパスワードを設定し、閲覧者のロック解除が1時間有効であることを確認し、配下の項目、共有、同期、再試行の動作をテストします。",
  "category": "files",
  "articleSlug": "folder-set-password-safely",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/lock-modal.tsx、apps/api/src/pages/api/folders/[id]/lock.ts、apps/api/src/pages/api/folders/[id]/unlock.ts、apps/api/src/lib/folder-lock-gate.unit.test.tsに照らしてローカルでコードを確認しました。本番環境の動作は試しておらず、この改訂は公開待ちです。2026-10-23に限定的なコード確認: apps/api/src/lib/download-guard.tsのfilesBlockedByFolderLock/folderBlocksNewContentとapps/api/src/lib/workspace-do/repo/gates.tsで、folder-lock-write-gate.unit.test.tsを含め、閲覧者ごとに有効なフォルダーのアクセス権を確認しました。ロック解除後の書き込みテストの条件を明確化しました。アクセス権はその上位フォルダーの制限を満たしますが、他のロックや権限は引き続き適用され、公開共有と同期には個人のアクセス権が継承されません。記事全体の元の確認日を維持しています。本番環境のロックは変更していません。",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "フォルダー パスワード 安全に設定",
    "フォルダーの保護とアクセスの詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "ae18c83a81e124f78067bf663d6c21457fe1a508dcc5a997b6d0466c29ed1ca2"
}
---
パスワードロックは、権限のある閲覧者がパスワードを入力するまで、フォルダーと配下の項目へのアクセスを制限します。パスワードは共有のアクセス資格情報として扱い、dosya以外の方法で伝えてください。

<figure class="help-screenshot"><a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp" alt="設定を開き、強力なパスワードを選び、テストして更新する、安全なフォルダーパスワード設定の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>画像には、承認されたパスワードの選択、保存、別のアカウントでのテスト、フォルダーの再表示までの手順が示されています。<a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp">画像を原寸大で開く</a>。</figcaption></figure>

**事前に確認するルール**

フォルダーのパスワードを設定または変更するには、ワークスペースの**Lock files**権限が必要です。パスワードは先頭と末尾の空白を取り除いた後で8文字以上にする必要があります。パスワード内の空白は文字数に含まれます。Webフォームには**Use at least 8 characters.**と表示され、APIは**Password must be at least 8 characters**を返すことがあります。

## 手順

1. 対象のフォルダーを開き、完全なパスを確認してください。アップロード、移動、共有による配信、同期のジョブが現在その階層に依存していないことを確認してください。
2. ロックダイアログを開き、**パスワード**を選択して、前後の空白を除いて8文字以上の固有のパスワードを入力してください。コメント、ファイル名、スクリーンショット、共有メッセージではなく、承認済みのパスワードマネージャーに保存してください。
3. ロックを適用してください。新規ロックでは**パスワードでロック中**、既存のパスワードの変更では**パスワードを更新しました**と表示されます。新しいパスワードは、それ以降のロック解除に直ちに適用されます。
4. 更新して、通常のメンバーとしてフォルダーを開いてください。新しいパスワードを入力し、フォルダーが開くことを確認してください。この閲覧者のロック解除はユーザーに紐づき、3,600秒間有効です。
5. ロック解除後、配下のファイル1件へのアクセスと、許可された書き込み操作を1回テストしてください。個人のフォルダーアクセス権により、その上位フォルダーの閲覧や新しいコンテンツへの制限を満たせますが、項目自体のロック、他の上位フォルダー、操作ごとの権限は引き続き適用されます。有効なアクセス権を持たないメンバーは、ロックされた階層内での閲覧と書き込みを引き続きブロックされます。共有と同期は別々にテストしてください。既存の共有リンクには個人のアクセス権が継承されず、ロックされた階層は引き続き同期から除外されます。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdfのUnlocked、View onlyと並んでPasswordを表示するdosyaのファイルロックの例。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像のファイルダイアログではPasswordを他のモードと区別しています。フォルダーのダイアログでも同じ選択肢を使い、配下の階層全体を保護します。<a href="/screenshots/file-lock-modes-2026-10-12.webp">画像を原寸大で開く</a>。</figcaption></figure>

**パスワードの入力間違いによる制限**

パスワードを5回間違えると、その後の入力が15分間ロックされます。5回目の間違いには**パスワードが正しくありません。**が返り、それ以降は**Too many attempts, try again later.**が返ります。これとは別に、アイソレートごとの制限では同じフォルダーとIPに対して900秒間に5件のリクエストが許可され、その後は`Retry-After`ヘッダーとともに**Too many requests**が返ります。繰り返し試さず、指定された時間を待ってください。

パスワードを変更してもファイルは削除されませんが、フォルダー階層へのあらゆるアクセスが中断される可能性があります。復旧を担当できるオーナーを確保してください。権限のある管理者は古いパスワードを知らなくても**ロック解除済み**を選択できるため、ロールの割り当てもセキュリティ境界の一部です。

## 期待される結果

フォルダーと配下の項目に新しいパスワードが必要になり、正しく入力した閲覧者はブラウザから1時間アクセスできます。許可されていない共有、書き込み、ダウンロード、同期による階層へのアクセスは引き続きブロックされます。

## 関連ガイド

- [フォルダーをロックする](/files/lock-folder)
- [フォルダーの制限の継承を理解する](/files/folder-restriction-inheritance)
