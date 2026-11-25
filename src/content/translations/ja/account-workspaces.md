---
{
  "articleId": "hc-account-workspaces",
  "locale": "ja",
  "revision": 1,
  "title": "アカウントのすべてのワークスペースを確認する",
  "summary": "自分のワークスペースの一覧で所属先とロールを確認し、ファイルや設定を調べる必要がある場合はワークスペースを切り替えます。",
  "category": "account",
  "articleSlug": "manage-workspaces",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/workspaces.tsx、apps/web/src/lib/workspace-dashboard.ts、apps/api/src/pages/api/workspaces/index.ts、apps/api/src/lib/workspace/member-workspaces.tsと照合して確認しました。確認はローカルで行い、本番環境、データベース、プロバイダーへのリクエストは行いませんでした。",
  "related": [
    "hc-switch-workspaces",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "アカウントのワークスペース",
    "ワークスペースの所属",
    "ワークスペースのロール",
    "クラウドストレージのワークスペース"
  ],
  "sourceRevision": 6,
  "sourceHash": "701035c0ebbbf68e69629588d3b3eb51795c377aa8d97a296ae2ee692039fed6"
}
---
プロフィールの**自分のワークスペース**ページには、アカウント全体の所属先が一覧表示されます。サインイン中のユーザーがアクセスできる、削除処理中ではないすべてのワークスペースが表示され、他の人が所有するワークスペースも含まれます。このページでは、現在のワークスペースの変更や一覧の行からワークスペースを開くことはできません。

各項目にはワークスペース名、アイコン、参加日からの経過時間、ロールのバッジが表示されます。組み込みのバッジは**オーナー**、**管理者**、**メンバー**、**閲覧者**です。ワークスペースで定義されたロールは**カスタムロール**と表示されます。この一覧にはカスタムロールの名前が表示されないためです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" alt="ワークスペースを切り替えて確認する前に、所属先の名前とロールのバッジを確認するアカウント画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず所属先の行を確認し、そのワークスペースのファイルや設定を調べる必要がある場合はワークスペースの切り替えを使ってください。<a class="workflow-map-full" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール**を開き、**自分のワークスペース**を選択してください。スマートフォン幅のWeb画面では、先に**プロフィール**を開き、**自分のワークスペース**の行を選択してください。
2. ワークスペース名とアイコンが、確認したい所属先と一致するか確認してください。一覧はワークスペースの作成日時順で、最近使用した順ではありません。
3. ロールのバッジを確認してください。**オーナー**はオーナー権限を持ち、**管理者**、**メンバー**、**閲覧者**にはそれぞれ異なる権限があります。**カスタムロール**の場合は、そのワークスペースのチーム設定で正確なロール名を確認してください。
4. 覚えのない所属先を調べる場合は、**参加日**の日時を控えてください。
5. 内容を調べるには、メインのワークスペースの切り替えから同じワークスペースを選択してください。ファイル、メンバー、ストレージのルール、共有設定を変更する前に、ワークスペース名をもう一度確認してください。
6. ワークスペースから退出するか、ワークスペースを削除するには、対応する所属先またはワークスペースの操作を使ってください。プロフィールの一覧自体は読み取り専用です。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="アカウント全体のMy workspacesの所属一覧に移動するためのdosyaのプロフィール画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>プロフィールのナビゲーションから<strong>My workspaces</strong>を開くと、現在のワークスペースを変更せずにアカウントの所属先を確認できます。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 一覧に表示されるもの

サーバーは、コンテンツの状態がすでに**deleting**のワークスペースを除外します。通常のブラウザやモバイルのセッションには、現在のユーザーのすべての所属先が返されます。ワークスペースに固定されたAPIキーには固定先のワークスペースだけが返されますが、APIキーを使ったアクセスは通常のプロフィール操作ではありません。

他の人のワークスペースへの所属は、無料プランの作成上限には含まれません。無料プランの上限はアカウントが所有するワークスペースに適用され、所有できるのは最大**3**件です。そのため、このページに3件を超える所属先が表示されることがあります。

## トラブルシューティング

ページに**ワークスペースはありません。**と表示される場合は、プロフィールのヘッダーに表示されるメールアドレスを確認してから再読み込みしてください。ワークスペースが見つからない場合は、所属先から外されたか、削除処理が始まった可能性があります。バッジに**カスタムロール**と表示される場合は、そのワークスペースのチームページを開き、ロール名と権限を確認してください。

覚えのない所属先については、オーナーと招待内容を確認するまで内容を変更しないでください。問題を報告する際は参加日とワークスペース名を伝えてください。

## 確認できること

一覧の各ワークスペースが何かを把握し、表示されたロールを理解できます。さらに確認が必要な場合にだけ、目的のワークスペースに切り替えられます。

## 関連ガイド

- [ワークスペースを切り替える](/account/switch-workspaces)
- [ワークスペースから退出する、またはワークスペースを削除する](/workspaces/member-removal)
