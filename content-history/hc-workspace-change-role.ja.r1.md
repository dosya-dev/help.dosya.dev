---
{
  "articleId": "hc-workspace-change-role",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースメンバーのロールを変更する",
  "summary": "別のメンバーのロールを権限の上限を守って変更し、新しいアクセスとロール変更通知がいつ反映されるかを確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-change-role",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にチームのロール選択、ロール付与の処理、メンバー更新API、通知カタログ、権限の上限と通知のテストをローカルで確認しました。本番環境のメンバーやワークスペースは変更していません。",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "ワークスペース ロール変更",
    "チーム 権限変更",
    "メンバー アクセス ロール",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "3e292b5eee03108872a239b978c7caddca09924776a400d0328e994b9a9bea46"
}
---
ロールを変更すると、メンバーのワークスペース権限の組み合わせが置き換わります。昇格によって多くのファイルや管理操作が見えるようになり、権限を下げるとアップロード、共有、ダウンロード、ページ、プロトコルへのアクセスが直ちに失われることがあります。カスタムロールは名前だけに頼らず、実際の権限を確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" alt="対象の選択、割り当て可能なロールの確認、アクセスの保存、受信者への通知を示すメンバーロール変更の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ロール管理者が別のメンバーに割り当て可能なロールを選び、その人のセッションから変更後の権限を確認します。<a class="workflow-map-full" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ロールを変更できる人

操作するアカウントには対象のワークスペースで**ロールを管理**が必要です。**チーム**ページ自体にも**チームへのアクセス**と**チームメンバーを表示**が必要です。ロール選択は別のオーナーではないメンバーの行だけに表示され、自分の行と現在のオーナーの行はラベルのままです。

dosyaは権限の上限を適用します。対象ロールで有効なすべての権限を、割り当てる人も持っている必要があります。このルールは組み込みロールとカスタムロールの両方に適用されます。所有権は別の移譲操作で変更するため、**オーナー**は割り当て可能な選択肢に現れません。

権限を下げる前に、別の信頼できる人が引き続き**ロールを管理**を保持することを確認してください。ユーザーは自分のロールを変更できないため、管理アクセスを失うと同じアカウントから復元できません。

## 手順

1. 正しいワークスペースに切り替え、**チーム**を開きます。
2. **メンバー**で名前とメールアドレスから対象者を探します。**自分**の行は使用しないでください。
3. **ロール**列の**_メンバー名_のロール**選択欄を開きます。
4. 目的の組み込みロールまたはカスタムロールを選びます。自分の権限を超えるロールは表示されないか無効になっています。
5. メンバーと新しいロールを示す**ロールを更新しました。**のメッセージを待ちます。
6. 開いているdosyaのタブを再読み込みしてもらい、引き続き可能な操作とできなくなる操作を1つずつテストします。

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="オーナー以外のメンバーの横にロール選択、その下にワークスペース全体のアクセス状態を表示するチームメンバー一覧。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ロール選択では、メンバー資格を削除したり既存のフォルダー制限を解除したりせずに権限を変更します。<a href="/screenshots/workspace-team-overview-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## メンバーに生じる変更

新しいロールは直ちに保存されます。対象メンバーには重要なアプリ内通知、メール、有効な場合はプッシュ通知が届きます。通知には変更前後のロール、操作した人、利用可能になったアクセス、失われた権限が記載されます。ワークスペース管理者には別のアプリ内記録が届きます。

`role_id`だけを変更してもメンバーの**フォルダーに制限**設定は維持されます。そのためロール権限とフォルダー制限は同時に適用され、より広いロールを選んでも割り当てられたフォルダーの範囲を超えることはありません。

開いているクライアントは古い権限の結果を短時間保持することがあります。メンバー通知には再読み込みの依頼が明記されており、分散された権限キャッシュの反映にはおよそ60秒かかる場合があります。正しいロールでも以前と同じ動作をする場合は1分待って再読み込みし、代表的な操作を1つ再度試してください。

## 変更が拒否された場合

- **You don't have permission to manage this member**は操作する人に**ロールを管理**がないことを示します。
- **You don't have permission to assign this role**は選択したロールに操作する人が持たない権限が少なくとも1つ含まれることを示します。オーナーに変更を依頼するか、より限定的なロールを選んでください。
- **You cannot change your own role**は自分での権限昇格や誤ったアクセス喪失を防ぎます。別の権限のあるアカウントを使用してください。
- **Ownership is transferred, not assigned. Use the transfer control.** このロール一覧ではなくワークスペースの所有権移譲を使用してください。
- **Cannot change the workspace owner's role. Transfer ownership first.** 移譲を完了し、必要に応じて以前のオーナーのロールを変更してください。
- **Invalid role**は削除されたロールか、別のワークスペースのカスタムロールを示す場合があります。**チーム**を再読み込みして現在の一覧から選んでください。

ロール変更は、引き続き**ロールを管理**を持ち、権限の上限を満たす別のメンバーが元に戻せます。その間に削除されたアクセスは、許可されたロールが再び割り当てられるまで利用できません。

## 期待される結果

メンバー行に選択したロールが表示され、許可される操作は現在の権限に一致し、フォルダーの境界は設定どおり維持されます。メンバーにはアクセス変更を説明する通知が届きます。

## 関連ガイド

- [ワークスペースのロール](/workspaces/roles)
- [チームメンバーを招待する](/workspaces/invite-team)
