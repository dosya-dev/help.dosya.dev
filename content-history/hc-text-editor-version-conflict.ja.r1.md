---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "ja",
  "revision": 1,
  "title": "テキスト編集の競合から復旧する",
  "summary": "ブラウザで編集中に別のバージョンが保存された可能性がある場合は、下書きを保持して最新の内容を開き直します。必要な変更を確認して統合した後、1回保存します。",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-detect.ts、apps/api/src/pages/api/upload/init.tsと照合しました。本番環境の動作は調べておらず、このリビジョンは公開待ちです。2026-10-23にapps/web/src/pages/text-editor.tsx、apps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-edit.ts、apps/web/src/lib/text-drafts.tsとアップロード初期化の処理を対象にソースを確認し、現在の内容の読み込み、保存操作、下書き、クライアント側の競合確認を含め、ページ全体に表示されるプレーンテキスト・Markdownエディターとビューアーのオーバーレイを区別しました。記事全体の当初の確認日は維持し、本番環境は調べていません。",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "テキストエディター バージョンの競合",
    "ブラウザでテキストを編集",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a4a529da8907cb9aaf34c268afbab12d7d8223377a10f54b1d598f60a5e8c39"
}
---
`.txt`、`.md`、`.markdown`をページ全体で表示するエディターは、保存前に現在のファイル詳細を確認し、**このファイルは、開いた後に変更されました。**と警告することがあります。その他の読み取り可能なテキストに使うビューアーのオーバーレイには、この保存前の確認がありません。どちらのエディターも最終的な書き込みを原子的に行うための`expected_version`を送信しません。そのため、ページ全体のエディターで確認しても、その確認からアップロードまでの間に変更が行われていないとは言い切れません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="未保存の下書きをコピーして保存せずに閉じ、最新バージョンを開き直して、Save versionの前に変更を統合する4段階の手順図。テーマに対応しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は下書きを手動で保持して統合する方法を示しています。これはビューアーのオーバーレイで必要であり、ページ全体のエディターの保存前の競合確認と併用しても役立ちます。<a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 別のクライアントが同じファイルを保存したと分かったら、編集を止めてください。ページ全体のエディターが変更を通知した場合は、確認中に**キャンセル**を選択してください。**上書き**を自動的に選ばないでください。
2. 下書き全体をローカルエディターまたは安全な一時ファイルにコピーしてください。オーバーレイの未保存内容はメモリ内にのみ保持されます。ページ全体のエディターはブラウザのストレージを使える場合にローカル下書きを保存しますが、クラウドへの保存ではなく、復旧も保証されません。
3. **バージョン**と現在の内容を確認してください。ページ全体のエディターでは**コピーとして保存**を使い、下書きを同じフォルダー内の別ファイルに保持して、そのコピーを開けます。または、画面を離れる前にローカルへ下書きを保持してください。ページ全体のエディターで未保存の変更があるまま移動すると、**編集を続ける**または**変更を破棄**を選べます。破棄するとローカル下書きも消去されます。
4. 現在の内容に対して**編集**を開き直し、必要な変更だけを統合してください。ページ全体のエディターは常に現在のデータを取得します。オーバーレイでは編集を開き直す前にプレビューで**最新**を選択してください。
5. ページ全体のエディターでは**保存**、オーバーレイでは**バージョンを保存**を選択してください。ページ全体のエディターの**上書き**は、競合の警告後に下書きを意図的に新しい現在のバージョンとして保存します。ドキュメントの統合は行いません。失敗時は下書きを保持し、応答が不確かな場合は再試行前に現在の内容を確認してください。
6. **バージョン**を開き直して新しい**最新**行を確認し、受け入れた変更と統合した編集が含まれていることを確かめてください。

**調整が必要な理由。** アップロードAPIは`expected_version`に対応し、古いクライアントを`409 version_conflict`で拒否できますが、どちらのブラウザエディターもこれを送信しません。ページ全体のエディターで別途行う保存前の確認は役立ちますが、原子的な保証ではありません。オーバーレイには同等の警告がありません。編集を調整し、最終結果を確認してください。

**誤って保存した後の復旧。** 以前のバージョンが保持期間とバージョン数の制限内に残っている間は、そのバージョンをプレビューし、最新の行と比較してください。変更を新しい内容に統合するか、**復元**を使ってください。復元は履歴を削除せず、さらに新しいバージョンを作成します。

## 確認できる結果

最終的な最新バージョンに、意図して受け入れた変更が含まれているか、下書きが別のコピーとして保持されています。現在の内容を確認し、クライアント側の競合確認を原子的な書き込みの保証として扱わないようにしてください。

## 関連ガイド

- [現在のブラウザ操作でテキストを編集する](/files/edit-text)
- [追加のみのファイルバージョン履歴を使う](/files/version-history)
