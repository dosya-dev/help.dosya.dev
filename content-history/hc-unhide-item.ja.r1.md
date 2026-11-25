---
{
  "articleId": "hc-unhide-item",
  "locale": "ja",
  "revision": 1,
  "title": "非表示の項目を再表示する",
  "summary": "非表示のファイルやフォルダーで表示を選び、他のアクセス制御を維持して、祖先のルールによってメンバーからまだ見えないか確認します。",
  "category": "files",
  "articleSlug": "unhide-item",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/hide-modal.tsx、apps/api/src/pages/api/files/[id]/hide.ts、apps/api/src/pages/api/folders/[id]/hide.ts、apps/api/src/lib/hidden/decide.ts、apps/api/src/lib/hidden/rest-gate.ts、apps/api/src/lib/repo/types.tsの実装を確認しました。Unhide、Visible、Applyのラベル、hide_files権限、正確なエラーと通知、ルールのアトミックな消去、対象200件の上限、特権による表示、祖先の非表示の動作を確認しました。ローカルの実装と関連テストのみを確認し、本番環境の表示ルールは変更していません。",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "項目を再表示",
    "ファイルとフォルダーの保護",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "349ab1cce50d273cc527dc44b6b838ed4d404e0f5bb0e9e6de8a86e40ca027e0"
}
---
再表示すると、選択した項目自体の非表示モードと対象者のルールが消去されます。ワークスペースのメンバーシップの付与、フォルダーに制限されたメンバーのアクセス範囲の拡大、ロックの解除、非表示の祖先の上書きは行われません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unhide-item-workflow-map-2026-10-14.webp" alt="項目メニュー、Visibleの選択、Applyボタン、影響を受けたメンバーによる別の表示確認を示す再表示の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Visible**で項目自体の非表示ルールを消去し、実際に除外されていたアカウントで有効な結果を確認してください。<a class="workflow-map-full" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイルを非表示**を含むロールでサインインしてください。この権限は非表示項目を確認できる特権でもあり、一般のメンバーに見えない項目を表示できます。
2. **ファイル**で非表示のファイルまたはフォルダーを右クリックし、**非表示を解除**を選択してください。同じ表示設定画面で両方向を扱うため、ダイアログのタイトルは**ファイルを非表示**または**フォルダーを非表示**のままです。
3. 変更前に**全員に非表示**、**特定のユーザーに非表示**、**特定のロールに非表示**のうち有効な選択肢を確認してください。ユーザーとロールを指定するモードでは現在の対象が表示されます。
4. **表示**を選択し、その説明**全員に表示**を確認してから**適用**を選択してください。サーバーは`hidden_mode: none`を書き込み、非表示フラグ、設定した人と時刻、項目に保存された対象ルールを同じ操作で消去します。
5. 成功通知を待ってください。現在のWebの文言は対象がフォルダーでも**ファイルを再表示しました**と**ファイルを全員に公開しました。**です。項目の種類の変更ではなく表示設定の更新確認として扱ってください。
6. 以前影響を受けていたメンバーで対象が入っているフォルダーを更新してください。そのメンバーに通常のワークスペース、ロール、フォルダーへのアクセスもある場合にのみ行が表示されることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="表示ルールと、別のUnlocked、View only、Passwordの操作を区別するためのdosyaの保護に関する参考画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>表示とロックのモードは独立しています。項目を再表示しても**View only**や**Password**の保護は変わりません。<a href="/screenshots/file-lock-modes-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

行がまだ表示されない場合は各親フォルダーを確認してください。子のモードを**表示**にしても、祖先のいずれかに非表示ルールがあれば子は引き続き除外されます。テストするメンバーのアクセスが別のルートフォルダーに限定されていないことと、そのロールに**ファイルへのアクセス**があることも確認してください。

**ファイルを非表示**がない場合、APIはファイルに`You don't have permission to hide files`、フォルダーに`You don't have permission to hide folders`を返します。要求者に非表示の対象は、権限を明かす前に意図的に`File not found`または`Folder not found`として報告されます。`Access denied`はアカウントがワークスペースのメンバーでないことを意味します。

対象指定のルールを消去せず編集する場合、画面では少なくとも1人のユーザーまたは1つのロールが必要で、自分自身や自分のロールからの非表示は無効になっています。APIメッセージは`You must select at least one user`と`You must select at least one role`です。リポジトリは最大200件の対象を保持します。項目を完全に表示する代わりにルールを狭める場合はこの制限に注意してください。

再表示は新しい非表示モードを適用すれば元に戻せますが、削除したルールで除外されていた、他の条件では権限のあるすべてのメンバーに表示範囲の拡大が適用されます。特に子孫が表示設定を継承するフォルダーでは、**適用**を選択する前に対象者を確認してください。

## 期待される結果

選択した項目に直接の非表示ルールがなくなり、以前の対象者が消去され、条件を満たすメンバーは更新後に一覧表示できます。親の非表示ルール、ロック、メンバーシップの範囲、ロールの制限は引き続きアクセスを制御します。

## 関連ガイド

- [ファイルをロック・非表示にする](/files/lock-and-hide)
- [ワークスペースのポリシー](/workspaces/policies)
