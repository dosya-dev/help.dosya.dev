---
{
  "articleId": "hc-upload-destination-locked",
  "locale": "ja",
  "revision": 1,
  "title": "保存先の問題でできないアップロードを再開する",
  "summary": "保存先のロックとロールの制限を確認し、書き込み可能なフォルダーを選んで対象のアップロードを再開します。",
  "category": "uploading",
  "articleSlug": "upload-destination-locked",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/upload/open.ts、apps/api/src/lib/upload/init-gates.ts、apps/api/src/lib/download-guard.ts、apps/api/src/lib/folder-lock-write-gate.unit.test.ts、apps/api/src/pages/api/folders/[id]/unlock.ts、apps/web/src/pages/uploads.tsx、apps/web/src/lib/upload-runner.ts、apps/web/src/api/error-copy.tsと対象を絞ったローカルテストに照らしてソースを確認しました。付属の手順図は架空のファイル情報を使い、ソースで確認したロックの復旧手順を示しています。",
  "related": [
    "hc-failed-upload",
    "hc-lock-folder",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "アップロード 保存先 ロック",
    "アップロード 権限 拒否",
    "書き込み可能なクラウドフォルダー",
    "フォルダー アクセス アップロード",
    "dosya クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e1283a017d6b748f490fdae56f8f2b42c30aad4022e50099539bb1010aa2a96"
}
---
保存先フォルダーまたはその上位フォルダーに**完全ロック**があると、その内部にアップロードでコンテンツを追加できません。Webアプリはサーバーの`folder_locked`コードを**このフォルダーはロック中です。開くにはパスワードを入力してください。**と表示します。**閲覧のみ**ロックはダウンロードを制御し、それ自体は新しいアップロードをブロックしません。

失敗した行には、作成時に選んだワークスペースとフォルダーが保持されます。**再試行**は同じ保存先に送信します。**アップロードのオプション → フォルダー**の変更はその後に追加するファイルに適用されます。元のパスのロックを解除するか、別の書き込み可能なフォルダー用に新しい行を作るか決めてください。

## 始める前に

- このブラウザタブで元のファイルを使用できる状態にしてください。再読み込み後は元のファイルを再選択するまで失敗した行を再試行できません。
- 現在のワークスペースを確認し、アップロードリストを展開するか**アップロード → アップロードキュー**を開いてください。
- アクセスを変更する前に行のメッセージ全体を読んでください。**Destination folder not found**、**This folder is outside the folder you're confined to**、ロール権限のエラーはそれぞれ対処方法が異なります。

## 手順：保存先が原因でブロックされたアップロードを修復する

1. 失敗したファイル名を見つけ、その行に表示された保存先を記録してください。エラーを記録するまで行を削除しないでください。
2. **ファイル**を開き、そのフォルダーに移動してください。上位フォルダーが完全にロックされている場合、フォルダーページにパスワード欄と**ロック解除**が表示されます。この方法で付与されたアクセスはアカウントに対して**1時間**有効です。
3. フォルダーのパスワードを入力してください。他のメンバーのセッションでロックを解除しても自分のセッションでは解除されません。有効期限が切れたアクセスは更新が必要です。
4. タブに元のファイルのデータが残っている間に既存のアップロード行に戻り、**再試行**を選択してください。ロックを解除できれば、その行は元の保存先を維持します。
5. その場所のロックを解除すべきでない場合は、**アップロード**を開き、**アップロードのオプション → フォルダー**で許可された保存先を選び、元のファイルを再選択してください。別のキュー行が作成されます。
6. **完了**になるまで待ち、**ファイルで開く**を選択して、最終的なフォルダー、ファイル名、サイズを確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" alt="ロックされた保存先によりブロックされたアップロードを復旧する4段階の図。アップロードできなかった保存先フォルダーを記録し、保護された上位フォルダーのロックを解除するか別の書き込み可能な保存先を選び、再試行して完了したファイルを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>対象のフォルダーを記録し、保護された上位フォルダーのロックを解除するか書き込み可能な保存先を選んでから、ファイル画面でアップロードが完了したファイルを確認してください。<a class="workflow-map-full" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**注意。**新しい保存先に同じファイル名がすでに存在する場合があります。dosyaは同名のアップロードを別のバージョンとして扱うことがあるため、代わりの行を開始する前に保存先を確認してください。

## 期待される結果

対象の行が**完了**になり、ファイルがアカウントで書き込み可能なフォルダーに保存されます。保存された結果を確認した後、もう一方の失敗した行をリストから削除できます。キューの履歴を削除してもクラウドファイルは削除されません。

## 制限と重要な詳細

- フォルダーの完全ロックは、ロックされていない子フォルダーを含む配下全体へのアクセスを制限します。該当する上位フォルダーのロックを自分のアカウントで解除すると、1時間のアクセス許可が切れるまでアップロードできます。
- 存在しないフォルダーや非表示のフォルダーには意図的に**Destination folder not found**が返されます。隠れたフォルダーの存在を推測せず、管理者にパスを確認してください。
- フォルダーに制限されたメンバーは、割り当てられたルート内にのみアップロードできます。拒否時の表示は**This folder is outside the folder you're confined to**です。
- アップロードページを開くには**アップロードへのアクセス**が必要です。ファイルを送信するには**ファイルをアップロード**が必要です。後者の権限がない場合、ページに**現在のロールではファイルをアップロードできません。**が表示されます。
- ロックの変更にはロールのロック権限が必要です。パスワードだけを知っているメンバーは、設定されたロックを外さず一時的にフォルダーのロックを解除できます。

## トラブルシューティング

**フォルダーは開くが、再試行するとロック中と表示される。**アップロード行に紐づくアカウントで上位フォルダーのロックを解除したか確認してください。複数の上位フォルダーが保護されている場合は、再試行前に必要な各フォルダーを開いてください。

**再試行しても同じ保存先エラーが表示される。**行は元のフォルダーを参照したままです。行を削除し、**アップロードのオプション**で書き込み可能な保存先を選び、元のファイルを新しいアップロードとして追加してください。

**更新後も行が残り、再試行が無効になっている。**ブラウザにはローカルのデータが残っていません。行が**中断**の場合は**再開**を使用し、ファイル名とバイト単位のサイズが一致するファイルを再選択してください。それ以外の場合は行を削除して新しく作成してください。

**Destination folder not foundというエラーが表示される。**フォルダーが削除されたか、ロールから非表示になったか、アクセスできなくなっています。再試行しても参照は修復されないため、表示されるフォルダーを選択してください。

**ロールにアップロード権限がないと表示される。**ロールの管理者に**ファイルをアップロード**を依頼してください。ロックされていないフォルダーに移動してもワークスペースの権限は回避できません。

## 関連ガイド

- [アップロードの失敗を解決する](/troubleshooting/failed-upload)
- [パスワードでフォルダーをロックする](/files/lock-folder)
- [ワークスペースのメンバーを1つのフォルダーに制限する](/workspaces/folder-access)
