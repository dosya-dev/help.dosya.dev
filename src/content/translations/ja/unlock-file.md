---
{
  "articleId": "hc-unlock-file",
  "locale": "ja",
  "revision": 1,
  "title": "保護されたファイルのロックを解除する",
  "summary": "現在のパスワードでロックされたクラウドファイルを開き、5回の試行によるロックに対処して、個人に与えられる1時間のアクセス許可を理解します。",
  "category": "files",
  "articleSlug": "unlock-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/file-detail-panel.tsx、apps/api/src/pages/api/files/[id]/unlock.ts、apps/api/src/lib/rate-limit.ts、apps/api/src/lib/unlock-throttle.ts、apps/api/src/lib/repo/repo-d1/files.ts、apps/api/src/lib/download-guard.ts、apps/api/src/pages/api/files/[id]/lock.tsの実装を確認しました。正確な入力画面とエラー、アイソレートごとの900秒間5リクエストの制限、5回目の失敗による永続カウンターの900秒のロック、ユーザーごとの3,600秒のトークン、以前のトークンの置き換え、非表示とフォルダー範囲の制御、一時的なアクセスとロック設定の解除の違いを確認しました。ローカルの実装確認のみで、本番環境の認証情報は入力していません。",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "ファイル ロック解除",
    "ファイルとフォルダーの保護",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "b51f124f9ded1a9261e0b30cde5ddf78a0913bfe639e9dcd7cdcb49796fee5cf"
}
---
パスワードで保護されたファイルを開くと、自分のアカウントに一時的なアクセスが付与されます。ファイルに保存されたロックの削除や緩和は行われません。また、ファイルが表示可能で、割り当てられたフォルダーの範囲内にあり、ワークスペースのメンバーシップで許可されている必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unlock-file-workflow-map-2026-10-14.webp" alt="ロックされた行を開き、パスワードを入力し、エラー状態と1時間の個人用アクセストークンを確認するファイル解除の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>目的のファイルを開き、現在のパスワードを1回送信して、一時的な許可でビューアーまたは詳細パネルが表示されることを確認してください。<a class="workflow-map-full" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. **ファイル**でファイルを探し、行、名前、またはビューアーの操作をクリックしてください。**パスワード**保護のファイルでは、プレビューや詳細を表示せずに**ファイルはロック中**ダイアログが開きます。
2. 「『_filename_』にアクセスするには、パスワードを入力してください。」に表示されるファイル名を確認してください。別のフォルダーにある似た名前のファイルに有効な秘密情報を送信することを防ぎます。
3. **パスワードを入力**に現在の認証情報を入力し、**ロック解除**を選択します。空または空白のみのAPIリクエストは`Password is required`として拒否されます。
4. 成功したら最初に要求した表示に進みます。dosyaはユーザーとファイルごとに3,600秒間有効なトークンを発行し、同じアカウントとファイルの古いトークンを置き換えます。
5. 重要な操作の前に権限を再確認してください。一時的な解除はパスワードの制御を通過させますが、ダウンロード、編集、共有、移動、削除にはそれぞれのロール、ロックモード、親フォルダーのルールが引き続き適用されます。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="PasswordによるアクセスとUnlocked、View onlyのファイルモードを区別したdosyaの保護ダイアログ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>一時的なパスワードアクセスではファイルは**Password**モードのままです。保護を外すには別のロック設定操作で**Unlocked**を選択する必要があります。<a href="/screenshots/file-lock-modes-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

Webクライアントは現在のファイルページのセッション中、発行されたトークンを記憶します。再読み込みや新しいブラウザセッションでは、サーバー側の一時間が過ぎる前でもクライアントがトークン文字列を失うため、再び入力を求められることがあります。期限切れ後も次の保護されたリクエストでは再入力が必要です。他のメンバーに自分の許可が与えられることはありません。

誤った入力では`Incorrect password`が返され、入力欄が消去されます。保存されたファイルの状態を確認する前に、1つのWorkerアイソレートは同じファイルとIPについて900秒間に最大5リクエストを受け付けます。このローカル制限はHTTP 429と`Retry-After`ヘッダーを伴う`Too many requests`を返しますが、カウンターは他のアイソレートと共有されません。

誤ったパスワードは、IPアドレスや経過時間をまたいでファイルごとの永続カウンターを別途増加させます。5回目の誤入力では`Incorrect password`を返しつつ900秒のロックを設定します。その後この確認に到達したリクエストには`Too many attempts, try again later.`が返されます。正しいパスワード、パスワードの置き換え、またはロックの解除によって保存されたカウンターはリセットされます。

`This file is not locked with a password`は送信前に現在のモードが変わったことを意味します。`File not found`は非表示のファイルやフォルダーに制限されたメンバーの範囲外の項目を保護する場合にも返されます。`Access denied`はワークスペースのメンバーシップがないことを示します。接続に失敗すると**サーバーに接続できません。接続を確認して、もう一度お試しください。**が表示され、入力値は残るため接続回復後に再試行できます。

行のメニューの**ロック解除**と、このアクセス用の入力画面を混同しないでください。**ファイルをロック**権限を持つ人はこのメニューからロック設定を開き、既存のパスワードを求められずに**ロックを外す**を選択できます。モードの解除はすべてのメンバーに影響し、共有と同期の制御が再評価されます。パスワードの入力は要求したメンバーの一時的なセッションにのみ影響します。

## 期待される結果

要求したファイルの表示が自分のアカウントで開き、元のモードは**パスワード**のままで、他のメンバーには引き続きロックが表示されます。1時間後またはクライアントがトークンを失ったときのうち、保護されたリクエストが先に認証されなくなる時点でアクセスが終了します。

## 関連ガイド

- [ファイルをロック・非表示にする](/files/lock-and-hide)
- [ワークスペースのポリシー](/workspaces/policies)
