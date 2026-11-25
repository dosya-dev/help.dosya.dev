---
{
  "articleId": "hc-tv-app",
  "locale": "ja",
  "revision": 1,
  "title": "テレビで写真や動画を見る",
  "summary": "対応テレビにdosyaをインストールし、別の端末からサインインを承認して、写真の閲覧やスライドショーを行い、動画再生の問題に対処します。",
  "category": "integrations",
  "articleSlug": "tv-app",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-11-08にsrc/pages/tv-app.astro、src/pages/tv.astro、src/lib/store-links.ts、apps/tv/app.config.ts、apps/web/src/pages/tv.tsx、apps/web/src/pages/profile/sessions.tsx、apps/web/src/i18n/messages/en.json、apps/tv/src/i18n/messages/en.json、apps/tv/src/core/deviceAuth.ts、apps/tv/src/core/media.ts、apps/tv/src/core/resume.ts、apps/tv/src/ui/screens/SignInScreen.tsx、apps/tv/src/ui/screens/FolderScreen.tsx、apps/tv/src/ui/screens/PhotoScreen.tsx、apps/tv/src/ui/screens/SlideshowOptionsScreen.tsx、apps/tv/src/ui/screens/VideoGateScreen.tsx、apps/tv/src/ui/screens/PlayerScreen.tsx、apps/tv/src/ui/screens/WorkspacesScreen.tsx、apps/tv/src/ui/screens/SearchScreen.tsx、apps/tv/src/ui/screens/SettingsScreen.tsx、apps/api/src/lib/access/tv-scope.ts、apps/api/src/lib/access/tv-content.tsの実装をローカルで確認しました。インストール、端末のサインイン、再生、エンドツーエンドのテストは行っていません。特定のテレビのストアでの提供状況は確認していません。",
  "related": [
    "hc-sessions",
    "hc-upload-files"
  ],
  "keywords": [
    "TVアプリ",
    "Apple TV 対応",
    "Google TV 対応",
    "Android TV 対応",
    "TV サインイン",
    "スライドショー",
    "動画再生"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec2db1b384db9c9f0965bf9496ee318e6c11a13cc7d3197ba7a102ccd00db6a5"
}
---
dosya TVアプリはアカウントにすでに保存された写真と動画を表示します。先にスマートフォンやパソコンからアップロードしてください。テレビでは閲覧のみ可能で、ファイルのアップロード、変更、削除はできません。

## 対応テレビにインストールする

このアプリはtvOS 17以降を搭載したApple TV HDとApple TV 4K、およびGoogle TVまたはAndroid TV搭載端末に対応します。Google TVとAndroid TVの端末には対応テレビやChromecast with Google TV、Google TV Streamer、Nvidia Shieldなどのストリーミング端末があります。OSが重要なため、テレビのブランドだけで対応を判断できません。Fire TVは近日提供予定とされています。

1. Apple TVではApp Storeを開いてdosyaを検索します。TVアプリは[iPhoneアプリと同じApp Storeの掲載](https://apps.apple.com/app/id6796702157)を使用します。
2. Google TVまたはAndroid TVではGoogle Playを開いてdosyaを検索します。[dosyaのGoogle Play掲載](https://play.google.com/store/apps/details?id=dev.dosya)を使用してください。
3. テレビ向けのインストールがストアに表示されたら、インストールしてアプリを開きます。サインインを承認するスマートフォンまたはパソコンを用意してください。

端末向けのアプリがストアに表示されない場合は、OSとストアの互換性を確認してください。スマートフォン向けの掲載があるだけでは、そのテレビでの提供は確認できません。

## 手順：別の端末でサインインを承認する

1. テレビでdosyaを開きます。**dosyaにサインイン**にはQRコードと8文字のコードが表示されます。
2. スマートフォンでQRコードを読み取るか、スマートフォンまたはパソコンで[dosya.dev/tv](https://dosya.dev/tv)を開きます。アドレスを手入力した場合は**テレビのコード**にコードを入力して日本語画面の**続行**（英語版の**Continue**）を選択します。
3. 求められたらdosyaアカウントにサインインします。承認ページにコードが再び表示されます。
4. テレビのコードと比較し、表示された端末の詳細を確認します。必要に応じて**このテレビの名前**に分かりやすい名前を入力します。
5. **許可**を選択します。別の端末に**テレビでサインインしました**が表示され、テレビのサインインが自動的に完了します。承認ページは閉じて構いません。

コードが一致しない場合は**キャンセル**を選択してください。コードが期限切れ、使用済み、またはキャンセルされた場合は、テレビで**新しいコードを取得**を選び、新しいコードで手順を繰り返します。**接続が切れました。再試行しています…**と表示された場合はテレビのインターネット接続を確認してください。

## 写真を閲覧してスライドショーを開始する

サイドメニューを開き、**写真**、**動画**、**フォルダー**、**お気に入り**のいずれかを選択します。メニュー上部のワークスペース操作で切り替えられます。お気に入りにはスマートフォンやパソコンで星を付けた項目が表示されます。

1. 写真を開き、リモコンの左右の操作でコレクション内を移動します。
2. 下を押すと詳細が表示され、上を押すと非表示になります。
3. 再生・一時停止を押して**スライドショー**を開きます。**写真ごとの表示時間**を3、5、10、20秒から選びます。必要に応じて**シャッフル**をオンにします。コレクションに動画がある場合は**動画を含める**が表示されます。
4. **スライドショーを開始**を選択します。再び再生・一時停止を押すと一時停止または再開します。

スマート検索がアカウントで利用可能かつ有効な場合、**検索**で写真や動画の内容から検索できます。テレビにオフと表示されたら、スマートフォンまたはパソコンのdosyaで有効にしてください。

文書やその他のファイル形式は表示されません。パスワードでロックされたファイルとフォルダー、およびその内容はテレビで利用できません。Vaultの内容も利用できません。別の端末でフォルダーのロックを解除してもテレビでは解除されません。

## 動画を再生または続きから再生する

動画を選ぶと再生されます。未完了の保存位置がある場合は**_時刻_から再開**または**最初から再生**を選択します。ホームの**続きを見る**にも未完了の動画が表示されます。10秒未満の視聴や最後までほぼ視聴した動画は、再開の確認なしで始まる場合があります。

プレーヤーで**再生**、**一時停止**、**10秒戻る**、**10秒進む**を使用します。アプリはdosyaのサーバーから元のファイルを再生します。再生はファイル形式とテレビの対応コーデックに左右されます。

| テレビのプラットフォーム | アプリが再生を試みる動画コンテナ |
| --- | --- |
| Apple TV | MP4、M4V、MOV、3GP |
| Google TVとAndroid TV | MP4、M4V、MOV、MKV、WebM、3GP、TS、MTS、M2TS |

対応コンテナでも音声と動画のコーデックが再生できるとは限りません。**この動画の形式はこのテレビで再生できません**と表示されたらスマートフォンやパソコンで開いてください。ファイルが利用できなくなった場合は、削除やアクセスの変更がないか確認します。接続エラーの場合はネットワークを確認し、表示される場合は**再試行**を使用します。

## サインアウトする

テレビで**設定**を開き、**サインアウト**を選び、**サインアウト**で確定します。テレビに保存された写真とアカウント情報は消去されますが、ファイルはdosyaに残ります。

Webアプリの**プロフィール → セッション → 他のすべてのセッションを無効化**はテレビを含む他のサインインを終了します。他の端末もサインアウトするため、そのテレビだけを終了したい場合はテレビ自身の**サインアウト**を使用してください。

## 期待される結果

承認後、テレビでアカウントが開き、アクセスできる写真と動画が表示されます。対応動画はリモコンで再生でき、サインアウトするとアカウントがテレビから削除されます。

## 関連ガイド

- [ファイルをアップロードする](/uploading/files-and-folders)
- [サインイン済みセッションを確認する](/account/sessions)
