---
{
  "articleId": "hc-extension-destination-missing",
  "locale": "ja",
  "revision": 1,
  "title": "拡張機能の保存先が見つからない場合",
  "summary": "ワークスペースへのアクセス、非表示フォルダーのルール、1時間のフォルダーキャッシュを確認し、キュー内の保存を失わずに選択可能な保存先を探します。",
  "category": "extension",
  "articleSlug": "extension-destination-missing",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/entrypoints/popup/state.ts、apps/extension/src/entrypoints/popup/components/FolderPicker.tsx、apps/extension/src/lib/store/prefs.ts、apps/extension/src/lib/auth/sign-in.ts、apps/extension/src/lib/api/routes.ts、apps/api/src/pages/api/folders/tree.tsのソースをローカルで確認しました。「拡張機能の保存先が見つからない場合」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "拡張機能 保存先が見つからない",
    "ブラウザ拡張機能のトラブルシューティング詳細",
    "dosyaヘルプ",
    "ブラウザからファイルをアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "aad889d7ce0322fdf8f168e03656eafde9efc9947f282ffa7212ddfa5f777d2a"
}
---
保存先が見つからない原因として、選択中のワークスペース、フォルダーの表示設定、ロールの権限、拡張機能の1時間のフォルダーキャッシュが考えられます。選択画面に手動更新の操作はありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" alt="4つのパネルで、選択画面のワークスペースの確認、許可されたフォルダーの検索、1時間のキャッシュの考慮、復旧した保存先のテストを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ワークスペースとフォルダーの表示を確認し、キャッシュされた結果を考慮したうえで、復旧した保存先に問題のない内容を1件保存して確認します。<a class="workflow-map-full" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **Saving to**の下の保存先の行を開き、**Choose a folder**ダイアログに表示されるワークスペースを確認してください。
2. 対象のワークスペースが複数ある場合は、目的のワークスペースに切り替えてください。拡張機能は暗号化された保存先を除外するため、Vaultワークスペースは表示されません。
3. **Search folders**に正確なフォルダー名を入力してください。フォルダーにアクセスが限定されたメンバーには割り当てられたフォルダー以下の階層だけが見え、非表示フォルダーはAPIの結果に含まれません。
4. フォルダーが見つからない場合は、dosyaで同じアカウントを確認してください。ロールに`access_files`が必要で、フォルダーがメンバーのワークスペースの範囲内で表示可能である必要があります。
5. ローカルのフォルダーキャッシュは1時間保持されます。**Refresh**ボタンはありません。キャッシュの期限が切れたら選択画面を閉じて開き直すか、適切な保存先を作る場合は**New folder here**を使ってください。この操作でキャッシュされたツリーが無効になります。
6. 復旧した行を選び、問題のない内容を1件保存してください。プライベートな内容に使う前に、完了した**Recent saves**の項目にそのフォルダー名が表示されることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="拡張機能の限定された保存とフォルダーの権限を説明するdosyaの認可画面。" width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>認可により保存とフォルダー作成が可能になりますが、フォルダーの表示は引き続きワークスペースのメンバーシップとアクセスルールに従います。<a href="/screenshots/extension-consent-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

選択可能なフォルダーが表示され、**Saving to**の保存先になります。または、Vaultの除外、ロールのアクセス権、アクセス範囲の制限、非表示設定、1時間のキャッシュによって表示されない理由が分かります。

選択画面を更新するためだけにサインアウトしないでください。サインアウトすると、トークン、保存先、キャッシュ済みのフォルダーと最近のフォルダー、ブロック済みのオリジン、ローカルのキューにあるキャプチャの行とblobが消去されます。アップロード済みのファイルはdosyaに残ります。

## 関連ガイド

- [ブラウザ拡張機能を再接続](/extension/extension-reconnect)
- [拡張機能の権限を確認](/extension/extension-permissions)
