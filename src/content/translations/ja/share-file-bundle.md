---
{
  "articleId": "hc-share-file-bundle",
  "locale": "ja",
  "revision": 1,
  "title": "複数のファイルを1つのリンクで共有する",
  "summary": "同じワークスペースのファイルを最大100件選び、Webで1つのバンドルURLを作成し、受信者向けページに目的のファイルだけが表示されることを確認します。",
  "category": "sharing",
  "articleSlug": "share-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/share-modal.tsx、apps/api/src/pages/api/files/share-bundle.ts、apps/api/src/lib/share/lock-gate.ts、apps/api/src/lib/share/access.bundle-lock.unit.test.tsの実装をローカルで確認しました。本番環境ではバンドルを作成していません。",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "ファイルバンドルを共有",
    "複数ファイルを1つのリンクで共有",
    "クラウドファイルのバンドル",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "a17eef17d46eeb6b4b254b3293ec3c5b123282e8512534e5df7f0e1678cbc57a"
}
---
バンドルは選択した複数のファイルを1つのURLと1つのアクセスポリシーで共有します。別々のリンクを管理しにくい場合はdosyaのWeb版ファイル画面から作成してください。現在のモバイルの作成シートは1件のファイルまたはフォルダーを対象とするため、複数ファイルのバンドルはWebで作成します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" alt="複数ファイルの選択、1つのShareダイアログ、選択したファイルを表示する受信者向けページを示すWebのバンドル作成手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルをまとめて公開する1つのアドレスを生成する前に、選択内容全体を確認してください。<a class="workflow-map-full" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## バンドルのルール

バンドルには同じワークスペースの重複しない削除前のファイルを1〜100件含められます。ファイルとフォルダーは混在できず、メンバーに割り当てられたフォルダー階層の範囲外のファイルも含められません。ファイル画面のツールバーは混在選択を防ぎます。APIも別のワークスペースの項目を**All files must be in the same workspace**、存在しない、重複、削除済み、非表示の項目を**Some files were not found**として拒否します。

送信者には**共有リンクを作成**が必要です。ワークスペースのポリシーによってリンク作成が無効になったり、8文字以上のパスワードが必須になったり、有効期限が短縮されたりする場合があります。無料プランの作成者が持てる有効なリンクは5件で、より長い期間を選んでも有効期間は最大7日です。

## 手順

1. Webアプリで、すべての項目が含まれるワークスペースの**ファイル**を開いてください。
2. この送付に必要なファイルだけを選択してください。選択したフォルダーはすべて外してください。フォルダーには専用のフォルダーリンクが必要です。
3. 一括操作の**共有**を使用してください。ダイアログには**N件のファイル・すべてを同じリンクで共有**と表示されます。
4. 自分で送付するURLには**リンクで共有**、最大50人の受信者を入力する場合は**メールで共有**を選択してください。
5. **有効期限**と任意のパスワードを設定してください。受信者を指定する場合はメールのタブで**これらの人だけが開けます。**を有効にしてください。
6. 送信前に選択件数を再確認し、**リンクを生成**または**送信**を選択してください。
7. リンクのみのバンドルでは**共有リンクを作成しました**からアドレスをコピーしてください。メールで送付する場合は**N人の宛先と共有しました。**または一部送信の通知を待ってください。
8. サインアウトしたブラウザでバンドルURLを開き、表示されるすべてのファイル名を手順2の選択内容と比較してください。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="複数ファイルのリンクについて、閲覧数とダウンロード数の合計およびバンドルのアクセスイベント一覧を示す画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>バンドルは1件の共有記録として追跡されるため、リンクのアクティビティはまとめた送付へのアクセスを示します。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 作成後の変化

バンドルに含まれる項目はURLの作成時に保存されます。後から別のファイルを選択しても追加されません。記録には最初の項目が従来の`file_id`フィールドにも保持されます。その最初のファイルが完全にロックされると、対象のアクセス制御によってバンドル全体が**This content has been locked by its owner**として拒否されます。後の項目が完全にロックされた場合は、受信者向けの一覧からその項目だけが省かれ、その項目への直接リクエストには**File not found or has been deleted**が返されます。どちらの場合もリンクのアドレスは変わりません。受信者へのメールと通知は、引き続き元の送付の合計ファイル数を示します。

リクエストにファイルがない場合は**file_ids array is required**、101件以上を選択した場合は**Maximum 100 files per share link**が返されます。これらの拒否ではバンドルは作成されません。作成後に送信メールがすべて失敗すると、APIは**Could not send email**を返します。リンクの記録はすでに存在する場合があるため、再試行前に**共有**を確認してください。

## 確認できること

1つの有効なURLで確認済みのファイルを含む受信者向けページが開き、選択した有効期限、パスワード、受信者ポリシーが適用されます。共有画面にはファイルごとではなく1件のバンドルリンクとして記録されます。

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [リンクのアクティビティを確認する](/sharing/link-activity)
