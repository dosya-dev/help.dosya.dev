---
{
  "articleId": "hc-desktop-vault-members",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリでVaultのメンバーを確認する",
  "summary": "Vaultのメンバーを確認し、既存のdosyaユーザーを招待する方法、鍵をローテーションしてアクセスを取り消す方法と、必要な権限や制限を説明します。",
  "category": "desktop",
  "articleSlug": "desktop-vault-members",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/components/vault/VaultMembers.tsx、apps/desktop/src/renderer/lib/vault/engine.ts、packages/e2ee-client/src/workspace.ts、apps/api/src/pages/api/e2ee/role-gates.unit.test.tsをもとにローカルで確認しました。本番環境の動作はテストしておらず、本番操作も行っていません。",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "デスクトップ Vault メンバー",
    "デスクトップアプリのVault",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "97f52ea45d08fc6f8de660c77947a6773acf807c7924865f1d92794bc04069e4"
}
---
**メンバー**ダイアログには、選択したスペースを開くための暗号鍵を持つアカウントが表示されます。共有すると、既存のdosyaユーザーの公開暗号鍵でスペース鍵が封印されます。dosyaはスペース鍵を知ることなく、封印されたアクセス権を保存します。

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp" alt="デスクトップ版Vaultのメンバー一覧、メール招待欄、アクセス取り消しの確認画面を示す手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>暗号化されたアクセス権を付与または取り消す前に、選択したスペース名とメンバーのメールアドレスを確認してください。<a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

- Vaultのロックを解除し、目的のスペースを開いてください。ダイアログのタイトルには**メンバー：「_スペース名_」**と表示されます。
- 相手はdosyaアカウントとE2EEのIDをすでに持っている必要があります。鍵の一覧にそのメールアドレスのIDがない場合、アプリは**そのユーザーはまだ暗号化を設定していません**と表示します。
- ストレージワークスペースに紐づくスペースでは、閲覧に**view_team_members**、招待に**invite_members**、他のメンバーのアクセス取り消しに**manage_roles**が必要です。ワークスペースに紐づかない従来のスペースには参照するロールがないため、暗号化スペースのメンバー資格が使われます。
- Vaultに個別のプラン制限はありません。これらの操作はワークスペースのロールと現在のスペースのメンバー資格によって制御されます。

## 手順

1. 開いているスペースで**メンバー**をクリックします。自分のメールアドレスを探します。一覧では**自分**と表示され、その行に取り消しボタンは表示されません。
2. 招待するには、**チームメイト：teammate@example.com**欄に相手のアカウントのメールアドレスを正確に入力し、**招待**を選択します。Enterキーでも同じ操作ができます。
3. 共有する前に、別の連絡手段で本人を確認してください。ダイアログには**アクセスは初回利用時の信頼に基づいて許可されます。連絡先の本人確認は別の手段で行ってください。鍵の透明性による自動保護は今後導入予定です。**という警告が表示されます。
4. 新しいメールアドレスが一覧に表示されたことを確認します。受信者のデスクトップアプリでメンバー一覧が更新されると、**自分に共有されたスペース**にスペースが表示されます。平文ファイルがメールで送信されることはありません。
5. 別のメンバーを外すには、**アクセスを無効化**を選択して**アクセスを無効化しますか？**を読み、メールアドレスとスペース名の両方を確認してから**無効化**を選択します。

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="権限のある各メンバーに対して個別に封印された暗号化スペース鍵を示すVaultの概要図。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>権限のある各メンバーには、スペースの平文の暗号鍵ではなく、封印された鍵のアクセス権が渡されます。<a href="/screenshots/vault-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## アクセス取り消しによる変更

アクセスを取り消すとスペース鍵がローテーションされ、残りの各メンバーに対してファイルとフォルダーのレコードが再封印されます。そのため大きなスペースでは処理にしばらく時間がかかることがあります。一覧が更新されるまでdosyaを開いたままにしてください。外されたメンバーは今後のコンテンツを読めなくなりますが、それ以前にダウンロードしたものは手元に残り、回収できません。

サインイン中のメンバーは自分のアクセスを取り消せません。デスクトップ画面の自分の行には**アクセスを無効化**が表示されず、暗号化クライアントもローテーションを送信する前に自分自身の取り消しを拒否します。別の現在のメンバーは一覧からスペースの作成者を選択できますが、ローテーションのエンドポイントは**The creator of this workspace cannot be revoked**と返して要求を拒否します。アクセスの取り消しはセキュリティに関わる操作で、自動的には元に戻りません。誤って外した場合は、新しい封印鍵でアクセス権を再付与する必要があります。

## トラブルシューティング

- **You don’t have permission to view members of this workspace**: ワークスペースの管理者に**view_team_members**の付与を依頼してください。
- **You don’t have permission to add members to this workspace**: オーナーまたはロール管理者に**invite_members**を付与してもらうか、招待を依頼してください。
- **You don’t have permission to remove members from this workspace**: 現在のロールに**manage_roles**がありません。
- **無効化できませんでした。**の場合、既存のメンバー資格は維持されます。接続または権限が回復してから再試行してください。鍵のローテーションが完了したとは限りません。
- **メンバーはまだいません**は、一覧の要求で表示可能な行が返されなかったことを意味する場合があります。引き続きメンバーであることを確認し、スペースを開き直してから、アクセス権を付与してください。

## 操作後の状態

一覧に完了したアクセス権の付与または取り消しが反映されます。招待されたユーザーは自分の鍵を通じて暗号化されたアクセス権を取得します。鍵のローテーションが成功すると、取り消されたアカウントは今後スペースにアクセスできなくなりますが、以前に書き出したコピーはdosyaの管理外に残ります。

## 関連ガイド

- [Vaultの仕組み](/files/vault-overview)
- [Vaultを復旧する](/files/vault-recovery)
