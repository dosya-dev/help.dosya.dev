---
{
  "articleId": "hc-download-folder-archive",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドフォルダーをZIPアーカイブとしてダウンロード",
  "summary": "dosyaのフォルダーを階層パスを保ったままダウンロードし、保護された内容や空の内容を確認して、アーカイブの容量とファイル数の制限に対処します。",
  "category": "uploading",
  "articleSlug": "download-folder-archive",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/api/src/lib/archive-entries.ts、apps/api/src/pages/api/files/download-archive.tsでフォルダーのコンテキスト操作、再帰的な項目のルール、拒否メッセージを確認。ローカルリポジトリの証拠のみで、本番環境へのリクエストは行っていません。2026-10-23に限定的なコード確認: apps/api/src/pages/api/files/download-archive.ts、apps/api/src/lib/archive-entries.ts、apps/api/src/lib/workspace-do/repo/gates.tsを確認。ZIPは上位フォルダーへの個人のアクセス許可を考慮しますが、ファイル自体にview_only/full_lockモードが設定されている場合は常に除外します。ファイルのプレビューのロック解除では保存済みのモードは変わりません。記事全体の元の確認日を維持。本番環境でのダウンロードなし。",
  "related": [
    "hc-large-folder-download",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "クラウドフォルダーのダウンロード",
    "フォルダーのZIPアーカイブ",
    "フォルダーツリーのダウンロード",
    "クラウドストレージからダウンロード"
  ],
  "sourceRevision": 7,
  "sourceHash": "6856187d640c8a639baf43eb78bfc5cdeabca80049f851e4a86e73e0bc9c6705"
}
---
フォルダーをダウンロードすると、そのフォルダーと配下のダウンロード可能なファイルを含むストリーミングZIPが1つ作成されます。含まれるファイルまでのパスは保持されます。ZIPには独立したフォルダー項目ではなくファイル項目が含まれるため、配下の空のフォルダーは含まれません。

**download_files**を持つワークスペースのロールが必要です。この権限がないロールには、フォルダーの**ダウンロード**操作は表示されません。非表示やロックによって保護された内容は、アーカイブからは開示されません。ダウンロード前に、アクセスが許可されたパスワード保護の上位フォルダーのロックを解除してください。ファイル自体の**閲覧のみ**または**パスワード**モードは、ZIPに含める前に権限を持つ管理者が明示的に解除する必要があります。個人がファイルのプレビューをロック解除するだけでは不十分です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" alt="フォルダーのコンテキストメニューのDownload操作と、その後にフォルダー内のファイルパスを保持するストリーミングZIP。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フォルダー行からアーカイブを開始し、ブラウザのダウンロードを待ってから、展開した階層をdosyaと比較します。<a class="workflow-map-full" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**でワークスペースを確認し、フォルダーの親フォルダーに移動してください。
2. 内容を確認する必要がある場合は、まず対象フォルダーを開きます。一覧が正しければ親フォルダーに戻ってください。
3. フォルダー行の操作メニューを開き、**ダウンロード**を選択します。ポインターのコンテキストメニューでは、同じ操作が**開く**と**共有**の間に表示されます。
4. ブラウザがアーカイブリクエストを開き、`dosya-download.zip`の保存を開始します。添付ファイルの取得が成功すると、通常は一時タブが閉じ、ブラウザのダウンロード欄に移ります。
5. ファイルを開く、移動する、名前を変更する前に、ブラウザで完了と表示されるまで待ってください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Files画面でフォルダーアーカイブをダウンロードできる状態のdosyaのフォルダー行。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>選択したフォルダーが1つなら、配下に多数の項目があってもアーカイブリクエストは1回です。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 含まれる名前と保護された項目

ZIP内の各ファイルのパスは選択したフォルダー名から始まり、ファイルまでのフォルダー階層が保持されます。dosyaはパスの各部分をローカルで安全に展開できるようにします。競合するパスは互いに上書きされず、番号付きの名前で保持されます。

**閲覧のみ**と表示されたファイル、パスワードでロックされたファイル、表示権限のない非表示の内容は除外されます。これにより、アーカイブ応答から保護された名前の存在が明らかになるのを防ぎます。そのようなファイルが含まれるはずの場合は、ファイル自体のロックとすべての上位フォルダーを確認してください。個人がフォルダーをロック解除すると対象の配下の項目が許可される場合がありますが、ファイル自体に**閲覧のみ**または**パスワード**モードがあると、プレビューをロック解除しても除外されたままです。ダウンロードを許可する意図がある場合に限り、権限を持つ管理者にそのファイルのロック解除を依頼し、新しいアーカイブをリクエストしてください。

## フォルダーのダウンロード制限

ダウンロード可能なファイルが**10,000件**を超える階層は、**Too many files to archive at once (max 10000)**と表示され、アーカイブの準備が拒否されます。元データの合計容量は**5 GiB**を超えることはできません。超えた場合の応答は**Archive too large (max 5 GiB)**です。これらはコンピューターの空き容量とは無関係な、ZIPごとの上限です。

完全に空のフォルダーでは**This folder is empty - there's nothing to download.**と表示されます。一括操作で複数の空のフォルダーを選択した場合は、**These folders are empty - there's nothing to download.**と表示されます。保護されたフォルダーや利用できないフォルダーでは、隠された内容の説明なしに**No items found**が返されることもあります。

## 操作後の状態

ZIPを新しいローカルフォルダーに展開してください。最上位のフォルダー名、配下のパス、いくつかのファイル容量をFilesと照合します。アーカイブが開き、想定した階層が存在し、代表的なファイルを読み取れることを確認するまで、クラウドフォルダーを削除しないでください。

データベースに記録されたままのファイルがオブジェクトストレージからなくなった場合、dosyaは対応するパスに`MISSING - <original filename>.txt`の通知を置きます。たとえば`report.pdf`は`MISSING - report.pdf.txt`になります。この通知は、元のデータがこのZIPに含まれていないことを意味します。そのファイルを個別に**ダウンロード**してみて、それもできない場合は表示されているファイル名をサポートに伝えてください。

## 関連ガイド

- [大きなフォルダーのダウンロードに対処する](/uploading/large-folder-download)
- [ダウンロードしたZIPを確認する](/uploading/verify-downloaded-archive)
