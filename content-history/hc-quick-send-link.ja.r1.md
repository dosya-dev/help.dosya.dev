---
{
  "articleId": "hc-quick-send-link",
  "locale": "ja",
  "revision": 1,
  "title": "Quick Sendのリンクを開く、または使えないリンクを直す",
  "summary": "Quick Sendで送られてきたファイルをダウンロードし、残り時間を確認します。Quick Sendのリンクが使えなくなったと表示される理由も説明します。",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にsrc/pages/send/[code].astro、src/lib/send/{limits,faq}.ts、apps/api/src/lib/send/{limits,ids,store}.ts、apps/api/src/pages/api/send/[code]/{meta,download,report}.ts、apps/api/migrations/0563_quick_send.sqlを照合してローカルで確認しました。ダウンロード、ダウンロードの再開、報告フォームは本番環境では試していません。",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "Quick Send リンク 期限切れ",
    "リンクが使えない",
    "Quick Send ファイル ダウンロード",
    "dosya.dev/send リンク",
    "Quick Send コードが違う",
    "Quick Send ファイルを報告",
    "Quick Send ダウンロードできない"
  ],
  "sourceRevision": 1,
  "sourceHash": "ff461ccbf74af57d24f314e84afe1385479513e4bf647d6e5b617798dae06b81"
}
---
Quick Sendでファイルが送られてくると、dosya.dev/send/で始まるリンクが届きます。ダウンロードにアカウントやアプリは必要ありません。リンクは送信者がアップロードを終えてから6時間しか使えないため、受け取ったら早めにダウンロードしてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="4つのパネルで、ファイル名とサイズが表示されたQuick Sendのページ、カウントダウン、Downloadボタン、ダウンロードフォルダーに保存されたファイルを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ページのカウントダウンが唯一の期限です。ゼロになると、ファイルは誰も入手できなくなります。<a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ページに表示される内容

有効なリンクでは、ファイル名、サイズ、「available for」に続いて残りの時間と分が表示されます。その下に**Download**ボタンがあります。ファイルは常にダウンロードとして保存され、ブラウザの中で開くことはありません。開くのは、受け取る予定だったファイルだけにしてください。

時間切れになるまでは、何回でもファイルをダウンロードしたり、リンクをほかの人に渡したりできます。

## 手順

1. リンクは文字を足したり削ったりせず、受け取ったとおりに開きます。
2. ファイル名とサイズが、送信者から聞いた内容と一致するか確認します。
3. 「available for」の横に表示される残り時間を確認します。
4. **Download**を選択し、ブラウザに尋ねられたら保存先を選びます。
5. ブラウザのダウンロードが終わるまで待ち、ダウンロードフォルダーからファイルを開きます。
6. ファイルがおかしい、または有害に見える場合は、**Report this file**を開いて理由を選び、**Send report**を選択します。

## 「This link no longer works」と表示される場合

どの問題でも**This link no longer works**という同じメッセージが表示されるため、ページからは原因がわかりません。よくある原因は次のとおりです。

- **6時間が過ぎた。** リンクの期限が切れるとすぐにファイルを削除するため、復元はできません。送信者にもう一度送ってもらってください。
- **コードが間違っている。** コードは12文字で、小文字のアルファベットと2から9の数字でできています。0、1、o、l、iは含まれません。スクリーンショットから写したコードや読み上げたコードは間違えやすいため、リンクをテキストで送ってもらってください。
- **アップロードが完了していなかった。** 送信者が途中でタブを閉じた場合、リンクは作成されていません。
- **ファイルが報告された、または削除された。** 複数の人がファイルを報告すると、確認が終わるまでリンクは使えなくなります。

## ダウンロードの問題

大きなファイルのダウンロードが途中で止まった場合は、もう一度始めてください。止まった位置から再開できるダウンロードマネージャーにも対応しています。1つの接続から1分間に何度もファイルを要求すると、次に試せるまで少し待つ必要があります。カウントダウンがゼロになるとページが再読み込みされ、リンクは使えなくなります。大きなファイルは時間に余裕を持ってダウンロードを始めてください。

## 期待される結果

ページに表示された名前のファイルがダウンロードフォルダーにあり、サイズもページに表示されたサイズと一致します。

## 関連ガイド

- [Quick Sendでアカウントなしでファイルを送る](/sharing/quick-send)
- [利用できない共有リンクを調べる](/sharing/unavailable-link)
- [安全なファイル共有リンクを作成する](/sharing/create-link)
