---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "ja",
  "revision": 1,
  "title": "テキストファイルを編集用に開けない場合",
  "summary": "編集操作が表示されない場合やエディターを利用できないという通知が表示された場合に、2 MiBの上限、種類の判定、ロック状態、元データへのアクセス、アップロードのルールを確認します。",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-detect.ts、apps/api/src/pages/api/upload/init.tsと照合しました。本番環境の動作は調べておらず、このリビジョンは公開待ちです。2026-10-23にapps/web/src/pages/text-editor.tsx、apps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-edit.ts、apps/web/src/lib/text-drafts.tsとアップロード初期化の処理を対象にソースを確認し、現在の内容の読み込み、保存操作、下書き、クライアント側の競合確認を含め、ページ全体に表示されるプレーンテキスト・Markdownエディターとビューアーのオーバーレイを区別しました。記事全体の当初の確認日は維持し、本番環境は調べていません。",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "テキストエディター 利用できない",
    "ブラウザでテキストを編集",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "506d03c09a99a62f220f82e86e73bc31ad30600257779c01cdca32abb3c579a0"
}
---
**編集**ボタンがない場合、通常はテキストの対応状況、サイズ、ファイルのロックモードが関係しています。読み込みに失敗した場合の表示は2種類のエディターで異なります。プレーンテキストとMarkdownはページ全体にエラー画面を表示し、その他の読み取り可能なテキストはビューアーのオーバーレイで**エディタを利用できません。**の通知を表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="テキストの対応状況、2 MiBのしきい値、ファイルのロック状態、Editor unavailableという読み込みエラーを確認する、テーマ対応の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>診断の手順図は、開く前の対応条件と、編集を選んだ後の読み込み失敗を区別しています。<a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **詳細**でファイルサイズを確認してください。テキストプレビューと編集の正確な上限は2 × 1024 × 1024バイトです。これを超えるファイルはダウンロードしてローカルで編集する必要があります。
2. ファイルの拡張子またはMIMEタイプを確認してください。非対応のバイナリ形式のファイルは、名前に読める文字が含まれていてもテキストエディターで編集できません。
3. ファイル自体のロックモードを確認してください。`full_lock`のファイルは、正しいパスワードでロックを解除した後もテキストの**編集**操作を使えません。
4. **編集**が表示されていれば1回選択してください。ファイル一覧から`.txt`、`.md`、`.markdown`を開いて読み込みに失敗すると、**再試行**のあるページ全体のエラー画面のままになります。その他の読み取り可能なテキストで使われるオーバーレイでは、元データの取得またはエディターの初期化に失敗すると閉じて、**エディタを利用できません。**と**テキストエディタを開けませんでした。**が表示されます。
5. 接続を復旧したらビューアーを更新して再試行してください。通常のプレビューもできない場合は**ダウンロード**を試してください。アクセス、非表示項目、上位フォルダーのロック、ファイルが見つからないといった条件で元データがブロックされている可能性があります。
6. 開けても保存できない場合は別の問題として扱ってください。ページ全体のエディターの**このファイルを保存できませんでした。**またはオーバーレイの**保存できませんでした。**は、`upload_files`、ストレージ、拡張子ポリシー、並行処理、保存先、またはロックされたバックアップのルールに関係することがあります。

**完全ロックのルール。** ロックを解除するとバイトデータにアクセスできますが、保存されている`full_lock`モードは変わらず、エディターは常にそのモードを対象外にします。権限があれば完全ロックを外すか変更してからビューアーを開き直してください。それ以外の場合はファイルをダウンロードしてローカルで編集してください。

**UIで診断できないこと。** オーバーレイでエディターを利用できない場合の通知は、取得と初期化の失敗を1つのメッセージにまとめます。ページ全体のエディターは読み込みエラーと再試行の操作を表示します。どちらもファイルが破損している証拠にはなりません。エディターのキャッシュをリセットするボタンはありません。

## 確認できる結果

CodeMirrorでファイルを開くか、該当する正確な条件を特定します。条件には、テキストとして非対応、2 MiB超、変更されていないファイルの完全ロック、バイトデータへのアクセス失敗、一時的なエディター読み込みの問題があります。

## 関連ガイド

- [読み取り可能なテキストファイルを編集する](/files/edit-text)
- [保存の問題が発生した後にバージョン履歴を使う](/files/version-history)
