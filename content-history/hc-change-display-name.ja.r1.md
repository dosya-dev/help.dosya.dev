---
{
  "articleId": "hc-change-display-name",
  "locale": "ja",
  "revision": 1,
  "title": "アカウントの表示名を変更する",
  "summary": "すべてのワークスペースに表示される氏名を更新し、80文字の上限を確認して、メールアドレスやパスワードを変更せずに保存結果を確かめます。",
  "category": "account",
  "articleSlug": "change-display-name",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/identity.tsx、apps/api/src/pages/api/me/name.ts、packages/shared/src/validation/policy.ts、apps/api/src/pages/api/me/name.unit.test.tsを使いローカルで確認しました。本番環境や認証プロバイダーにはリクエストを送信していません。",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "表示名 変更",
    "dosya 氏名",
    "アカウント プロフィール 名前",
    "クラウドストレージ アカウント"
  ],
  "sourceRevision": 6,
  "sourceHash": "a21f275c32bdebad7598a8fc022c1b4fcfdaea8caa1da5bf29edec9c4d3c56ef"
}
---
dosyaの表示名は**プロフィール → 基本情報**にある**氏名**です。この名前はすべてのワークスペースでチームメイトに表示されるため、一度保存すると、このアカウントの名前が表示されるすべての場所で変わります。アカウントのメールアドレス、サインインパスワード、ワークスペースやファイルの所有権は変更されません。

名前にはスペース、アポストロフィ、ハイフン、Unicode文字を使用できます。dosyaは前後の空白と不可視の書式文字を取り除き、保存する文字列を正規化します。上限は**80文字**です。空または不可視文字だけの場合は**名前を入力してください。**が返され、上限を超えると**Name is too long (max 80 chars)**が返されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/change-display-name-workflow-map-2026-10-14.webp" alt="プロフィールの本人情報で氏名を変更し、アカウント全体に表示される名前を保存する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>氏名</strong>を編集して一度保存し、<strong>メールアドレス</strong>を変更せずにアカウントのヘッダーを確認してください。<a class="workflow-map-full" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → 基本情報**を開いてください。Web版のコンパクトなレイアウトでは**プロフィール**を開き、**基本情報**を選択してください。
2. 現在の名前の下にあるメールアドレスを確認し、目的のアカウントを編集していることを確かめてください。
3. **氏名**にチームメイトに見せる名前を入力してください。正規化後の名前は80文字以内にしてください。
4. 欄の横にある**保存**を選択してください。
5. **保存済み**と**名前を更新しました。**の確認通知を待ってください。
6. **基本情報**を再読み込みし、他のメンバーがアカウント名を確認できるワークスペースを開いてください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="アカウントの氏名欄、保存ボタン、変更されないメールアドレス行がある本人情報設定。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption><strong>氏名</strong>欄では共通のアカウント名を変更できます。別の<strong>メールアドレス</strong>行はサインインと請求に使うアドレスのままです。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 保存後に変わること

更新した値はユーザーアカウントに保存され、ブラウザとモバイルの認証用にキャッシュされた本人情報は無効になります。そのため、次に本人情報を読み込む際、各クライアントで新しい名前が返されることがあります。既存のセッションはサインインしたままです。

名前はワークスペースのメンバー一覧、招待、共有アクティビティ、その他の共同作業画面に表示されることがあります。アカウントの属性なので、ワークスペースごとに別の個人表示名を設定することはできません。

## トラブルシューティング

**保存**を選んでも何も起こらない場合は、空白だけの入力を削除してください。名前が長すぎて拒否された場合は、80文字以内に短くしてください。リクエストが失敗すると**アップデートできませんでした。**に続いてサーバーのメッセージが表示されます。具体的な理由がない場合は**変更を保存できませんでした。**が表示されます。

開いている画面に古い名前が残る場合は、成功通知の後にその画面を更新してください。メールアドレスが変わった場合や確認コードを求められた場合は、別のメールアドレス変更操作を行っています。続ける前にその操作をキャンセルしてください。

## 操作後の状態

更新後の表示名は再読み込み後や共同作業の画面に表示されます。サインイン用メールアドレスと有効なセッションは変わりません。

## 関連ガイド

- [プロフィール設定を更新する](/account/profile-settings)
- [セッションを確認する](/account/sessions)
