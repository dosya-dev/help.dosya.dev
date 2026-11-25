---
{
  "articleId": "hc-create-folder",
  "locale": "ja",
  "revision": 1,
  "title": "目的のワークスペースにフォルダーを作成する",
  "summary": "目的のdosyaワークスペースにフォルダーまたは複数階層のパスを作成します。名前の上限を守り、ロック中、非表示、アクセス範囲外の場所を避けてください。",
  "category": "files",
  "articleSlug": "create-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/mobile/src/files/mutations.ts、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/api/src/pages/api/folders/index.ts、packages/shared/src/validation/policy.tsと照合してローカルで確認しました。この文書の更新時に本番環境の動作はテストしていません。2026-10-23にapps/web/src/pages/files.tsxのhandleCreateFolderを追加で確認し、成功時に最終フォルダーに自動移動せず現在の一覧を更新すること、複数階層の作成でも返された末端のIDでグループに追加することを確認しました。apps/api/src/pages/api/folders/index.tsで複数階層の作成を確認しました。記事全体の元の確認日は維持しています。本番環境での操作は行っていません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "フォルダー 作成",
    "フォルダー管理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "a53654e2124088e061e5ce60de52fbdab9087e2511b34ee4391278ecdbe667f8"
}
---
**新しいフォルダーを作成**では、フォルダーを1件作成することも、複数の階層を1回のリクエストで作成することもできます。使用中のワークスペースと現在のフォルダーによって、まだ存在しない最初の階層の作成場所が決まります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/create-folder-workflow-map-2026-10-14.webp" alt="現在のパンくずの下にProjects、Q2、Designsの階層パスを入力したdosyaの新規フォルダーダイアログ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>作成欄はスラッシュで区切られた文字列をパスとして扱い、まだ存在しない階層だけを追加します。<a class="workflow-map-full" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 目的のワークスペースを選び、親フォルダーを開いてください。アクセス範囲がフォルダーに制限されたメンバーが最上位で作成すると、割り当てられた起点にリダイレクトされます。
- ロールに`create_folders`が必要です。権限がない場合、Web版とモバイル版では**新規フォルダー**が非表示になり、APIは**You don’t have permission to create folders**を返します。
- 入力するパス全体の上限は500文字です。保持される各階層の名前は100文字以内で、`.`または`..`という名前や、制御文字を含む名前は使えません。区切りの間の空の部分は無視されます。
- `/`と`\`はいずれも階層の区切りとして使えます。例えば`Projects/Q2/Designs`では最大3階層のフォルダーを作成します。

## 手順

1. **ファイル**でワークスペースの切り替えとパンくずリストを確認し、**新規フォルダー**を選択してください。
2. **新しいフォルダーを作成**に単一の名前または複数階層のパスを入力してください。Web版には**例：Brand AssetsまたはProjects/Q2/Designs**という入力例が表示されます。
3. **作成**またはEnterを押してください。dosyaは現在の親から順に確認し、すでに存在する削除されていない階層を再利用して、足りない階層を作成します。
4. **フォルダーを作成しました**と表示されるのを待ってください。グループ表示ではワークスペースの最上位から作成が始まり、別の追加処理が成功すると返された末端フォルダーがグループに追加されます。複数階層のパスでは末端が最上位から数階層下になることがあります。
5. 返された末端フォルダーを開き、パンくずリストを確認してください。複数階層のパスでは途中の各階層も確認してください。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="フォルダー作成後に親と各階層を確認するためのdosyaのフォルダー構造。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>パンくずリストとツリーでパスの最初の階層が始まる場所と、返された末端フォルダーを確認できます。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

指定した親の下に最終フォルダーが作成されます。階層をたどって開いてください。既存の階層とその内容は変わりません。新しく作られた親階層には指定したサブフォルダーが含まれ、新しく作成された末端にはまだファイルがありません。同じ完全なパスの再リクエストは`created_count: 0`で成功する場合があり、重複を作らずに既存の末端を返します。

## トラブルシューティング

- **Path too long (max 500 chars).** 区切りを含む階層パス全体を短くしてください。
- **Folder name … is too long (max 100 chars)** または **Folder name … contains invalid characters.** 実際のエラーではフォルダー名が半角の二重引用符で囲まれます。表示された階層名を修正して再送信してください。
- **Parent folder not found.** 表示されていた親が削除されたか、アクセスできなくなりました。有効なパンくずに戻り、ダイアログを開き直してください。
- **ロック解除の確認または`folder_locked`による拒否が表示されます。** 親の階層のロックを解除してください。有効なロック解除状態がなければ、完全にロックされたフォルダー内に新しい項目を作成できません。
- **フォルダーはありますがグループに表示されません。** 別のグループ追加リクエストが失敗しても、作成は成功しています。ワークスペースの最上位から作成したパスを末端までたどり、そのフォルダーをもう一度グループに追加してください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルを移動・名前変更する](/files/move-and-rename)
