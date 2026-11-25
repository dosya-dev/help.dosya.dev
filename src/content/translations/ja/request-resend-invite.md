---
{
  "articleId": "hc-request-resend-invite",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルリクエストの招待を再送信する",
  "summary": "保留中のファイルリクエストの招待を1件またはすべて再送信し、送信日時と各受信者への影響を確認します。",
  "category": "sharing",
  "articleSlug": "request-resend-invite",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/file-requests.tsx、apps/desktop/src/renderer/pages/FileRequestsPage.tsx、apps/mobile/app/file-requests/[id].tsx、apps/api/src/pages/api/file-requests/[id]/resend.ts、apps/api/src/pages/api/file-requests/[id]/recipients.tsと照合しました。本番環境での動作は確認していません。リマインダーの日時と例外の扱いは2026-10-22にapps/api/src/lib/email/send.ts、apps/api/src/pages/api/file-requests/[id]/resend.ts、apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts、apps/api/src/lib/email/send.unit.test.ts、apps/api/src/lib/email/send.retry.unit.test.tsのソースで確認しました。送信を抑制した場合や送信失敗を処理した場合も、sent_atの記録前に処理が完了することがあります。この記録はプロバイダーによる受け付けや受信トレイへの配信を証明しません。",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "リクエスト 招待を再送信",
    "ファイルリクエストの操作",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 7,
  "sourceHash": "4e1df2c17fdc320849c35ed21eb01f79b3b945e8c6a3706b6db30ab72a6f546d"
}
---
一覧にある受信者がまだアップロードしていない場合、最初のメールを紛失した場合、または招待が再び必要な場合にリマインダーを使えます。再送信では、その受信者の既存の専用リクエストURLを再利用します。受信者の追加、アクセスのリセット、期限の延長、アップロードルールの変更は行われません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" alt="保留中の受信者を探し、招待を再送信して送信日時を確認するライト・ダーク表示の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>既存の受信者の行からリマインダーを送信し、受信トレイに届いたと決めつけずに状態を再読み込みしてください。<a class="workflow-map-full" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## アクセス権と対応クライアント

Web、デスクトップ、モバイルで受信者を管理できます。Webではリクエストの行で**宛先**を選択します。デスクトップとモバイルのアプリでは、リクエストの詳細内に同じ受信者一覧が表示されます。その受信者の専用トークンで確認された最初のアップロードまでは**保留中**と表示され、最初のファイルが受け付けられると**アップロード済み**になります。

管理者には**View all shares**、または自分で作成したリクエストに対する**View own shares**が必要です。リクエストは管理者のフォルダー範囲内にもある必要があります。通常、オーナーと管理者はすべてのリクエストを管理でき、メンバーは自分のリクエストを管理でき、閲覧者は管理できません。APIの再送信に別途有料プランの制限はありません。

## 手順

1. **ファイルリクエスト**を開き、リクエストを選択して**宛先**に進みます。
2. リクエストが有効であることを確認します。期限切れまたは無効化されたリクエストからは再送信しないでください。
3. 対象行のメールアドレス全体を確認します。Webでは行に**送信済み：...**または**未送信**と、**保留中**または**アップロード済み**が表示されます。
4. まだアップロードしていない1つのアドレスには**再送信**を選択します。保留中のすべてのアドレスにリマインダーを送るには、**すべて再送信**またはデスクトップ・モバイルアプリの**保留中をすべて再送（n）**を選択します。
5. 操作の完了を待ち、受信者一覧を更新します。モバイルでは**Y人中X人に再送信しました。**と表示され、一部だけ成功した場合も分かります。Webではより大まかな**Invites resent**が表示されることがあるため、個々の配信が重要な場合は各送信日時を確認してください。
6. 受信者にリマインダーを探し、専用リンクを開くよう伝えます。メールプロバイダーによる受け付けや送信日時の記録は、迷惑メールやフィルターを通過したことを保証しません。

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="保留中とアップロード済みの状態、送信日時、対象行の再送信操作を示す受信者管理パネル。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>アドレスごとの状態から、リマインダーの送信試行と実際の受信者のアップロードを区別できます。**Pending**から**Uploaded**への変更は確認済みのアップロードによってのみ行われます。<a href="/screenshots/request-recipient-management-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 受信者に届く内容

リマインダーにはリクエストのタイトル、作成者の識別情報、有効期限、ワークスペースのブランディング、その受信者の既存の専用アップロードURLが含まれます。任意のリクエストメッセージは含まれませんが、リンクを開くと公開アップロードページに現在のメッセージが表示されます。再送信しても新しいトークンは作成されません。メール処理が完了した後にハンドラーが成功を返すと、送信を抑制したアドレスや、プロバイダーまたはネットワークの失敗を処理した場合も含め、**sent_at**が更新されます。日時も応答も、プロバイダーの受け付けや受信トレイへの配信を証明しません。

現在のパスワード、保存先、許可された拡張子、ファイルごとのサイズ制限、利用可能なファイル枠、有効期限が引き続きリンクに適用されます。最初の招待後に設定を変更した場合、公開ページでは現在の値が適用されます。リマインダーで期限切れまたは無効化されたリクエストを再開することはできません。

再送信によってアップロード済みファイルが削除されたり、受信者の初回アップロード状態が消去されたりすることはありません。行が**アップロード済み**に達した後は個別の再送信を使えません。一括再送信の対象は**uploaded_at**が空の行です。

## 操作後の状態

成功した各リマインダーには元の受信者専用URLが使われ、新しい送信日時が記録されます。リクエストのポリシーと保存済みファイルは変わりません。dosyaが最初の確認済みアップロードを受け付けるまで、受信者は**保留中**のままです。

## トラブルシューティング

**「Request not found or revoked.」と表示されます。** 選択したリクエストが存在し、閉じられていないことを確認してください。意図的にアクセスを無効化した場合は、新しいリクエストを作成してください。

**APIが「Recipient not found.」を返します。** 一覧を更新してください。別の管理者が行を削除した可能性があります。メールアドレスを再び追加すると、新しい受信者と専用トークンが作成されます。

**再送信で「Failed to send email.」が返されます。** ハンドラーで通常の例外が発生しました。このメッセージはプロバイダーによる拒否の証拠ではありません。アドレスと送信日時を確認してから、後で再試行するか、承認された方法でリクエストリンクを共有してください。送信日時が変わらないことも配信の証明にはなりません。

**受信者にメールが届きません。** 迷惑メール、隔離フォルダー、組織のフィルターを確認してもらってください。リクエストリンクをコピーすることもできますが、有効なリクエストのポリシーによっては、元の公開URLから匿名で提出できることに注意してください。

**操作が表示されません。** アップロード済みの受信者には行ごとのボタンからリマインダーを送れません。保留中の行では、すべての共有または自分の共有の権限とリクエストのフォルダー範囲を確認してください。

## 関連ガイド

- [ファイルリクエストを作成する](/sharing/file-request)
- [ファイルリクエストを管理する](/sharing/manage-file-request)
