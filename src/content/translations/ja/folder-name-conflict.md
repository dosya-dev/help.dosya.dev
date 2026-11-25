---
{
  "articleId": "hc-folder-name-conflict",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダー名の競合を解決する",
  "summary": "作成、名前の変更、移動、復元時のフォルダー名の競合を解決します。一意の名前を選び、復元時にdosyaが自動で付ける接尾辞を確認します。",
  "category": "files",
  "articleSlug": "folder-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/pages/api/folders/index.ts、apps/api/src/pages/api/folders/[id]/rename.ts、apps/api/src/pages/api/folders/[id]/move.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/migrations/0068_folders_unique_root.sql、apps/api/src/lib/repo/repo-d1/folders.ts、apps/api/src/lib/workspace-do/schema/002_tree.ts、apps/api/src/lib/workspace-do/repo/folders.ts、apps/api/src/lib/folder-trash.tsと、それらの競合テストを基にローカルで確認しました。このドキュメントの更新では本番環境の動作をテストしていません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "フォルダー名の競合",
    "フォルダー管理",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "c45809f9d106ba61be942a9ad5bace1ae20c453e3c3f4e1a59c44ecd682cdfbb"
}
---
dosyaでは同じ親フォルダー内に同名のフォルダーを1件だけ置けます。作成、名前の変更、移動、復元では競合の処理が異なるため、適切な解決方法はメッセージが表示された操作によって変わります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" alt="作成、名前の変更、移動、削除済み項目の復元時のフォルダーの競合を示す判断図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>作成では既存のパスが再利用され、名前の変更と移動では競合が拒否され、復元では番号付きの使用可能な名前が選ばれます。<a class="workflow-map-full" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- パンくずリスト全体を比較してください。親が異なれば同じ名前を使えます。
- フォルダー名の前後の空白は除去され、100文字以下に制限されます。`.`や`..`にはできず、`/`、`\`、制御文字を含めることはできません。
- 作成フィールドには最大500文字のパスを入力できます。スラッシュとバックスラッシュはフォルダー名の一部にはならず、パスをフォルダーごとに区切ります。
- サーバー側では、同じ親を持つフォルダーをSQLiteの大文字と小文字を区別する`BINARY`比較で照合します。`Foo`と`foo`は別のフォルダー名です。競合の原因を確認する際は大文字と小文字も確認してください。

## 手順

1. 操作を特定し、対応するルールを確認してください。
   - **新しいフォルダーを作成**： 既存のパスを入力すると成功し、既存の末端フォルダーが返されます。`created_count`が0になることもあり、重複は作成されません。
   - **名前を変更**： dosyaは変更を拒否し、**A folder with this name already exists in this folder**を返します。
   - **フォルダーに移動**： dosyaは移動元を変更せず、**A folder with this name already exists in the target folder**を返します。
   - **復元**： dosyaは元の名前、次に`name (2)`、`name (3)`から`name (99)`までの順で自動的に復元します。さらに多数の名前が競合する特殊な場合はタイムスタンプの接尾辞が付きます。
2. 名前の変更または移動が拒否された場合は、移動先の親フォルダーを開き、どちらのフォルダーに目的の名前を残すか決めてください。
3. 一方のフォルダーを意味の分かる一意の名前に変更してください。名前の変更では1区間しか受け付けないため、一時的な名前にもスラッシュで区切った文字列は使わないでください。
4. 元の移動または名前の変更を再試行し、親フォルダーを更新してください。
5. 復元後は**元に戻しました。**の通知で実際の名前を確認し、その名前を使って復元された階層を探してください。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="移動先の親フォルダーでの競合を解決する前に、フォルダー名が表示されているdosyaの移動先選択画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>名前を変更する前に移動先自体を確認してください。他の場所に似た名前のフォルダーがあっても、この競合は発生しません。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

親フォルダーには、同じ名前の有効な項目が1件だけあります。拒否された名前の変更や移動では何も変更されません。作成時に既存のパスを再利用すると、既存のフォルダーと内容は保持されます。復元では階層全体が保たれ、ルートだけに同じ親の下で使われていない名前が付けられます。

## トラブルシューティング

- **同時リクエストの後、作成時にフォルダーが存在すると表示される。** まれな競合により、**A folder named “…” already exists here**が返されることがあります。更新し、目的のパスが存在する場合は再作成せずに開いてください。
- **競合の確認前に名前が拒否される。** **名前を入力してください。**、**Name too long (max 100)**、**名前に使用できない文字が含まれています。**、または問題の区間を示す作成パスの同等のメッセージに従ってください。
- **移動先の名前を変更しても移動できない。** 移動元を自身またはその子孫に移動しようとしていないことと、選択画面のフォルダー階層が更新されていることを確認してください。
- **ワークスペースのルートに復元された。** 元の親フォルダーがまだ削除されているか、存在しなくなっています。その親を復元または再作成し、復元したフォルダーをそこに移動してください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルの移動と名前の変更](/files/move-and-rename)
