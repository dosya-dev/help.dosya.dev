---
{
  "articleId": "hc-folder-choose-lock-or-restriction",
  "locale": "ja",
  "revision": 1,
  "title": "ロックとロールによる制限を選ぶ",
  "summary": "アクセスが必要な人と許可する操作に合わせて、フォルダーのパスワード、閲覧のみのロック、ワークスペースのロール、割り当てルートを選びます。",
  "category": "files",
  "articleSlug": "folder-choose-lock-or-restriction",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/lock-modal.tsx、apps/web/src/pages/teams.tsx、apps/web/src/pages/role-create.tsx、apps/api/src/lib/folder-lock-gate.unit.test.tsを基にローカルで実装を確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。2026-10-23の限定的な実装確認：apps/api/src/lib/workspace-do/repo/gates.tsのfilesBlockedByFolderLockとblockedDownloadFileIds、およびapps/api/src/lib/download-guard.tsを確認しました。上位階層の走査では、最も近いものだけでなく、該当するすべてのロックされた上位フォルダーを評価します。記事全体の元の確認日はそのままです。本番環境のアクセスに変更はありません。",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "フォルダーロックと制限の選択",
    "フォルダーの保護とアクセスの詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "637f103cdab2bbcda2b9a15f3e194d8a49a1e2d6adc84a50f10522d1e8afd834"
}
---
フォルダーのロック、ワークスペースのロール、割り当てルートは、それぞれ異なるアクセスの問題に対応します。使用中のフォルダーを変更する前に、必要な範囲を決めてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" alt="フォルダーの特定、アクセス範囲の選択、メンバーによるテスト、保存されたルールの確認を示すライトテーマの判断図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この判断図は、フォルダーのパス、アクセス制御、メンバーによるテスト、保存されたルールの確認をそれぞれ示しています。<a class="workflow-map-full" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**適切な範囲を選ぶ**

- **閲覧のみ**はフォルダーのロックモードです。権限のあるメンバーはフォルダーの階層を参照し、プレビューできますが、ダウンロードはできません。パスワードは求められません。
- **パスワード**はフォルダーの階層全体をロックします。ロックを解除するまで、メンバーは内容の参照、項目の追加、既存の共有リンクの使用ができません。閲覧者が解除すると、そのユーザーの解除状態は1時間続きます。
- **ワークスペースのロール**は、アップロード、ダウンロード、移動、非表示、ロックなどの操作をワークスペース全体で許可します。ロールだけではパスワード保護されたフォルダーのロックは解除されません。
- **割り当てルートフォルダー**は、メンバーのアクセスを1つの階層に限定します。ワークスペース内でアクセスできる範囲を制御しますが、その階層内のロックも引き続き適用されます。

これらの制御は組み合わせられます。たとえば、担当者のアクセスをClient Aに限定し、ロールでダウンロードを禁止したうえで、Client A/Legalにもパスワードロックを設定できます。

## 手順

1. 影響を受ける人と、対象となる最小のフォルダー階層を特定してください。ワークスペースのオーナーではテストしないでください。高い権限によって、メンバーが実際に見る状態が分からなくなることがあります。
2. フォルダーにアクセスできる全員にプレビューを許可し、ダウンロードを禁止する場合は、フォルダーのメニューからロック操作を選び、**閲覧のみ**を選択して適用してください。
3. パスワードを入力するまで階層へのアクセスを制限する場合は、**パスワード**を選択し、先頭と末尾のスペースを除いて8文字以上を入力して保存してください。途中のスペースは文字数に含まれます。
4. 操作権限やメンバーの恒久的なアクセス範囲を変更する場合は、代わりにワークスペースの設定でメンバーのロールまたは割り当てルートを変更してください。この変更はメンバーとロールを管理できる管理者のみが行ってください。
5. 代表的なメンバーとしてサインインし、フォルダーの一覧表示、ファイルのプレビューとダウンロード、フォルダーへのアップロード、必要な既存の共有リンクをテストしてください。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdfのファイルロックの例。「Unlocked」「View only」「Password」が表示されています。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>このファイルの例には、フォルダーでも選べる3つのロックモードが表示されています。フォルダーでは、選択したモードがその階層に適用されます。<a href="/screenshots/file-lock-modes-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**制御の組み合わせ**

子フォルダーが**ロック解除済み**でも、ロックされた上位フォルダーの制限は解除されません。パス上の該当する保護された上位フォルダーはすべて引き続き操作を制御します。下位階層のロックを解除または削除しても、残っている親の制限は回避できません。ロックを削除しても、非表示のルール、ロールの権限、割り当てルートの範囲は削除されません。共有アクセスでは閲覧者の1時間の解除トークンは使われず、完全ロックまたは閲覧のみの階層は同期から除外されます。

アクセスを変更すると、階層全体へのアクセスが直ちに可能または不可能になることがあります。本番フォルダーに適用する前に、元の設定を記録し、機密性のないファイルでテストしてください。

## 期待される結果

選択した制御が意図した範囲に対応します。ロックは1つの階層を保護し、ロールはワークスペースでの操作を定義し、割り当てルートはメンバーがアクセスできる階層を制限します。テストしたメンバーには、画面を更新した後も再サインインした後も同じ範囲が適用されます。

## 関連ガイド

- [フォルダーをロックする](/files/lock-folder)
- [継承されるフォルダーの制限を理解する](/files/folder-restriction-inheritance)
