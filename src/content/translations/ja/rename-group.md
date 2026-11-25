---
{
  "articleId": "hc-rename-group",
  "locale": "ja",
  "revision": 1,
  "title": "整理用グループの名前を変更する",
  "summary": "dosya Desktopで個人用グループの名前を変更し、ピン留めしたファイルやフォルダーを維持します。名前の長さ、アクセス権、保存に関する問題にも安全に対処できます。",
  "category": "files",
  "articleSlug": "rename-group",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/desktop/src/renderer/pages/GroupsPage.tsx、apps/desktop/src/renderer/lib/groups-api.ts、apps/mobile/app/groups.tsx、apps/mobile/src/groups/api.ts、apps/web/src/components/files-sidebar.tsx、apps/api/src/pages/api/groups/[id].ts、apps/api/src/pages/api/groups/[id].unit.test.tsの実装を確認しました。本番環境で名前の変更は行っていません。",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "グループ 名前変更",
    "お気に入り グループ",
    "dosya ヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "1c0aa5f37e79914837af1afdc8f5d4b674bce53581525d2e1956b14c1d9f88fe"
}
---
グループは個人用のショートカットです。同じワークスペースに複数の人が所属していても、作成者だけがそのグループを見られます。名前を変更しても表示名が変わるだけで、ピン留めしたファイルやフォルダーはそのまま残ります。

現在、名前を変更する操作は**「dosya」デスクトップ**にあります。ブラウザのサイドバーやモバイルの**自分のグループ**画面ではグループを作成、表示、削除できますが、現在は名前を変更できません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-group-workflow-map-2026-10-14.webp" alt="dosya Desktopのグループ画面から名前の入力欄と保存用のチェックマークに進む手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>個人用ショートカットの名前を変更し、保存前後の項目数を比較します。<a class="workflow-map-full" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp">画像を原寸で開く</a>。</figcaption></figure>

## 始める前に

- dosya Desktopを開き、正しいワークスペースを選んで、サイドバーの**グループ**を選択します。
- グループの現在の項目数を控えます。グループには、そのワークスペース内の異なる場所にあるファイルやフォルダーを含められます。
- アカウントが引き続きワークスペースに所属し、ファイル画面へのアクセス権とグループの所有権を持っている必要があります。ワークスペースのオーナーや管理者でも、他の人のグループは編集できません。

## 手順

1. グループのカードを探し、ツールチップに**名前を変更**と表示される鉛筆ボタンを選択します。
2. その場に表示される名前の入力欄のテキストを置き換えます。名前を送信するとき、先頭と末尾の空白は取り除かれます。
3. 空白を取り除いた名前は1〜100文字にしてください。空欄または100文字を超える場合、チェックマークは無効になります。
4. チェックマークを選んで保存します。空欄でなければEnterキーでも送信できます。EscapeキーまたはXボタンで編集をキャンセルできます。
5. グループ一覧が更新されるのを待ち、名前を変更したカードを開き直すか確認します。

サーバーは空欄に「Group name is required」、101文字の名前に「Group name too long」を返します。グループが存在しない、削除された、または他の人のものである場合は「Group not found」、ワークスペースの元メンバーには「Access denied」が返されます。デスクトップアプリのエラー通知にはサーバーのメッセージが表示され、修正を続けられます。

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="個人用グループを識別し、名前の変更前後にピン留めした項目数を比較するためのグループ画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>名前の変更後も、色付きの点と項目数で同じ個人用グループを確認できます。<a href="/screenshots/organize-create-group-2026-10-12.webp">画像を原寸で開く</a>。</figcaption></figure>

## 操作後の確認

カードに空白を取り除いた新しい名前が表示されます。色、項目数、ファイルとフォルダーのピン留め、元の保存内容は変わりません。名前の変更によってデータが移動したり、他の人のファイルへのアクセス権が変わったりすることはありません。

グループ名には個別の取り消し履歴がありません。誤った名前を保存した場合は、もう一度**名前を変更**を選び、以前の名前に戻してください。

## うまくいかないとき

**名前の変更が見当たらない場合：** dosya Desktopを使ってください。確認したリリースでは、ブラウザとモバイルのグループ画面にこの操作はありません。

**グループが見当たらない場合：** 現在のワークスペースとサインイン中のアカウントを確認してください。グループはユーザーごとに異なるため、アカウントを切り替えると別の一覧が表示されます。

**保存に失敗し、以前の名前が残っている場合：** 長さを修正するか、接続が回復してから再試行してください。APIはリクエストが成功した後にだけ名前を更新するため、保存が拒否されても名前が途中まで変更されることはありません。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルを検索する](/files/search-files)
