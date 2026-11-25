---
{
  "articleId": "hc-cancel-account-deletion",
  "locale": "ja",
  "revision": 1,
  "title": "予定されているアカウント削除をキャンセルする",
  "summary": "30日間の復旧期間内に削除をキャンセルし、アカウントと保存済みのファイルを維持します。すでに解約されたサブスクリプションは再開されないことも確認します。",
  "category": "account",
  "articleSlug": "cancel-account-deletion",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/delete.tsx、apps/web/src/components/deletion-banner.tsx、apps/api/src/pages/api/me/delete-cancel.ts、apps/api/src/pages/api/me.ts、apps/api/src/lib/account/preview.tsで確認しました。本番環境のアカウント、メール、決済事業者に対する操作は行っていません。2026-10-22にapps/api/src/pages/api/me.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/pages/api/me/delete.password.unit.test.ts、apps/web/src/pages/profile/delete.tsx、apps/api/src/lib/account/preview.ts、apps/api/src/lib/account/purge.tsを追加確認しました。削除の予約時には呼び出し元の認証情報と同じデバイスに紐づく認証情報は維持され、その他は無効になります。削除対象のワークスペースは、他のメンバーがいない所有ワークスペースです。記事全体の元の確認日とキャプチャの対象範囲は維持しています。アカウントや請求の操作は行っていません。",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "アカウント削除 キャンセル",
    "30日 復旧期間",
    "dosya アカウント 復旧",
    "クラウドストレージ アカウント削除"
  ],
  "sourceRevision": 7,
  "sourceHash": "8505dfacfacf4c356fe1b3dede74e98ffdec251bfde91d4f9ef473f4c0f1b1ff"
}
---
アカウント削除を確定すると、**30日**後に削除される予定になります。ファイルはすぐには消去されません。再びサインインすると、dosyaは正確な削除日と残り日数を示すバナーを継続して表示します。キャンセルは明示的に行う必要があります。最後のファイルをダウンロードするためにサインインしても、削除は自動では取り消されません。

予定日の前に**削除をキャンセル**を使ってください。キャンセルすると削除日時と試行回数がクリアされ、未使用の削除コードが無効になります。アカウント、対象のワークスペース、ファイルは維持されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" alt="削除予定日が表示されるバナーとプロフィールの削除キャンセル操作を使って、期限前にアカウント削除を取り消す流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>バナーの削除予定日を読み、削除ページを開いて、30日間の復旧期間内にキャンセルしてください。<a class="workflow-map-full" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 削除を予定したアカウントを使ってください。削除を予約したセッションまたはトークンと、それに紐づく認証情報は有効なままです。その他のブラウザセッション、モバイルトークン、紐づく拡張機能の認証情報は無効になります。削除を予約したブラウザセッションでは、再サインインせずに続けてください。別のデバイスを使う場合は、そのアカウントにサインインしてください。
2. バナーの**アカウントは[日付]に削除される予定です。残り[N]日です。**という表示を読み、日付と日数を確認してください。予定日が当日の場合はその旨が表示されます。バナーの**削除をキャンセル**リンクを選択してください。
3. **プロフィール → アカウントを削除**で**削除を予約しました。**と同じ日付が表示されていることを確認してください。**まだ何も削除されていません。**とも表示されます。
4. **削除をキャンセル**を選択してください。削除を止めるためのメールコードやパスワードの確認は不要です。
5. **削除をキャンセルしました。**と**アカウントは削除されません。**の通知を待ってください。
6. 削除予定の欄が消えることを確認してください。アカウントの状態が更新されると共通のバナーも消えます。一時的に残る場合は一度再読み込みしてください。
7. 目的のワークスペースと、心当たりのあるファイルを開き、引き続きアクセスできることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="削除をキャンセルするアカウントのメールアドレスを確認できる、プロフィールの本人情報。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>再サインイン後にプロフィールのメールアドレスを確認し、目的のアカウントの削除をキャンセルしてください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## キャンセルで維持されるもの

削除のプレビューには、アカウントとともに削除されるワークスペース内のファイル数が、ゴミ箱内のファイルも含めて表示されます。別の人のワークスペースにアップロードしたファイルは削除対象の件数には含まれず、削除済みユーザーを示す識別情報の下に残ります。処理が実行される前にキャンセルすると、アカウントと残っているデータはそのまま維持されます。

アカウント削除を予約すると、復旧期間中に課金されないよう、Stripeのサブスクリプションの即時解約も試みられます。**削除をキャンセルしてもサブスクリプションは再開されません。** アカウントの復旧後、請求画面を開き、新しいサブスクリプションやその他の有料容量が必要か確認してください。

予定日には、毎時間の処理で完全削除が開始される場合があります。アカウントと、他のメンバーがいない所有ワークスペースのデータが削除された後は、サポートもこのキャンセル操作で元に戻せません。期限直前まで待たず、表示された予定日を期限と考えてください。

## トラブルシューティング

**No deletion is scheduled for this account.** は、サーバーに保留中の削除日時がなくなったことを意味します。プロフィールを更新し、サインイン中のメールアドレスを確認してください。削除はすでにキャンセルされたか、完了した可能性があります。

バナーが残っているのにボタンで別のエラーが表示される場合は、通常のサインイン済みブラウザセッションから再試行してください。APIキーではアカウント削除をキャンセルできません。サポートに連絡する場合は、正確な削除予定日とエラー文を記録し、パスワード、削除コード、セッションCookieは含めないでください。

## 操作後の状態

削除のバナーと予定日が消え、アカウントと残っているクラウドファイルに引き続きアクセスできます。請求画面では有料サービスの再開が必要か確認できます。

## 関連ガイド

- [プロフィール設定を更新する](/account/profile-settings)
- [セッションを確認する](/account/sessions)
