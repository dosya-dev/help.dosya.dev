---
{
  "articleId": "hc-folder-restriction-inheritance",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーの制限の継承を理解する",
  "summary": "パスワード、閲覧のみ、非表示、フォルダー範囲のルールを親から子までたどり、制限を緩めずに実際のアクセスを説明できるようにします。",
  "category": "files",
  "articleSlug": "folder-restriction-inheritance",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/lib/lock-mode.ts、apps/web/src/components/lock-modal.tsx、apps/web/src/components/hide-modal.tsx、apps/api/src/lib/download-guard.ts、apps/api/src/lib/hidden/decide.ts、apps/api/src/lib/hidden/rest-gate.ts、apps/api/src/lib/sync/exclusions.ts、apps/api/src/lib/access/scope.ts、apps/api/src/lib/folder-lock-gate.unit.test.ts、apps/api/src/lib/folder-lock-write-gate.unit.test.tsに照らしてコードを確認しました。上位フォルダーのパスワードと閲覧のみの影響、非表示ルールの継承、閲覧者ごとのロック解除、同期と共有の動作、メンバーのフォルダー範囲の制限を確認しました。ローカルのコードとテストのみを使用し、本番環境のアカウントは使用していません。",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "フォルダー 制限 継承",
    "ファイルとフォルダーの保護",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "995d13cda9d7e1d9bc55dfd3398725b60b8f3efd0d9bac4925ce6fbffe11a340"
}
---
子項目自体のバッジは、実際のアクセスを決める要素の一部にすぎません。dosyaは項目、すべての上位フォルダー、リクエストしたメンバーのロール、メンバーに設定されたフォルダーの境界を評価します。まず子項目を変更するのではなく、パスの上から順にアクセスを診断してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" alt="子ファイルに対する非表示ルール、閲覧のみの上位フォルダーやパスワードで保護された上位フォルダー、メンバーの範囲、最終的なアクセスをたどる制限の継承図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>子項目自体の**Unlocked**または**Visible**の状態を実際のアクセスと見なす前に、フォルダー階層全体と閲覧者のアカウントを確認してください。<a class="workflow-map-full" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 手順

1. 影響を受けるメンバー、ワークスペース、フォルダーの完全なパスを記録してください。ロック解除トークンとユーザーを対象とする非表示ルールはアカウントごとに異なるため、そのメンバーのアカウントでテストしてください。
2. メンバーの割り当てルートフォルダーを確認してください。アクセスできるフォルダーが制限されたメンバーは、その起点フォルダーと配下の項目のみを使用できます。パスワードでは、その階層より上や隣のパスへのアクセスは許可されません。
3. ワークスペースのルートから子項目まで、すべてのフォルダーを確認してください。ロックダイアログには選択した各フォルダーの**ロック解除済み**、**閲覧のみ**、**パスワード**が表示されます。
4. 上位フォルダーが**パスワード**の場合は、そのフォルダーを開き、フォルダーのパスワードを入力してください。正しいパスワードにより、そのメンバーは1時間アクセスできます。他のメンバーのトークンは使えず、公開共有でもメンバーのトークンは使われません。
5. **閲覧のみ**の場合、子項目を閲覧、プレビューできる一方で、添付ファイルのダウンロードが拒否されることを確認してください。Webのプレビューでは閲覧のみのコンテンツを意図的に利用できますが、同期クライアントは閲覧のみのフォルダー階層とパスワードでロックされたフォルダー階層を除外します。
6. **Hide files**の権限を持つアカウントで非表示状態を確認してください。項目自体の**表示**の選択は、非表示の親より優先されません。全員、選択したユーザー、選択したロールを対象とする非表示ルールは、配下の項目にも適用されます。
7. 一覧表示、プレビュー、ダウンロード、アップロード、移動、削除、共有、同期のうち、実際の操作を再テストしてください。各操作では意図的に異なる制限が使われるため、プレビューが成功してもダウンロードや変更が成功するとは限りません。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="親フォルダーがUnlocked、View only、Passwordのどの状態か確認するためのdosyaのロックの選択肢。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>親フォルダーのモードは子項目の行にあるモードより厳しい場合があります。パスの階層をたどって、制限を決めている境界を探してください。<a href="/screenshots/file-lock-modes-2026-10-12.webp">画像を原寸大で開く</a>。</figcaption></figure>

パスワードでロックされた上位フォルダーでは、その閲覧者がロックを解除するまで、配下に新しいファイルやサブフォルダーを追加できません。また、配下の項目に対する通常のメタデータ操作、ダウンロード、コピー、移動、削除もブロックされます。共有リンクの作成とアクセスでは、個人のロック解除トークンを考慮せずに完全なロックを評価します。一時的にロックされた階層にアクセスしたメンバーが、そのロックを回避する経路を公開することはできません。

閲覧のみの継承は適用範囲が狭く、ファイルのダウンロードはブロックしますが、対応するプレビューと閲覧は可能です。パスワードのエンドポイントは使いません。そのため、上位フォルダーが**閲覧のみ**のままであれば、子項目を**ロック解除済み**に変更してもダウンロードは再開できません。

非表示ルールは表示を絞り込むもので、パスワードの入力を求めるものではありません。項目または上位フォルダーで、そのユーザー、ロール、または全員を対象とするルールが適用されると、**Hide files**の権限を持たないメンバーには見つからない旨の応答が返ります。**Hide files**の権限を持つユーザーは非表示のコンテンツを表示、設定できるため、対象者からの見え方は特権のないテストアカウントで確認してください。ユーザーまたはロールごとの非表示設定には、それぞれ最大200件の対象を保存できます。

ロックを解除または変更すると、同期スナップショットのキャッシュが無効になり、その後クライアントがフォルダー階層を再評価できます。クライアントでは通常の更新サイクルを待つ必要がある場合もあります。非表示ルールを削除するとワークスペースの表示状態が無効化されますが、上位フォルダーにルールが残っていれば子項目は引き続き非表示になります。

継承された拒否を解決するために、機密コンテンツをワークスペースのルートに移動しないでください。その移動自体が承認されている場合は除きます。制限を決めている親のルールを削除または変更するか、正しいロールや範囲を付与し、影響を受けるアカウントで再テストしてください。

## 期待される結果

子項目の動作が、試した操作に適用される最も厳しい上位フォルダーとアカウントのルールに一致します。意図的に上位フォルダーの設定を変更すると、その制限だけが解除され、無関係のワークスペース権限、非表示ルール、フォルダー範囲の制限は引き続き適用されます。

## 関連ガイド

- [ファイルをロックして非表示にする](/files/lock-and-hide)
- [ワークスペースのポリシー](/workspaces/policies)
