---
{
  "articleId": "hc-lock-folder",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーをパスワードでロックする",
  "summary": "8文字のフォルダーパスワードを設定し、継承されるアクセス制限を理解して、シークレットを共有せずに1時間の個人用ロック解除を確認します。",
  "category": "files",
  "articleSlug": "lock-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/lock-modal.tsx、apps/web/src/lib/lock-mode.ts、apps/web/src/pages/files.tsx、apps/web/src/components/folder-locked-panel.tsx、apps/api/src/pages/api/folders/[id]/lock.ts、apps/api/src/pages/api/folders/[id]/unlock.ts、apps/api/src/lib/rate-limit.ts、apps/api/src/lib/unlock-throttle.ts、apps/api/src/lib/repo/repo-d1/folders.ts、apps/api/src/lib/download-guard.ts、apps/api/src/lib/folder-lock-gate.unit.test.ts、apps/api/src/lib/folder-lock-write-gate.unit.test.tsの実装を確認しました。ラベル、前後の空白を除いた8文字以上の条件、lock_files権限、アイソレートごとと永続的な別々の回数制限、継承される完全ロックの動作、1時間の閲覧者トークン、共有と同期への影響を確認しました。ローカルの実装と関連テストのみを確認し、本番環境のフォルダーはロックしていません。",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "フォルダーをロック",
    "ファイルとフォルダーの保護",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ddf1a0899ca82d02e91934f0d25ea591ad780cc07c2b95cfaf63cc53fabccb6"
}
---
フォルダーパスワードは、その祖先のロックを解除していないメンバーからフォルダーと子孫を保護します。ワークスペースのメンバーシップ、ロールの権限、フォルダーのアクセス範囲、非表示のルールと併せて動作します。パスワードを知っていてもメンバーシップは作成されず、不足するロールの権限も追加されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lock-folder-workflow-map-2026-10-14.webp" alt="dosyaでLockメニュー、Passwordモード、8文字の最小条件、メンバーの1時間のロック解除を示すフォルダーパスワードの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>確認済みのフォルダーに**Password**を適用し、この境界を頼る前に、ブロックされた状態とメンバー固有の1時間のロック解除の両方を確認してください。<a class="workflow-map-full" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**で対象フォルダーを右クリックし、**ロック**を選択してください。一覧にロールがロック可能と報告される場合にのみメニューを使用できます。APIには**ファイルをロック**が必要で、なければ`You don't have permission to lock folders`が返されます。
2. **フォルダーをロック**でフォルダーの表示を確認してください。名前、ファイル数、判明している合計容量が表示されます。すでにロックがある場合は**現在パスワードでロック中**または設定したメンバーと相対時刻が表示されることがあります。
3. **パスワード**を選択してください。フォルダーはパスワードでのみ開け、ロック中は追加できず、内容への共有リンクは機能しなくなり、ロック解除は1時間続くという説明が表示されます。
4. 前後の空白を取り除いた後に8文字以上となるパスワードを入力してください。途中の空白は最小文字数に含まれます。クライアントには**8文字以上を使用してください。**と表示され、サーバーは前後の空白を除いた値が短すぎる場合に`Password must be at least 8 characters`を返します。
5. 承認されたパスワードマネージャーにシークレットを保存し、**パスワードでロック**を選択してください。成功すると**パスワードでロック中**と表示され、フォルダーを開くにはパスワードが必要になったことが示されます。
6. フォルダーを離れて開き直してください。ページには**「_Folder_」はロック中**または**このフォルダーはロック中です。**、**フォルダーのパスワード**欄、**ロック解除**、**戻る**が表示されます。
7. 正しいパスワードを入力してください。そのメンバーには3,600秒間有効な個人アクセストークンが付与されます。別のメンバーでも個別に確認してください。他の人のトークンではそのメンバーのフォルダーは開けません。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Unlocked、View only、Passwordの選択肢とパスワード入力操作を示すdosyaのLock folderダイアログ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>同じダイアログには、閲覧とプレビューを許可しダウンロードをブロックする**View only**と、ロックを解除する**Unlocked**もあります。<a href="/screenshots/file-lock-modes-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

フォルダーの完全ロックはすべての入れ子のサブフォルダーに伝わります。閲覧者がロックされた祖先を解除するまで、通常のファイルの読み取り、メタデータ操作、移動、削除、階層内への新規コンテンツ追加は制限されます。現在の同期スナップショットはパスワードロックと閲覧のみの階層の両方を除外します。公開共有の作成と既存の共有アクセスはメンバーの個人用ロック解除トークンを借用しないため、祖先がパスワードでロックされている間、保護された子孫へのリンクはブロックされたままです。

すでに**ファイルをロック**を持つメンバーがロックダイアログでフォルダーの保護を変更する際、パスワードは不要です。既存のパスワードロックで**パスワード**を選び直すには**新しいパスワード**と**パスワードを更新**が必要です。新しい値が古い値を置き換えます。**ロックを外す**は保存されたモードを**ロック解除済み**に変更し、一時的なアクセスのためにパスワードを入力する操作とは異なります。

ロック解除エンドポイントはまず、同じフォルダーとIPについて900秒間に5リクエストというアイソレートごとの制限を適用します。この軽量な層はHTTP 429と`Retry-After`ヘッダー付きで`Too many requests`を返す場合があります。カウンターはWorkerアイソレート間で共有されないため、以下の永続的なロックとは別です。

誤ったパスワードは、試行の間隔やIPアドレスに関係なく、フォルダーに保存された失敗回数も増やします。5回目の誤入力で900秒のロックが設定されますが、その5回目のレスポンスはまだ`Incorrect password`です。その後のリクエストが保存済みの確認に到達すると`Too many attempts, try again later.`が返されます。正しいパスワード、パスワードの置き換え、ロックの削除はこの永続的な回数をリセットします。`Folder not found`は代わりにフォルダーが割り当てられた階層の範囲外か、非表示であることを意味する場合もあります。

## 期待される結果

フォルダーは**パスワード**モードを維持し、確認されていないメンバーは階層に入れません。正しい認証情報で開けるのは要求したメンバーだけで、1時間有効です。ロックの削除や置き換えは別途明示的に行う操作です。

## 関連ガイド

- [ファイルをロック・非表示にする](/files/lock-and-hide)
- [ワークスペースのポリシー](/workspaces/policies)
