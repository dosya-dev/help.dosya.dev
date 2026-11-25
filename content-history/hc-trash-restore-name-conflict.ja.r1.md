---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "ja",
  "revision": 1,
  "title": "元に戻す際の名前の競合を解決する",
  "summary": "ファイルを元に戻す際の名前の競合を解決し、フォルダーのルートに自動で付く番号と、上書きせずに復元された場所を確認します。",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/files/purge.tsと照合しました。本番環境の動作は調べておらず、このリビジョンは公開待ちです。2026-10-23の限定的なソース確認では、apps/api/src/pages/api/files/[id]/index.tsのファイルの事前確認と一意制約による代替処理、apps/api/src/pages/api/folders/[id]/index.tsのトランザクションによるサブツリーの拒否とルートの命名、および復元時の名前の競合テストを確認し、同名項目が共存できるという古い記述を修正しました。記事全体の当初の確認日を維持し、本番環境での操作は行っていません。2026-10-23の限定的なソース確認では、apps/api/src/lib/folder-trash.ts、apps/api/src/lib/workspace-do/repo/folders.ts、folder-trash.unit.test.tsで利用可能なルート名の選択を確認しました。接尾番号の確認は(1)ではなく(2)から始まるため、両方の例を修正しました。記事全体の当初の確認日を維持し、本番環境での操作は行っていません。",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "ゴミ箱 元に戻す 名前の競合",
    "削除済み項目の保持とクリーンアップ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "820fce3cfdc591cfccf171eea6a55fe5a5bff19d9d8e32016ed0f5a355a27190"
}
---
元に戻す動作は項目の種類によって異なります。ファイルの復元先に同じ名前の削除されていないファイルがある場合は`409 name_conflict`で処理が拒否されます。どちらのファイルも自動的に置き換えられたり、名前が変更されたりすることはありません。フォルダーのルートには`Photos (2)`のような使用可能な名前が付けられますが、復元するサブツリー内のファイルが競合すると、復元全体が拒否されることがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="削除済みのファイルやフォルダーを特定し、保存先を確認して元に戻し、結果の名前を確認する4段階のテーマ対応手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図はフォルダー名の自動変更とファイルを元に戻す手順の違いを示しています。<a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **削除済み**で対象がファイルかフォルダーかを確認してください。同じ名前の項目を操作する前に、日時や詳細を比較してください。
2. 元の保存先が分かる場合は確認してください。希望する名前のフォルダーがすでにある場合は、元に戻したフォルダーに次の使用可能な番号付きの名前が付けられます。
3. 対象の行で**復元**を選択してください。元に戻すエンドポイントは削除と同じロール権限を使うため、自分の項目を削除する権限またはすべての項目を削除する権限が必要です。
4. フォルダーの場合は、通知に表示された名前を確認してください。dosyaはゴミ箱の行に残っていた名前ではなく、サーバーが選んだ最終的な名前を使います。
5. ファイルを元に戻すときに名前がすでに存在すると表示されたら、削除済みファイルはゴミ箱に残し、復元先にある削除されていない項目を調べてください。競合するファイルの正体を確認してから名前を変更または移動し、もう一度元に戻してください。フォルダーを元に戻す場合も、サブツリー内のファイル名の競合が表示されることがあります。その場合は復元が失敗し、サブツリーはゴミ箱に残ります。
6. どの項目がどれかを確認してから、元に戻した項目の名前や場所を変更してください。ファイル名は最大255文字、フォルダー名は最大100文字で、フォルダー名は1つのパス区分内に収める必要があります。

**元に戻せないその他の場合。** ファイルの親フォルダーがまだゴミ箱にある場合は`This file's folder is in the trash - restore the folder first`と表示されます。別のフォルダーの一部として削除されたフォルダーは、その親のゴミ箱内のルートから元に戻す必要があります。

## 確認できる結果

フォルダーのルートは`Name (2)`のような使用可能な名前で元に戻ります。削除されていない同名ファイルとの競合は、同名の重複を作成したりデータを上書きしたりせずに報告されます。該当する項目を確認して問題を解決してから再試行し、最終的な復元先を確認してください。

## 関連ガイド

- [元に戻す前に削除済み項目を確認する](/files/review-deleted-items)
- [削除したファイルとフォルダーを元に戻す](/files/restore-deleted)
