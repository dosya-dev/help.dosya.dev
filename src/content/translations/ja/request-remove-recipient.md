---
{
  "articleId": "hc-request-remove-recipient",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルリクエストから受信者を外す",
  "summary": "ファイルリクエストの受信者を安全に外し、公開リンクが引き続き使える理由を確認して、そのアドレスからすでにアップロードされたファイルを保持します。",
  "category": "sharing",
  "articleSlug": "request-remove-recipient",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/file-requests.tsx、apps/desktop/src/renderer/pages/FileRequestsPage.tsx、apps/mobile/app/file-requests/[id].tsx、apps/api/src/pages/api/file-requests/[id]/recipients.ts、apps/api/src/lib/repo/repo-d1/requests.tsと照合しました。本番環境での動作は確認していません。",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "リクエスト 受信者を外す",
    "ファイルリクエストの操作",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "d80e8ed525533da0acee50664d4af0a5d2c2e3da53571238954b1c1341732bd6"
}
---
メールアドレスを外すと、受信者の記録が削除され、その人専用の識別トークンが無効になります。ファイルリクエストは終了せず、その人がアップロードを完了したファイルも消えません。元の公開リクエストURLも非公開にはなりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" alt="アドレスを確認し、リンクの動作を説明して行を削除し、保持されたファイルを確認するライト・ダーク表示の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>受信者の行を削除する前に、アクセスへの影響を確認してください。特に同じ公開リクエストで匿名アップロードを受け付けている場合は注意してください。<a class="workflow-map-full" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 受信者を外すだけでよいか判断する

招待の追跡からアドレスを消したい場合や、専用トークンでアップロードを識別できなくしたい場合は、受信者を外します。古い招待には元の公開リクエストURLが残り、リクエストが有効な間は開くことができます。受信者トークンが認識されなくても、現在のパスワードとファイルの条件を満たせば、訪問者は匿名でアップロードできる場合があります。

以後の提出をすべて止めるには、リクエストを無効化してください。他の人が利用できる状態を保ちつつ共通の秘密情報を追加するには、パスワードを設定または変更してください。1行を外すだけでは、別の場所にコピーされた公開リンクにその人がアクセスできなくなる保証はありません。

Web、デスクトップ、モバイルのいずれでも受信者を外せます。モバイルアプリでは**宛先を外しますか？**が表示され、そのアドレスがすでにアップロードしたファイルは残ると説明されます。Webとデスクトップのゴミ箱操作では同じ確認画面が表示されずに行が削除されるため、先にメールアドレスを正確に確認してください。

## 手順

1. 該当するリクエストを開き、**宛先**を選択します。
2. メールアドレス全体が一致することを確認し、状態が**保留中**か**アップロード済み**かを確認します。アップロード済みの場合は、追跡の行を外す前に提出されたファイルを特定します。
3. 公開リクエストを有効なままにするか判断します。誰にもファイルを追加させない場合は、受信者を外すだけでなくリクエストを無効化します。
4. モバイルでは外す操作を選び、**宛先を外しますか？**を承認します。Webまたはデスクトップではアドレス横のゴミ箱を選択します。変更はすぐに反映されます。
5. 受信者パネルを更新し、メールアドレスがないことを確認します。
6. **アップロード**を確認し、以前のファイルが引き続き利用できることを確かめます。受信者を外すエンドポイントはファイルを削除しません。
7. 必要に応じてプライベートブラウザで古い専用招待を試します。有効な元のリクエストは読み込まれる場合がありますが、受信者の識別情報として認識されなくなるはずです。

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="メールアドレス、保留中またはアップロード済みの状態、各行の削除操作を示す受信者一覧。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>間違った受信者を外さないよう、このパネルのアドレスと状態を確認してください。Webでの削除には別の確認手順がありません。<a href="/screenshots/request-recipient-management-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 権限と元に戻せない影響

操作には**View all shares**、または自分で作成したリクエストに対する**View own shares**が必要です。また、リクエストは許可されたフォルダー範囲内にある必要があります。通常、オーナーと管理者はすべてのリクエストを管理でき、メンバーは自分のリクエストを管理でき、閲覧者はどちらもできません。受信者の削除処理に固有のプラン制限はありません。

受信者の行の削除自体は元に戻せません。同じアドレスを再び追加すると、新しい専用トークンを持つ新しい行が作成されます。以前のトークン、送信日時、アップロード状態は復元されません。dosyaは外されたアドレスに通知しません。

すでに受け付けたファイルはワークスペースのストレージに残り、アップロード記録も保持されます。そのため、受信者の削除はファイルの削除や取り下げとは異なります。リクエストのタイトル、メッセージ、保存先、有効期限、パスワード、拡張子のルール、サイズ上限、残りのファイル枠数も変わりません。

## 操作後の状態

アドレスは受信者の追跡から消え、以前のトークンでは確認済みの受信者を識別できなくなります。以前のアップロードはワークスペースに残り、公開リクエストは期限切れまたは無効化されるまで、許可された提出を受け付けます。

## トラブルシューティング

**外した人がまだリンクを開けます。** 有効な公開リクエストでは想定どおりの動作です。全員に対して閉じるにはリクエストを無効化するか、パスワードを設定して新しい秘密情報を意図したアップロード担当者だけに共有してください。

**行が再表示されるか、外せません。** リクエストを再読み込みし、使用中のワークスペースを確認してください。自分の共有またはすべての共有を管理する適切な権限と、リクエストのフォルダー範囲へのアクセスが必要です。

**間違ったアドレスを外しました。** そのメールアドレスを再び追加してください。新しい受信者には新しい専用URLが割り当てられ、受信者の状態は最初から始まります。削除したトークンは復元できません。

**外した後にファイルが見当たりません。** 受信者を削除してもファイルは消えません。リクエストの**アップロード**、元の保存先フォルダー、非表示項目の表示設定、ゴミ箱を確認してください。別途削除されたファイルはゴミ箱にある場合がありますが、受信者を外す操作自体でファイルがそこに移動することはありません。

## 関連ガイド

- [ファイルリクエストを作成する](/sharing/file-request)
- [ファイルリクエストを管理する](/sharing/manage-file-request)
