---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "ja",
  "revision": 1,
  "title": "継承されたフォルダーの制限をテストする",
  "summary": "影響を受けるメンバーとして子項目をテストし、どの上位フォルダーのロック、非表示ルール、ワークスペースのロール、割り当てルートの境界がアクセスを制御しているか確認します。",
  "category": "files",
  "articleSlug": "folder-test-inherited-restriction",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/folder-lock-gate.unit.test.ts、apps/api/src/lib/folder-lock-write-gate.unit.test.ts、apps/api/src/lib/hidden/rest-gate.ts、apps/api/src/lib/download-guard.tsに照らしてローカルでコードを確認しました。本番環境の動作は試しておらず、この改訂は公開待ちです。2026-10-23に限定的なコード確認: apps/api/src/lib/workspace-do/repo/gates.tsのfolderBlocksNewContent/filesBlockedByFolderLockとapps/api/src/lib/repo/file-move.tsで、閲覧者ごとのフォルダーのロック解除処理を確認しました。書き込み拒否のテストは、その閲覧者が上位フォルダーのロックを解除する前の状態に限定しました。記事全体の元の確認日を維持しています。本番環境のアクセスは変更していません。",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "フォルダー 継承された制限 テスト",
    "フォルダーの保護とアクセスの詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ae7eafcc6ff71003cb18efc1024a9da3e68e21237c66afbb57a9974e77c0c4c"
}
---
子項目自体のメニューでは保護されていないように見えても、上位フォルダーがアクセスを制御している場合があります。別のメンバーのアカウントを使い、子項目に保存された設定だけでなく、実際に適用されるルールをテストしてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="上位フォルダーの確認、パスワードによるアクセス、閲覧のみと書き込みの確認、共有と同期の個別検証を示すライトテーマのテスト手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>テスト手順図では、上位フォルダーの確認、パスワードのテスト、閲覧のみと書き込みの確認、共有と同期の経路の個別検証など、継承されたアクセスを確認する手順を示しています。<a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">画像を原寸大で開く</a>。</figcaption></figure>

**安全なテストを準備する**

機密性のない子ファイルを1件選び、そのパスにあるすべてのフォルダーを記録してください。メンバーのワークスペースでのロールと割り当てルートを記録し、上位フォルダーに非表示、**閲覧のみ**、**パスワード**による保護があるかを確認してください。オーナーや非表示項目に関する高度な権限を持つメンバーは通常のユーザーより多くの項目を表示できるため、テストには適していません。

## 手順

1. プライベートブラウザまたは別のプロファイルで、影響を受けるメンバーとしてサインインしてください。オーナーのキャッシュされた状態を使わず、メンバーに表示されるルートから子項目へ移動してください。
2. 上位フォルダーが**パスワード**の場合、ロック解除前に子項目を利用できないことを確認してください。上位フォルダーで正しいパスワードを入力して再試行してください。そのメンバーのロック解除は1時間有効です。
3. 上位フォルダーが**閲覧のみ**の場合、閲覧とプレビューができる一方で、ダウンロードが拒否されることを確認してください。子項目に**ロック解除済み**と表示されていても、上位フォルダーの制限を回避することはできません。
4. パスワードで完全にロックされた上位フォルダーのロックを解除する前に、アップロードや移動などの書き込み操作を1回テストしてください。メンバーのロールで通常許可される操作でも、ロックによって拒否されます。フォルダーのパスワードを入力した後、同じ操作を繰り返してください。個人のアクセス権によりその上位フォルダーの制限を満たせますが、項目自体のロック、移動先の状態、他の上位フォルダー、ロールの権限は引き続き適用されます。
5. 対象の共有リンクと同期クライアントを個別にテストしてください。共有アクセスではメンバーの閲覧者ロック解除トークンは使われず、完全なロックと閲覧のみのどちらのフォルダー階層も同期から除外されます。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdfのUnlocked、View only、Passwordを表示するdosyaのファイルロックの例。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ファイルの例にはフォルダーにも使われる同じ3つの保存モードが示されています。子項目でUnlockedを選んでも上位フォルダーの設定は上書きされないため、継承のテストでは上位フォルダーも確認してください。<a href="/screenshots/file-lock-modes-2026-10-12.webp">画像を原寸大で開く</a>。</figcaption></figure>

**項目が見つからない場合**

子項目が見つからなくても、ロックだけが原因とは限りません。非表示ルールは別に継承され、**Folder not found**が返るか、行が表示されないことがあります。割り当てルートによる範囲制限でパスに到達できない場合もあります。メンバーにファイルページへのアクセスやダウンロードなど、必要なワークスペース権限がない可能性もあります。一度に1つの設定を変更し、更新して同じテストを繰り返してください。

正しいパスワードが使えなくなった場合は、1時間のロック解除が期限切れになっていないか、または管理者がパスワードを変更していないか確認してください。繰り返し推測しないでください。5回間違えると15分間ロックされることがあり、別のアイソレートごとのリクエスト制限では`Retry-After`とともに**Too many requests**が返ることがあります。

## 期待される結果

テストによって制限を決めている上位フォルダーまたはワークスペースの境界が特定され、子項目の閲覧、プレビュー、ダウンロード、書き込み、共有、同期にそのルールが一貫して適用されます。

## 関連ガイド

- [フォルダーをロックする](/files/lock-folder)
- [フォルダーの制限の継承を理解する](/files/folder-restriction-inheritance)
