---
{
  "articleId": "hc-carplay-voice",
  "locale": "ja",
  "revision": 1,
  "title": "音声操作でdosyaの音声を再生する",
  "summary": "Siriのメディア検索で一意に一致するdosyaの音声ファイルを再生します。アクティブなワークスペース、曖昧な結果、一致なし、起動時の動作と安全上の制限を説明します。",
  "category": "files",
  "articleSlug": "carplay-voice",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/incar/voice.ts、apps/mobile/src/incar/search.ts、apps/mobile/modules/dosya-siri-search/ios/SiriSearchModule.swift、apps/mobile/modules/dosya-siri-search/ios/DosyaPlayMediaIntentHandler.swift、apps/mobile/src/incar/carplayNative.ts、apps/mobile/app.config.tsに照らしてローカルで検証しました。本番環境のSiri認識の走行テストは行っていません。",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay 音声操作",
    "車内オーディオ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "749977d1a0fa58d40d90cfc573259daf0165fffe1ade9eae1a7b118d2b2bc301"
}
---
Siriのメディアインテントのコードは、`DOSYA_CARPLAY=1`を使って作成したdosyaのiOSビルドにのみ含まれます。Appleの制限付きCarPlay Audio権限が利用できない間、通常の本番ビルドには含まれません。権限付きビルドでは、連携機能が発話されたメディア、アーティスト、アルバムのテキストをアクティブなワークスペースの検索に渡します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" alt="権限付きビルドでのSiriの流れ。dosyaのメディアインテントが使えることを確認し、一意のロックされていない音声ファイルを要求して標準のNow Playingでタイトルを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>権限付きビルドでdosyaのメディアインテントが使えることを確認し、一意のロックされていない音声ファイルを要求して、標準のNow Playingでタイトルを確認します。<a class="workflow-map-full" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- インストール済みのdosyaビルドでSiriメディア連携が使えることを確認し、車両に接続する前にiPhoneでサインインして正しいワークスペースを選んでください。
- 一意に検索できる音声ファイル名やパスの一部を選んでください。検索はdosyaの結果に基づき、ブラウザが解析したアーティストやアルバムのタグの意味とは照合しません。
- 停車中に練習してください。この連携のJavaScriptハンドラーには、曖昧な結果を画面で選ぶ機能や音声による復旧案内は実装されていません。

## 手順

1. iPhoneの**ファイル**で目的の音声ファイルを確認し、保存名の特徴的な部分を控えてください。
2. 権限付きビルドで、その一意の言葉を使ってdosyaのSiriメディア再生を呼び出してください。実際の言い方は端末のSiriの言語やアプリで使える語彙によって異なります。
3. dosyaはモバイルのセッションを復元し、最後にアクティブだったワークスペースを読み取ります。起動していない状態からのリクエストはJavaScriptハンドラーの準備ができるまで保持され、実行中のリクエストはイベントとして届きます。
4. 検索ではファイル結果を音声の種類で絞りますが、ロックされた結果は除外しません。音声ファイルがちょうど1件でフォルダーが0件の場合、dosyaはプレーヤーに1曲の**検索結果**再生キューを要求します。再生可能でロックされていないファイルは再生されます。ロック中など対象外の結果はキューの作成時に除外され、再生されず、**このファイルは再生できません。**と表示されることがあります。
5. 標準のNow Playingで目的のタイトルを確認してください。何も始まらない場合は、まずiPhoneでファイルのロックや再生拒否を確認してください。次にアクティブなワークスペースを確認し、結果が曖昧だった場合は検索語をより特徴的にしてください。


### 一致なし、曖昧な結果、エラー

一致するファイルとフォルダーが0件の場合、再生は始まらず、画面上の説明もありません。一意に一致した音声がロック中などの理由で再生できない場合、**このファイルは再生できません。**と表示されることがあります。ただし音声処理はプレーヤーに再生を要求した後、内部的には`played`を返します。検索エラーはアプリのログにのみ記録されます。複数のファイル、またはファイル1件とフォルダー1件でも曖昧な結果と扱われ、再生されません。検索語が空、アクティブなワークスペースがない、またはサインアウト中の場合も何も実行されずに終了します。

音声操作によって音声ファイルの名前変更、移動、削除、編集が行われることはありません。一意に検索しやすくするためにクラウドファイルの名前を変更することは別の永続的な操作であり、リンクや共同作業者に影響することがあります。本番の名前を変更する前に、特徴的なテスト項目を使ってください。

## 結果

権限付きビルドでは、一意に一致した再生可能でロックされていない音声が1件の再生キューで再生されます。曖昧な結果、一致なし、サインアウト、失敗、ロック中など再生できない結果はiPhoneで確認する必要があります。

## 関連ガイド

- [CarPlayの音声ライブラリを閲覧する](/files/carplay-browse-library)
- [モバイルでバックアップしたファイルを閲覧する](/files/mobile-browse-files)
