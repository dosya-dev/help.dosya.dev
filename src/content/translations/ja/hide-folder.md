---
{
  "articleId": "hc-hide-folder",
  "locale": "ja",
  "revision": 1,
  "title": "選択したロールからフォルダーを非表示にする",
  "summary": "フォルダーを全員、指定したユーザー、指定したロールから非表示にし、継承される表示設定、権限の確認、対象数の制限、復旧を理解します。",
  "category": "files",
  "articleSlug": "hide-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/hide-modal.tsx、apps/api/src/pages/api/folders/[id]/hide.ts、apps/api/src/lib/hidden/decide.ts、apps/api/src/lib/hidden/rest-gate.tsの実装をローカルで確認しました。本番環境の動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "フォルダーを非表示",
    "ファイルとフォルダーの保護",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "8dc162bded539959b803e96ba2c7e150bb61a7b114360192e8fde761801b281d"
}
---
非表示はフォルダーとその子孫を見つけられる人を変更します。ロックとは別の操作です。パスワードは作成されず、非表示の対象でない閲覧者は引き続きフォルダーを使用できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/hide-folder-workflow-map-2026-10-14.webp" alt="Hide folder、ロールの選択、メンバーによる確認、更新操作を示すライトテーマの4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図はHide folder操作、ロール選択、許可されたメンバーによるテスト、変更後に表示を開き直す操作を示します。<a class="workflow-map-full" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**利用できるモード**

**フォルダーを非表示**ダイアログには**表示**、**全員に非表示**、**特定のユーザーに非表示**、**特定のロールに非表示**があります。対象を指定するモードでは最大200人のユーザーまたは200件のロールを指定できます。現在の自分自身から意図的にフォルダーを隠せないよう、自分のユーザーまたはロールは無効になっています。**ファイルを非表示**権限が必要で、なければAPIは**You don't have permission to hide folders**を返します。

## 手順

1. **ファイル**で正確なフォルダーのパスを確認し、見えなくする必要がある人やロールを列挙してください。ルールは子孫に継承されます。
2. フォルダーのメニューを開いて非表示操作を選択してください。要件に合う最も限定的なモードを選んでください。
3. 対象指定のモードでは少なくとも1人のユーザーまたは1つのロールを選択してください。空の場合、Webフォームには**いずれかのユーザーを選択してください。**または**いずれかのロールを選択してください。**が表示され、APIは**You must select at least one user**または**You must select at least one role**を返す場合があります。
4. **適用**を選択してください。現在の成功通知は対象がフォルダーでも**ファイルを非表示にしました**と**ファイルを非表示にしました。**を使用します。
5. 影響を受けるメンバーと影響を受けないメンバーでそれぞれサインインしてください。**ファイル**、検索、マップの結果、フォルダーへの直接移動を更新して、両方の結果を確認してください。

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="非表示とは別のUnlocked、View only、Passwordを表示するdosyaのロックダイアログ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像のロックダイアログは別の保護操作を示します。非表示は発見できる範囲を変え、表示されたロックの選択肢はアクセス可能なコンテンツの利用を制御します。<a href="/screenshots/file-lock-modes-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**表示と復旧**

対象のメンバーには説明ではなく**Folder not found**が表示される場合があり、非表示の名前を画面から明かさないようにしています。非表示項目を見る特権を持つ人は引き続き保護されたコンテンツを表示できます。表示できる人にもロックモード、割り当てルート、ワークスペースのロールは別々に適用されます。

非表示は元に戻せます。再び見つけられるようにするには、権限を持つ管理者でダイアログを開き直し、**表示**を選んで適用し、メンバーに更新してもらってください。コンテンツはゴミ箱に移動されず、バイトデータも消去されません。ただし、広すぎるルールは対象メンバーの一覧やナビゲーションから階層全体を直ちに非表示にする場合があります。

## 期待される結果

フォルダーと子孫は選択した対象者に対してのみ表示されなくなり、許可された閲覧者には表示されたままです。モードを表示に変えてクライアントを更新すると再び表示されます。

## 関連ガイド

- [ファイルをロック・非表示にする](/files/lock-and-hide)
- [ワークスペースのポリシー](/workspaces/policies)
