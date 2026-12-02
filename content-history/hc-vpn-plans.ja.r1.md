---
{
  "articleId": "hc-vpn-plans",
  "locale": "ja",
  "revision": 1,
  "title": "dosya VPNの利用条件と入手方法",
  "summary": "VPNが含まれるdosyaのプラン、アプリ内のVPNサブスクリプションとの違い、プランが終了したときや支払いに失敗したときにVPNがどうなるかを確認します。",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/api/src/lib/vpn/entitlement.ts、apps/api/src/lib/vpn/store-products.ts、apps/api/migrations/0519_vpn_store_subscription.sql、apps/vpn-apple/App/Shared/NoPlanView.swift、apps/vpn-apple/App/Shared/Messages.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt、apps/vpn-android/app/src/main/res/values/strings.xmlと照合してローカルで確認しました。このガイドのために購入は行っていません。",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "VPNプラン",
    "VPNサブスクリプション",
    "有料プラン VPN",
    "無料プラン VPN",
    "アプリ内購入"
  ],
  "sourceRevision": 1,
  "sourceHash": "4d35a66b9e27fa8667227ec020bf75cc8b7a754210538fceeb87aada039b6cc8"
}
---
dosya VPNを使う方法は2つあります。dosyaの有料プランを利用する方法と、アプリ内でVPNサブスクリプションを購入する方法です。無料プランにはVPNは含まれません。

## 手順：dosyaの有料プランで使う

dosyaのすべての有料プランには、追加料金なしでVPNが含まれています。有効にする操作は必要ありません。同じアカウントでVPNアプリにサインインすると、**Settings**（設定）の**Plan**の行に**VPN included**と表示されます。

無料プランを利用している場合は、Webアプリの**請求**でアップグレードします。購入手続きの流れは[アップグレードのガイド](/account/upgrade-storage)で説明しています。アップグレード後、VPNアプリに戻って**I've upgraded, check again**を選択します。iPhone、iPad、Macでは、このボタンには**Check again**と表示されます。

## 手順：アプリ内でサブスクリプションに登録する

VPNだけが必要な場合は、iPhone、iPad、Mac App Store版、Androidのアプリ内でサブスクリプションに登録できます。画面のタイトルは**Get dosya VPN**で、**1 month**、**3 months**、**6 months**、**12 months**の4つの期間から選べます。どの期間でもVPNの内容は同じです。期間が長いほど月あたりの料金が安くなり、購入を確定する前に、お使いの通貨での価格がアプリに表示されます。

このサブスクリプションについて知っておきたいこと：

- 請求はAppleまたはGoogleが行い、解約するまで同じ期間で自動更新されます。
- 購入時にサインインしていたdosyaアカウントに紐づくため、そのアカウントを使うほかのデバイス（WindowsやLinuxを含む）でもVPNを使えます。
- 追加されるのはVPNだけです。ファイルのストレージは変わりません。

Windowsアプリ、Linuxアプリ、dosya.devからダウンロードしたMacアプリには、購入画面がありません。これらのアプリでは、dosyaの有料プランを使うか、スマートフォンで一度サブスクリプションに登録してください。

## 期待される結果

どちらの方法でも、アプリの**Settings**で**Plan**の行に**VPN included**と表示され、ホーム画面の**Connect**が使えるようになります。

## 二重に支払わないために

dosyaの有料プランには、すでにVPNが含まれています。App StoreまたはGoogle PlayのVPNサブスクリプションが有効なままプランをアップグレードした場合、ストアのサブスクリプションは、自分で解約するまで更新され続けます。どこで解約するかは[VPNサブスクリプションを管理または解約する](/vpn/manage-subscription)で説明しています。

## 利用できなくなるタイミング

- **プランを解約した、または無料プランにダウングレードした場合：** 支払い済みの期間が終わるとVPNは停止します。その時点で接続中のデバイスは、約2分以内に切断されます。
- **dosyaプランの支払いに失敗した場合：** VPNはただちに一時停止し、アプリに**Your last payment didn't go through**と表示されます。Webアプリの**請求**でお支払い情報を更新し、**I've upgraded, check again**を選択してください。iPhone、iPad、Macでは、このボタンには**Check again**と表示されます。
- **ストアのサブスクリプションを解約した場合：** **Settings**の**Ends**の横に表示されている日付まで、VPNは引き続き使えます。

利用が一時停止している間も、デバイスとその鍵はアカウントに残ります。そのため、利用を再開するときに設定し直す必要はありません。

## 関連ガイド

- [VPNサブスクリプションを管理または解約する](/vpn/manage-subscription)
- [プランのアップグレードまたはストレージの追加](/account/upgrade-storage)
- [支払いの失敗や身に覚えのない請求を解決する](/troubleshooting/billing)
