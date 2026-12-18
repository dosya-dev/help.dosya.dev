---
{
  "articleId": "hc-quick-send",
  "locale": "ja",
  "revision": 1,
  "title": "Quick Sendでアカウントなしでファイルを送る",
  "summary": "dosya.dev/sendのQuick Sendで1 GBまでのファイルを1つアップロードし、6時間有効なリンクをコピーします。アカウントの共有リンクのほうが向いている場面も説明します。",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にsrc/pages/send/index.astro、src/pages/send/[code].astro、src/components/send/{SendWidget,SendLimitsTable}.astro、src/lib/send/{limits,faq}.ts、apps/api/src/lib/send/{limits,ids}.ts、apps/api/src/pages/api/send/init.ts、apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts、apps/api/migrations/0563_quick_send.sqlを照合してローカルで確認しました。アップロード、ボットチェック、1日の上限は本番環境では試していません。",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "Quick Send",
    "アカウントなしでファイルを送る",
    "大容量ファイル 無料 送信",
    "匿名 ファイルアップロード",
    "一時的なファイルリンク",
    "dosya.dev/send",
    "登録不要 ファイル送信リンク"
  ],
  "sourceRevision": 1,
  "sourceHash": "f02faf3215025afe047171a3d0470acbaaaa7f2d17be39aa241ecda3a14e07d2"
}
---
Quick Sendは、1つのファイルをダウンロードリンクに変えるdosya.devのページです。送る側にも受け取る側にも、アカウントやメールアドレスは必要ありません。リンクはアップロードが終わってから6時間有効で、その後ファイルは削除されます。確認用の動画や友人に渡すインストーラーなど、1回限りの受け渡しに向いています。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="4つのパネルで、dosya.dev/sendでのファイルの選択、アップロードの進捗率、Copy linkのある完成したリンク、リンクが使えなくなる時刻を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>1つのファイルに1つのリンク、有効期間は6時間です。期限が切れたファイルは元に戻せないため、手元にもコピーを残しておいてください。<a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 制限

- **ファイルサイズ：** 1つのリンクにつき1ファイル、最大1 GBです。フォルダーや複数のファイルを送るには、先にZIPにまとめてそのZIPを送ってください。
- **リンクの有効期間：** アップロードが終わった時点から6時間です。この時間は変更できません。
- **アップロード：** 1つの接続につき1日5ファイルまでです。オフィスのネットワークやVPNの出口など、共有されている接続ではこの回数も共有されます。
- **ダウンロード：** リンクが有効な間は、受け取る側が何回でもダウンロードできます。

Quick Sendは、dosyaにサインインしているかどうかに関係なく同じように動作します。ファイルはどのワークスペースにも入らず、自分のストレージも使いません。

## 手順

1. コンピューターでもスマートフォンでも、任意のブラウザで[dosya.dev/send](https://dosya.dev/send/)を開きます。
2. **Choose a file**を選択するか、ファイルをボックスにドロップします。
3. **One moment…**と表示されている間、待ちます。ここで短いボットチェックが行われますが、通常はパズルは表示されません。
4. **Sending your file…**の下の進捗率を見ながら、終わるまでタブを開いたままにします。
5. **Your link is ready**と表示されたら**Copy link**を選択し、チャット、メール、テキストメッセージにリンクを貼り付けます。
6. ボタンの下に表示される、リンクが使えなくなる時刻を確認し、受け取る相手に伝えます。

別のファイルを送るには、**Send another file**を選択します。

## アップロードが止まった場合

ページに問題の内容が表示されます。**That file is too big**は、ファイルが1 GBを超えていることを示します。**You have sent 5 files today**には、次に送信できる時刻が表示されます。**We could not check you are a person**は、ページを再読み込みしてもう一度試すよう求めるメッセージです。**The upload stopped**は、多くの場合、接続が切れたことを示します。**Try again**を選択してください。アップロード中にタブを閉じると再開できないため、最初からやり直してください。

## アカウントの共有リンクのほうが向いている場合

Quick Sendの設定項目は意図的に1つだけです。パスワード、独自の有効期限、ダウンロード回数の上限、ファイルを開いた人の記録が必要な場合や、1 GBを超えるファイルを送る場合は、dosyaのワークスペースにアップロードして共有リンクを作成してください。無料アカウントには5 GBのストレージが含まれます。[安全なファイル共有リンクを作成する](/sharing/create-link)を参照してください。

## 期待される結果

dosya.dev/send/のあとに12文字のコードが続く形式のリンクができます。開くと、ファイル名、サイズ、残り時間、**Download**ボタンが表示されます。6時間が過ぎると、同じリンクには**This link no longer works**と表示されます。

## 関連ガイド

- [Quick Sendのリンクを開く、または使えないリンクを直す](/sharing/quick-send-link)
- [安全なファイル共有リンクを作成する](/sharing/create-link)
- [リンクの有効期限を設定し、実際の期限を確認する](/sharing/link-expiry)
- [ファイル共有リンクをパスワードで保護する](/sharing/password-link)
- [同じネットワークのデバイス間でファイルを送る](/sharing/lan-transfer)
