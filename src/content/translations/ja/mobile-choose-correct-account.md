---
{
  "articleId": "hc-mobile-choose-correct-account",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで正しいアカウントを選ぶ",
  "summary": "モバイルでサインイン中のメールアドレスと使用中のワークスペースを確認し、キャッシュされたファイル、バックアップの状態、プッシュ通知の振り分けを引き継がずに安全にアカウントを切り替えます。",
  "category": "account",
  "articleSlug": "mobile-choose-correct-account",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/settings.tsx、apps/mobile/app/profile.tsx、apps/mobile/src/files/WorkspaceSwitcher.tsx、apps/mobile/src/auth/authStore.ts、apps/mobile/src/auth/purge.ts、workspace-store testsを使ってローカルで確認しました。実際のアカウント切り替えは行っていません。",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイル 正しいアカウント 選択",
    "モバイルの設定と権限の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6105c55d4f89082379e031b5d2d004571e12cfbaa7b72085b94f40d9203ea026"
}
---
dosyaモバイルで同時にサインインできるアカウントは1つです。アップロード、非公開通知の表示、バックアップの設定を行う前に、アカウントカードとワークスペースを確認してください。

<figure class="help-screenshot"><a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp" alt="設定でのメールアドレス確認からワークスペースの選択、アカウントが違う場合にサインインし直すまでの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>アップロードとバックアップの保存場所となるワークスペースを選ぶ前に、アカウントを確認してください。<a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **設定**を開きます。上部のアカウントカードには現在の名前とメールアドレスが表示されます。カードを選ぶと、同じアカウントの**プロフィール**が開きます。
2. **ワークスペース**で**自分のワークスペース**を選択します。この画面は読み取り専用で、各ワークスペースについて、**オーナー**、**管理者**、**メンバー**、**閲覧者**のいずれかのロールと参加日時が表示されます。
3. タブに戻り、ヘッダーのワークスペース名を確認します。タップして**自分のワークスペース**を開き、目的のワークスペースを選択します。選択したワークスペースは次回以降の起動に備えて安全に保存されます。
4. メールアドレスが違う場合は**設定**に戻り、**サインアウト**を選択します。サインアウトせずにアカウントを切り替える選択画面はありません。
5. **おかえりなさい**で**Googleで続ける**、**Appleでサインイン**、**GitHubで続ける**を選ぶか、正しい**メール**と**パスワード**を入力します。**前回使用**はこの端末で以前に成功した方法を示しますが、どのプロバイダーアカウントが選ばれるかを保証するものではありません。
6. 認証と必要な2段階認証を終えたら、バックアップの再開やファイルを開く前に、アカウントカードとワークスペース一覧を再確認してください。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="アカウントとワークスペースの確認に関連するdosyaモバイルの案内。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>サインイン中のアカウントを確認する前に、最新のモバイルページからインストールしてください。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

ワークスペースの切り替えとアカウントの切り替えでは影響が異なります。ワークスペースを変更してもセッションは維持され、**ワークスペースを切り替え中…**の画面が2秒間表示されます。別のアカウントにサインインすると、以前のアカウントのクエリキャッシュが直ちに消去され、使用中のワークスペース、アップロードキュー、バックアップ履歴と設定、連絡先の状態、音声履歴、Vaultセッション、キャッシュされたデータ、iOSファイルプロバイダーのリンクが削除されます。

## 期待される結果

**設定**のメールアドレス、**自分のワークスペース**の項目、ヘッダーに表示されるワークスペースがすべて目的のアカウントに属しています。新しいアップロードとアカウント全体への通知には、このセッションが使われます。

## トラブルシューティング

**プロバイダーで別のアカウントが選ばれた場合。** サインアウトし、同じプロバイダーを開き直して、プロバイダーのアカウント選択画面を使ってください。dosyaの画面内ではGoogle、Apple、GitHubの選択を変更できません。

**ワークスペースが表示されない場合。** まずサインイン中のメールアドレスを確認してください。次に**自分のワークスペース**を更新します。**再試行**とともに表示される**ワークスペースを読み込めませんでした。**は読み込みの問題を示し、**ワークスペースはありません。**はAPIからワークスペースが返されなかったことを示します。

**アカウント切り替え後に以前の内容が一瞬表示される場合。** 画面の使用をやめ、アプリを再起動してください。実装上、新しいセッションを表示する前にメモリ内の応答が消去され、その後、永続的なアカウントデータの削除が可能な範囲で行われます。

## 関連ガイド

- [確認済みのモバイルクライアントをインストール](/account/mobile-install)
- [アカウント変更後に権限を確認](/account/mobile-permissions)
