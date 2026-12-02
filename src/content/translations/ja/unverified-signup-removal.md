---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "ja",
  "revision": 1,
  "title": "新規登録から24時間以内にメールアドレスを確認する",
  "summary": "メールアドレスで新規登録したアカウントは、24時間未確認のままだと削除されます。対象となるアカウント、期限内に確認する方法、削除後にやり直す方法を説明します。",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/api/src/pages/api/internal/accounts/sweep-unverified.ts（24時間の猶予、毎時のバッチ処理、OAuthの除外）、apps/api/src/pages/api/auth/signup.ts（created_atをリセットせずに未確認の行を再利用）、apps/api/src/lib/oauth.tsとapps/api/src/lib/mobile-oauth.ts（verifyAccountAndClearInheritedPassword）、apps/api/src/lib/account/purge.ts、apps/api/src/lib/email/templates.ts、apps/help/src/content/articles/signin-complete-email-verification.mdと照合してローカルで確認しました。実際の削除を確認するために、アカウントを24時間未確認のまま放置することはしていません。",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "未確認のアカウント",
    "メールアドレス確認 期限",
    "新規登録後 アカウント削除",
    "確認コード",
    "新規登録し直す",
    "メールアドレスの確認"
  ],
  "sourceRevision": 1,
  "sourceHash": "dfd40654abcb0608e6304d637760186cb54a560151f1e46ee31058d3c9dd14df"
}
---
メールアドレスとパスワードで作成した新しいアカウントでは、そのアドレスが本人のものであることを確認する必要があります。メールでお送りするコードを入力するまで、そのアカウントではサインインできません。24時間未確認のままの場合、アカウントは削除されます。

対象になるのは、メールアドレスで新規登録したまま一度も確認されていないアカウントだけです。**Google**、**GitHub**、**Apple**で作成したアカウントは、プロバイダーがすでにアドレスを確認しているため、作成した時点で確認済みとして扱われます。一度確認されたアカウントが、このルールで削除されることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="新規登録する、メールで届いたコードを入力する、コードを再送信するかアドレスを変更する、24時間以内に確認する、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>24時間以内に確認してください。それを過ぎると、メールアドレスで新規登録した未確認のアカウントは削除されます。<a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 未確認の新規登録を削除する理由

未確認のアカウントはサインインできないため、ファイルを保存することも、誰かが使うこともできません。その多くは入力ミスのアドレスや、途中でやめた登録です。残しておくと、そのメールアドレスをふさいだままになり、本来の持ち主を含め誰もそのアドレスで登録できなくなります。1日たったら削除することで、アドレスが再び使えるようになり、使い道のない個人データもdosyaのシステムに残りません。

## 手順：期限までに確認する

1. メールアドレスとパスワードで新規登録します。そのアドレスに6桁のコードがすぐに送信されます。
2. 件名が**Your dosya.dev verification code**のメールを開き、送信者と送信先のアドレスを確認してください。
3. **メールアドレスを確認**でコードを入力し、**メールアドレスを確認**を選択してください。コードの有効期間は10分です。
4. コードの期限が切れた場合や届かない場合は、**コードを再送信**を選択し、最新のメールだけを使用してください。迷惑メールや隔離フォルダーも確認してください。
5. アドレスを間違えて入力した場合は、**別のメールアドレスを使用**を選択し、正しいアドレスで新規登録し直してください。
6. コードが受け付けられると、dosyaは**ようこそ**（または保留中のコードの引き換え）を開きます。これでアカウントは確認済みになり、24時間のルールは適用されなくなります。

再送信の回数制限やコード入力のロックについては、[メールアドレス確認のガイド](/account/signin-complete-email-verification)で詳しく説明しています。

## 24時間の数え方

期限までの時間は、アカウントが最初に作成された時点から数え始めます。同じアドレスで新規登録フォームをもう一度送信しても、やり直しにはなりません。保留中のアカウントを再利用して新しいコードを送信しますが、最初の開始時刻はそのまま変わりません。

期限切れの新規登録は1時間に1回まとめて処理するため、削除は期限から最大で約1時間後になることがあります。アカウントが削除対象として選ばれる前であれば、いつ確認しても削除されません。

間違ったコードを何度も入力すると、確認が最大24時間ロックされることがあります。そのロックが期限を過ぎても続くと、再試行できるようになる前にアカウントが削除される場合があります。その場合は、アドレスが使えるようになってから新規登録し直してください。

## より早い方法：プロバイダーでサインインする

そのアドレスがGoogle、GitHub、Appleのいずれかのアカウントのものであれば、コードを待たずにそのプロバイダーでサインインできます。同じアドレスを使うと、保留中のアカウントがその場で確認済みになります。新規登録時に設定したパスワードは置き換えられるため、以降はプロバイダーでサインインするか、後で新しいパスワードを設定してください。[サインイン方法](/account/identity-and-sign-in)も参照してください。

## 期待される結果

確認済みのアカウントは期限なく残ります。未確認のアカウントは24時間後に、そのアカウント用に作成された空のワークスペースとともに削除され、そのメールアドレスは再び登録できるようになります。

## アカウントが削除された場合

失われて困るものは何もありません。そのアカウントでは一度もサインインできなかったため、ファイルも保存されていません。[アカウントの作成](/account/create-and-verify-account)からもう一度登録してください。同じメールアドレスを使っても構いません。新しいアドレスとして扱われます。ライセンスコードやプロモーションコードを入力していた場合は、確認が済んでからもう一度入力してください。

## 関連ガイド

- [サインイン前にメールアドレスを確認する](/account/signin-complete-email-verification)
- [アカウントの作成とメールアドレスの確認](/account/create-and-verify-account)
- [アカウント情報とサインイン方法を確認する](/account/identity-and-sign-in)