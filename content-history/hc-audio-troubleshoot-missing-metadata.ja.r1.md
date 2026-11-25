---
{
  "articleId": "hc-audio-troubleshoot-missing-metadata",
  "locale": "ja",
  "revision": 1,
  "title": "音声のメタデータが表示されない場合の対処",
  "summary": "対応するMP3とM4Aのフィールド、先頭256 KiBの範囲、アートワークの2 MiB上限、ローカルで安全にタグを修正する手順を確認します。",
  "category": "files",
  "articleSlug": "audio-troubleshoot-missing-metadata",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "packages/audio-player/src/tags/parse.ts、packages/audio-player/src/tags/id3.ts、packages/audio-player/src/tags/mp4.ts、apps/web/src/components/audio/use-audio-tags.tsを使ってローカルで検証しました。本番環境のメタデータ解析は再テストしていません。",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "音声 メタデータ 表示されない",
    "音声再生のトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "592a07120f989013ea56f0b4cc2b7eae9b56d773d706b76afadb595f8138bfe6"
}
---
タイトル、アーティスト、アルバム、カバーアートがなくても、必ずしも再生できなくなるわけではありません。ブラウザの解析処理はエラーで停止せず、代わりにクラウド上のファイル名をタイトルとして使います。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" alt="音声メタデータが表示されない場合の対処：代替表示のファイル名を比較し、対応する元のタグとその位置を確認して、テスト用コピーのタグを修正し、現在のファイルを開き直します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>音声メタデータが表示されない場合の対処：代替表示のファイル名を比較し、対応する元のタグとその位置を確認して、テスト用コピーのタグを修正し、現在のファイルを開き直します。 <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-missing-metadata-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### dosyaが読み取るフィールド

MP3のID3v2.2〜v2.4からは、タイトル、アーティスト、アルバム、アートワーク、歌詞、ビットレート、サンプルレートを取得できます。MP4/M4Aの解析では、タイトル、アーティスト、アルバム、再生時間、アートワークを取得します。現在のM4Aの処理では、歌詞、ビットレート、サンプルレートは表示されません。ほかのコンテナーはブラウザで再生できても、対応するタグを提供しない場合があります。

## 手順

1. ウェブビューアーでファイルを開き、大きく表示されたタイトルをクラウド上のファイル名と比較してください。拡張子を除いたファイル名なら、代替表示が使われています。
2. すべてのメタデータを読み取れなかったと判断する前に、任意項目のアーティスト、アルバム、ビットレート、サンプルレート、アートワークのうち、どれがないか確認してください。
3. ダウンロードした元のファイルを信頼できるタグツールで調べてください。対応するID3またはMP4のメタデータアトムに必要な値があることを確認します。
4. 位置と容量を確認してください。ウェブビューアーが要求するバイト範囲は`0–262143`です。アートワークのフレームはタグヘッダーとともにこの先頭の読み取り範囲に収まる必要があり、それより後のMP4アトムやID3フレームは見えません。別の呼び出し元がより多くのバイトを渡した場合も、共通の解析処理は2 MiBを超えるアートワークのデータを拒否します。
5. コピーのタグを修正し、小さめのアートワークと先頭付近のメタデータを使ってください。一時的な名前でアップロードし、dosyaで開き直します。


### 安全な復旧

dosyaのウェブプレーヤーにはメタデータを編集する操作はありません。修復するには、ローカルで変更したデータでクラウド上の音声を置き換えるか、新しいバージョンとして保存する必要があります。共同作業者や共有先が受け取る内容が変わる場合があります。修正したテストファイルが期待どおりに表示、再生されるまで元のファイルを残してください。

範囲リクエストや解析が失敗しても、プレーヤーに専用のタグエラーは表示されません。正常と分かっているタグ付きMP3でもファイル名が代替表示される場合は、元のファイルを変更する前にアクセスとネットワークの状態を確認し、再試行してください。

## 期待される結果

調べた先頭範囲内の対応タグが表示されます。欠落または非対応のフィールドにはファイル名やアートワークの代替が使われ、音声の再生は妨げられません。診断だけではデータは変更されません。

## 関連ガイド

- [音声のアートワークとメタデータを確認する](/files/audio-artwork-metadata)
- [メディアファイルをプレビューする](/files/media-preview-controls)
