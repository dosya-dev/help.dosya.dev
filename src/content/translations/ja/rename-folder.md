---
{
  "articleId": "hc-rename-folder",
  "locale": "ja",
  "revision": 1,
  "title": "内容を失わずにフォルダー名を変更する",
  "summary": "名前の制限を確認し、同階層の名前の重複や権限の問題に対処して、内容を移動や再アップロードせずにdosyaのフォルダー名を変更します。",
  "category": "files",
  "articleSlug": "rename-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/mobile/src/files/mutations.ts、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/api/src/pages/api/folders/[id]/rename.ts、packages/shared/src/validation/policy.tsおよび名前変更の競合テストと照らしてローカルで確認しました。このドキュメントの更新時に本番環境の動作はテストしていません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "フォルダー名の変更",
    "フォルダー管理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "47f2ec9de66b02a2d2d2779163851f64e174d1844004d321e8529a5292b7c4da"
}
---
名前を変更すると、既存の親の下にある1つのフォルダーの名前が変わります。フォルダーID、子孫、保存されたファイルのバイトデータ、ワークスペースの使用量は変わりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-folder-workflow-map-2026-10-14.webp" alt="親と子の階層を変えずにフォルダー名を変更するdosyaの名前変更ダイアログ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>名前を変更すると、同じフォルダーの行に新しい名前が書き込まれ、親のパスベースの一覧が更新されます。<a class="workflow-map-full" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 現在のロールには`rename_folders`が必要です。その権限がない場合、Web、モバイル、デスクトップでは**名前を変更**が表示されません。
- フォルダー名は前後の空白を除いて1〜100文字の単一のパスセグメントです。`/`、`\`、制御文字、`.`、`..`は使えません。
- 現在の親の下に、指定する名前の有効な同階層フォルダーがないか確認してください。サーバーは重複を拒否し、フォルダーを統合しません。
- ロックされたWordPressバックアップ内のフォルダーや、保護されたバックアップとの関連を含むフォルダーは、バックアップのロックが許可するまで名前を変更できません。

## 手順

1. フォルダーのコンテキストメニューまたは操作メニューを開き、**名前を変更**を選択します。
2. **名前を変更**ダイアログでフォルダー名を変更します。階層を含むパスは入力しないでください。親を変更するには**移動先…**を使います。
3. **名前を変更**またはEnterを押します。
4. **名前を変更しました**または**The folder has been renamed**が表示されるまで待ちます。
5. 現在の親を更新し、名前を変更したフォルダーを開きます。
6. パンくずリストと内部のファイルを1件確認し、子階層が引き続き利用できることを確認します。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="名前を変更したフォルダーが同じ親の下に表示されたdosyaのフォルダー階層。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>名前を変更した項目は同じ階層に残り、同期とプロトコルクライアントではパスセグメントだけが変わります。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

同じフォルダーIDが同じ親の下に新しい名前で表示されます。子フォルダーとファイルは書き換えられません。IDに基づく共有は引き続き同じフォルダーを参照しますが、古いパスを使うWebDAV、S3、デスクトップ同期、ローカルのブックマークは新しいパスに更新する必要があります。

## トラブルシューティング

- **「Name is required.」** 空白以外の文字を1文字以上入力してください。
- **「Name too long (max 100).」** フォルダー名を短くしてください。文字数の上限は前後の空白を除いて数えます。
- **「Name contains invalid characters.」** 区切り文字や制御文字を取り除き、名前全体が`.`または`..`にならないようにしてください。
- **「A folder with this name already exists in this folder.」** 同じ階層で重複しない名前を選んでください。リクエストが拒否されても元の名前と内容は変わりません。
- **「You don’t have permission to rename folders.」** ワークスペースの管理者に`rename_folders`を依頼してください。
- **別のデバイスに古い名前が残る場合** フォルダーを更新するか、そのクライアントの次の同期スナップショットを待ってください。古い一覧が表示されている間に2つ目のフォルダーを作成しないでください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルの移動と名前の変更](/files/move-and-rename)
