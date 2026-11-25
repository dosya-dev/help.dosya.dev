---
{
  "articleId": "hc-upload-prepare-file-names",
  "locale": "ja",
  "revision": 1,
  "title": "アップロード前にファイル名を準備する",
  "summary": "大量のファイルをアップロードする前に、dosyaによる名前の整形、255文字の上限、拡張子のルール、同名ファイルのバージョン管理に備えて名前を準備します。",
  "category": "uploading",
  "articleSlug": "upload-prepare-file-names",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルでソースコードを確認しました。この改訂では本番環境の動作を試していません。確認対象: apps/web/src/lib/upload-limits.ts; apps/web/src/lib/validation-policy.generated.ts; apps/web/src/lib/dropped-entries.ts; apps/api/src/pages/api/upload/init.ts; apps/api/src/lib/workspace-do/durable-object.ts。",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "アップロード ファイル名の準備",
    "アップロードの準備と事前確認",
    "dosya ヘルプ",
    "ファイルのアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "4d4cdaab75b1c862bf45c7ed9e22c8636e4f0f6383d02b10fca6cbdabac42411"
}
---
ウェブのアップローダーは、名前を検証する前に整形します。先頭と末尾の空白を除去し、`/`と`\\`を`_`に変換し、ASCII制御文字を削除します。名前全体が`.`または`..`の場合は`_`に変換します。結果は255文字以下である必要があります。

ワークスペースのアップロードルールでは、拡張子を許可または禁止できます。dosyaは最後の接尾辞を小文字にして拡張子を判定します。同じ保存先にある同名ファイルは通常、既存ファイルの新しいバージョンになります。両方を別々の有効な項目として残す場合は、先に元のファイルの一方の名前を変更してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" alt="名前の競合、255文字の上限、ワークスペースの拡張子ルール、サンプルの保存名を確認する4段階の事前確認。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>一括アップロードの前に名前の競合、長さ、拡張子を確認してください。その後、サンプルを1件アップロードし、<strong>View file</strong>で保存された名前を確認してください。<a class="workflow-map-full" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 最終的な保存先のdosyaフォルダーを開き、元のファイル名を既存の有効なファイルと比較してください。新しいバージョンにしたくない場合は別の名前を選んでください。
2. 各ファイル名は、前後の空白を除いた後、拡張子を含めて255文字以下にしてください。長すぎる場合は**Name too long (max 255)**として拒否されます。
3. 保存される正確な表記が重要な場合は、パスの区切り文字とASCII制御文字を自分で置き換えてください。そうしないと取り込み時に自動で整形されます。
4. ローカルのプラットフォームで許可されている場合は、通常の引用符、アポストロフィ、`<`、`>`をそのまま残してください。dosyaの現在の単一セグメントのポリシーではこれらの文字は拒否されません。
5. 最後の接尾辞がすべてワークスペースの許可リストまたは禁止リストに適合することを確認してください。許可リストで拡張子が必要な場合、拡張子のないファイルは**(no extension)**と表示されます。
6. サンプルを1件アップロードし、**完了**を待ってから**ファイルを表示**を選び、保存された名前を確認してください。整形によって意図した名前が変わった場合は、大量のファイルをアップロードする前にローカルの元ファイルの名前を変更してください。

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="既存のファイル名と、競合確認後に使用するUploadボタンが強調表示されたdosyaのFiles画面。" width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>名前が完全に一致するとバージョン管理として処理されるため、<strong>Upload</strong>を使う前に保存先の既存の名前を確認してください。<a href="/screenshots/files-upload-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

受け付けられた各キュー行には、識別できる有効な名前と許可された拡張子が表示されます。異なる元の名前からは別々の有効な項目が作成され、意図的に名前を完全一致させた場合は既存項目のバージョン履歴が更新されます。

フォルダーのアップロードでは、`.DS_Store`、`Thumbs.db`、`desktop.ini`、`._`で始まるAppleDouble名は自動的にスキップされます。禁止された接尾辞は**File type .ext is not allowed in this workspace**というエラー行として残り、許可リストにない場合は**is not in the allowed list**と表示されます。ローカルの名前を修正し、拒否された行を外して、名前を変更した元ファイルを新しいアップロードとして追加してください。入力を変更せずに**再試行**を押さないでください。

## 関連ガイド

- [dosyaにファイルとフォルダーをアップロードする](/uploading/files-and-folders)
- [名前を変更したファイルの拒否と完了の状態を確認する](/uploading/progress-and-states)
