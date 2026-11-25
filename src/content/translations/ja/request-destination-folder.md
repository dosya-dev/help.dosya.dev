---
{
  "articleId": "hc-request-destination-folder",
  "locale": "ja",
  "revision": 1,
  "title": "リクエストするファイルの保存先を選ぶ",
  "summary": "リクエストしたファイルの保存先を選び、ルートとアップロード者ごとのフォルダーの仕組みを確認します。外部のアップロード者を招待する前に、安全に保存先を確認します。",
  "category": "sharing",
  "articleSlug": "request-destination-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/file-requests.tsx、apps/api/src/pages/api/file-requests/create.ts、apps/api/src/pages/api/upload-request/[token]/upload.ts、apps/api/src/pages/api/upload-request/[token]/multipart/init.ts、apps/api/src/lib/upload-request/guard.tsに照らして確認しました。本番環境での動作は検証していません。",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "リクエスト 保存先フォルダー",
    "ファイルリクエストの操作",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e48bb384b61edb7dd249eb84de53c966da53df8972fac4aca0c9eab64714ff"
}
---
**アップロード先**によって、dosyaが受け付けた提出ファイルの保存先が決まります。後から別のフォルダーを選んでも今後のアップロードにしか影響しないため、リンクを配布する前に決めてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" alt="アップロード先の選択、アップロード者用フォルダーの設定、テストファイルの確認を示すライトとダークの設定図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>招待をワークスペース外に送る前に保存場所とフォルダー構成を設定し、管理された提出を1回行って経路を確認してください。<a class="workflow-map-full" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 選択する前に

ウェブの作成ダイアログにはフォルダー選択画面があります。デスクトップとモバイルの作成フォームにはないため、そこで作成したリクエストは実際のワークスペースルートを使用します。特定の受信フォルダーが必要な場合はウェブアプリを使用してください。

リクエストの作成には、現在のワークスペースで**ファイルをアップロード**が必要です。アクセス範囲がフォルダーに制限されたメンバーの実際のルートは割り当てられた起点であり、選択するフォルダーはすべてそのサブツリー内にある必要があります。保存先は有効で、表示可能かつ書き込み可能でなければなりません。完全にロックされたフォルダーではリクエストを受け付けられません。作成エンドポイントには別途有料プランによる機能制限はありません。

ウェブフォームでは**アップロードする人ごとに専用のフォルダーを作成**が初期設定で有効です。有効な場合、dosyaはリクエストの保存先の下に提出者ごとのフォルダーを分けます。受信ファイルをすべて1つのフォルダーにまとめる場合にだけ無効にしてください。

## 手順

1. ウェブアプリで**ファイルリクエスト**を開き、**新しいリクエスト**を選択してください。
2. 招待を送るには**メールで共有**を、公開URLをコピーするには**リンクで共有**を選択してください。
3. **タイトル（任意）**と**メッセージ（任意）**を入力してください。分かりやすいタイトルにすると、作成される保存フォルダーを見分けやすくなります。
4. **アップロード先**を開き、目的の有効なフォルダーを選択してください。欄を空にすると**ルート（ワークスペースの最上位）**が表示されます。範囲が制限されたメンバーは引き続き割り当てられた起点内に制限されます。
5. **アップロードする人ごとに専用のフォルダーを作成**を有効のままにするか決めてください。有効な場合、各提出者のファイルはリクエストの保存場所の下にまとめられます。
6. **有効期限**、**パスワード（任意）**、および**許可する拡張子**、**最大ファイルサイズ（MB）**、**最大ファイル数**などの**詳細設定**を設定してください。
7. リクエストを完成させてください。メールモードでは有効なアドレスが1件以上必要で、入力された受信者アドレスのうち先頭の最大100件が受け付けられます。リンクモードでは共有可能なリクエストURLが返されます。
8. 広く配布する前に、公開ページから問題のないファイルを1件アップロードし、ワークスペースのストレージ内で正確なフォルダーを確認してください。

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="保存先の設定後、招待したアドレスと未完了のアップロード状態を確認するファイルリクエストの受信者パネル。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>保存経路を確認した後、受信者パネルで設定済みのリクエストに属するメール招待を確認できます。<a href="/screenshots/request-recipient-management-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## フォルダーの作成方法

アップロード者用フォルダーが有効でリクエストにタイトルがある場合、dosyaはまず選択した保存先の下にタイトルに基づく名前のフォルダーを作成し、それをリクエストの受信場所として記録します。その下に各アップロード者用のフォルダーが作成されます。タイトルがない場合、アップロード者用フォルダーは選択した保存先の直下に作成されます。

公開ページでは、確認済みの受信者の識別情報、入力された名前やメールアドレス、ドロップされたフォルダー名、または生成されたゲスト名を使ってアップロード者のパスを作る場合があります。フォルダー名は保存前に正規化されます。アップロード者にはワークスペースとリクエストの詳細が表示され、オーナーの内部フォルダー構造を閲覧する画面は表示されません。

受信者にdosyaアカウントは必要ありません。受け付けたファイルはワークスペースのデータとなり、権限のあるメンバーがフォルダーの範囲と非表示項目のルールに従って閲覧できます。リクエストの保存領域はワークスペースの容量を消費します。

## 操作後の状態

テストアップロードが1回受け付けられ、選択した有効な保存先の下に、選択した共有フォルダー方式またはアップロード者ごとの方式に従って表示されます。招待には、設定時に確認したリクエストのポリシーが引き続き適用されます。

## トラブルシューティング

**作成時に「You don't have upload permission in this workspace.」と表示される場合** **ファイルをアップロード**を持つロールを使用するか、ワークスペースの管理者にリクエストの作成を依頼してください。

**「Destination folder not found.」と表示される場合** 選択画面を開き直してください。フォルダーが削除された、非表示になった、別のテナントにある、または現在のメンバーの範囲外にある可能性があります。

**応答に「folder_locked」が含まれる場合** 完全なロックにより、その保存先の下に新しいファイルやフォルダーを作成できません。別の場所を選ぶか、権限のあるメンバーにロック解除を依頼してください。

**タイトル付きフォルダーを作成できないと表示される場合** アップロード者ごとの設定でリクエストフォルダーを作成できない場合、APIは**Could not create the “Title” folder for this request**を返します。名前、書き込み権限、フォルダーの状態、ワークスペースの容量を確認してから再試行してください。

**リクエストは開くが後からアップロードできない場合** 作成後に保存先がロックされたり、ワークスペースの容量がいっぱいになったりすることがあります。後からロックされた場合、公開アップロード画面に**This upload request can no longer accept files.**と表示されることがあります。再試行する前に利用可能な保存先を選ぶか、ストレージの空き容量を確保してください。

## 関連ガイド

- [ファイルリクエストを作成する](/sharing/file-request)
- [ファイルリクエストを管理する](/sharing/manage-file-request)
