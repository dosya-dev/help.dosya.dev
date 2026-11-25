---
{
  "articleId": "hc-workspace-pending-invites",
  "locale": "ja",
  "revision": 1,
  "title": "保留中のワークスペース招待を確認する",
  "summary": "有効なワークスペース招待の受信者、招待者、ロール、有効期限を確認し、重複を作らずに再送、コピー、無効化します。",
  "category": "workspaces",
  "articleSlug": "workspace-pending-invites",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にチームUIと一覧取得エンドポイント、招待の作成・再送・無効化・承認処理、ワークスペースのメンバー上限の処理、招待テストをローカルで確認しました。本番環境の招待は照会していません。",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "保留中 ワークスペース招待",
    "チーム 招待 確認",
    "ワークスペース 招待 無効化",
    "クラウドストレージ メンバー"
  ],
  "sourceRevision": 6,
  "sourceHash": "2cc886f78f3ee8286164c0d8e7163147335e5fd15c606a23ac60a51fc2bc1d6e"
}
---
**保留中の招待**には現在操作できるメール招待が表示されます。未承認、未無効化、期限内のレコードだけが含まれます。届かなかったリンクの送信、誤ったアクセスの取り消し、招待の再発行が必要かどうかの判断に使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" alt="受信者、招待者、ロール、有効期限を照合し、コピー、再送、無効化を判断する保留中のワークスペース招待の確認。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>各行の情報を使い、そのメール招待を維持、送信、再送、取り消しできます。<a class="workflow-map-full" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 一覧の内容

正しいワークスペースを開き、**チーム**を選択します。**保留中の招待：N人**の見出しには有効なメール招待の件数が表示されます。各行には次の情報があります。

- 正規化された受信者のメールアドレス
- **招待者**と送信者名。名前がない場合は**不明なユーザー**
- **有効期限**と残りの日数、時間、または分数
- 作成時に割り当てた組み込みロールまたはカスタムロール
- **リンクをコピー**、**再送信**、**招待を取り消す**の操作

ページには送信日ではなく期限までの残り時間が表示されます。メール招待の有効期間は最初の発行から7日間です。期限切れの行はチームAPIの一覧から除外され、承認されると受信者は**メンバー**に移ります。

この一覧の閲覧には**チームへのアクセス**と**チームメンバーを表示**が必要です。送信、再送、無効化には別途**メンバーを招待**が必要です。ボタンが見えてもサーバーの権限チェックは省略されません。

## 手順

1. **チーム**の見出し付近にあるワークスペースのバッジを確認します。
2. **保留中の招待**の各メールアドレスを、ワークスペースへのアクセスが必要な人と照合します。
3. ロールのバッジがその人に必要なアクセスに合っているか確認します。保留中の行のロールは編集できません。
4. **招待者**と**有効期限**を確認し、アクセス申請がまだ必要か判断します。
5. 正しい招待は保留のままにするか、**リンクをコピー**を使うか、再送の5分間の待機後に**再送信**を選択します。
6. アドレスまたはロールが誤っている場合は**招待を取り消す**を選択し、**招待を無効化**ダイアログを確認して**招待を取り消す**を確定します。
7. 前の行が無効化または期限切れになった後にのみ**ワークスペースに招待**を使用します。

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="チームページの保留中の招待欄。アクティブな受信者、ロールのバッジ、有効期限の残り時間、3つの招待操作を表示しています。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>手動で送るにはリンクをコピーし、メールを再送するには再送信を、招待を直ちに無効にするには招待を取り消す操作を使用します。<a href="/screenshots/workspace-team-overview-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 適切な操作を選ぶ

**リンクをコピー**は同じ承認URLをクリップボードにコピーします。URLは誰でも開けますが、承認は招待先メールアドレスに紐付きます。別のアドレスでサインインしているユーザーには両方のアカウントを示すメッセージが表示され、正しいアカウントでサインインする必要があります。

**再送信**は既存の招待を再送します。トークン、メールアドレス、ロール、元の有効期限は変わりません。同じ招待は5分以内に再送できません。

**招待を取り消す**は取り消しの時刻を記録し、元に戻せません。リンクは直ちに使えなくなり、後から開くと**This invite has been revoked**が表示されます。メールアドレスが既存のdosyaアカウントに属する場合はアプリ内で取り消しが通知されます。アカウントのない人には追加の取り消しメールは届きません。

同じワークスペースとメールアドレスに対する2件目の有効な招待は**An invite is already pending for this email**として拒否されます。すでに**メンバー**にいるアドレスへの招待は**This person is already a member**を返します。期限切れ、無効化済み、または承認済みの行は、その人がメンバーでなくなった後に新しいトークンの招待に置き換えられます。

保留中の行はメンバーの席を予約しません。無料プランのワークスペースではオーナーを除き5人のメンバーを追加でき、承認時の書き込みでこの上限が一体の処理として確認されます。不要な招待を確認してください。ただし承認済みの受信者に**Free plan workspaces can have at most 5 members. Upgrade to add more.**が表示された場合は、アップグレードかメンバーの削除が必要です。

## 期待される結果

残った各保留行に有効な受信者と適切なロールがあり、期限を把握でき、不要なリンクは承認前に無効化されています。正しい招待は重複しない状態です。

## 関連ガイド

- [ワークスペースのロール](/workspaces/roles)
- [チームメンバーを招待する](/workspaces/invite-team)
