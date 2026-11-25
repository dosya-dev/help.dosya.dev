---
{
  "articleId": "hc-desktop-search-shortcut",
  "locale": "ja",
  "revision": 1,
  "title": "キーボードでデスクトップ検索を使う",
  "summary": "Command-KまたはControl-Kでワークスペース検索を開き、250 msのライブ検索を使い、結果の種類を絞り込んで該当する項目に安全に移動します。",
  "category": "desktop",
  "articleSlug": "desktop-search-shortcut",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/components/layout/AppShell.tsx、apps/desktop/src/renderer/pages/SearchPage.tsx、apps/desktop/src/main/menu-template.ts、apps/desktop/tests/e2e/search-shortcut.spec.tsをローカルで確認しました。本番環境の検索データには問い合わせていません。",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップ検索 ショートカット",
    "デスクトップのナビゲーションと通知",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "3e10f8db5d41f6b151f0f4c7e925d171367a7c4fd27c3eb8a5b83d4e9e24e7ff"
}
---
サインイン済みのデスクトップ画面では、dosyaの検索にmacOSでは`⌘K`、それ以外では`Ctrl+K`が割り当てられています。検索結果は現在のワークスペースから取得され、ファイル、フォルダー、共有、ファイルリクエストに分かれます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" alt="Command-KまたはControl-K、フォーカスされたSearch files欄、250ミリ秒の検索遅延、結果の確認後にフォルダーへ移動する流れを示す4つの図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ワークスペース検索を開いて特徴的な語句を入力し、結果の種類を確認してからファイルの行を選んでフォルダーに移動します。<a class="workflow-map-full" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**はじめる前に**

- dosyaのメインウィンドウにフォーカスを置き、サイドバーで対象のワークスペースを確認してください。
- 共通ショートカットはサインイン済みの画面で使用できます。サインアウト画面では動作しません。

## 手順

1. macOSでは`⌘K`、WindowsとLinuxでは`Ctrl+K`を押します。アプリケーションメニューの**「dosya」を検索…**でも同じ操作ができます。
2. `/search`が開き、**ファイル、フォルダー、共有を検索…**欄にフォーカスが移ることを確認します。サイドバーの**検索中…**の横にも、各プラットフォームのショートカットが表示されます。
3. 特徴的な名前の全部または一部を入力します。入力するとURLが更新され、250 msの間入力が止まるとワークスペース内を検索します。Enterを押すとすぐに検索できます。
4. 結果の件数を確認し、**すべて**、**ファイル**、**フォルダー**、**共有**、**リクエスト**のいずれかで絞り込みます。各バッジにはそのグループの一致件数が表示されます。
5. 種類と識別に役立つメタデータを確認してから、該当する行を選択します。ファイルの検索結果を選ぶと、ビューアーが直接開くのではなく、そのファイルを含むフォルダーに移動します。
6. 結果がない場合は、`X`で入力欄をクリアし、現在のワークスペースを確認して、より幅広い語句を試します。検索欄が空の場合、検索リクエストは送信されません。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Command-KまたはControl-Kの共通検索ショートカットを使えるdosyaデスクトップの概要画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosyaのウィンドウにキーボードフォーカスがある場合、サインイン済みのダッシュボードや階層の深いページからショートカットを使えます。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

ワークスペース内のファイル、フォルダー、共有リンク、ファイルリクエストから一致する結果が返されます。結果を選択すると、さらに確認できるようデスクトップ内の該当する場所に移動します。

`Cmd/Ctrl+K`を押しても反応しない場合は、サインイン済みのdosyaウィンドウに再びフォーカスを置き、**「dosya」を検索…**を使ってください。OSのショートカットや前面の別のアプリがdosyaより先にキー入力を受け取る場合があります。

## 関連ガイド

- [デスクトップのシステムトレイを使う](/desktop/desktop-system-tray)
- [デスクトップの更新を確認する](/desktop/desktop-check-updates)
