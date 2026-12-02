---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "ja",
  "revision": 1,
  "title": "VPNサブスクリプションを管理または解約する",
  "summary": "dosyaのVPNサブスクリプションの確認、期間の変更、App StoreまたはGoogle Playでの解約、新しいデバイスでの購入の復元の方法を説明します。",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-apple/App/Shared/SettingsView.swift、apps/vpn-apple/App/Shared/NoPlanView.swift、apps/vpn-apple/App/Shared/Messages.swift、apps/vpn-apple/App/Shared/PurchaseStore.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt、apps/vpn-android/app/src/main/res/values/strings.xml、apps/api/src/lib/vpn/entitlement.ts、apps/api/migrations/0519_vpn_store_subscription.sqlと照合してローカルで確認しました。このガイドのために、実際の購入、解約、返金は行っていません。",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "VPNサブスクリプションの解約",
    "購入を復元",
    "App Storeのサブスクリプション",
    "Google Playのサブスクリプション",
    "返金"
  ],
  "sourceRevision": 1,
  "sourceHash": "09f1c33da2f78b9f35ff35015b2cd7772bb855c5156f94b26f5e643e8fe523c5"
}
---
このガイドは、dosya VPNアプリ内で購入したVPNサブスクリプションを対象としています。VPNをdosyaの有料プランで利用している場合は、Webアプリの**請求**でそのプランを管理してください。詳しくは[解約またはダウングレードのガイド](/account/cancel-or-downgrade)を参照してください。

## 現在の契約内容を確認する

dosya VPNアプリで**Settings**（設定）を開きます。アカウントにストアのサブスクリプションがある場合は、**VPN subscription**セクションが表示されます。ここには、**12 months**などの期間と、次回の請求日を示す**Renews**、または利用できる最終日を示す**Ends**のいずれかが表示されます。

このセクションがなく、**Plan**の行に**VPN included**と表示されている場合は、dosyaのプランでVPNを利用しています。

## 手順：iPhone、iPad、Macで解約する

1. dosya VPNで**Settings**を開き、**Manage subscription**を選択します。Appleのサブスクリプション画面が開きます。
2. **Cancel Subscription**を選択して確定します。

同じ画面はApp Storeからも開けます。プロフィール画像をタップし、**Subscriptions**をタップします。

## 手順：Androidで解約する

1. dosya VPNで**Settings**を開き、**Manage subscription**をタップします。Google Playのサブスクリプションページが開きます。
2. **dosya VPN**をタップしてから**Cancel subscription**をタップし、画面の指示に従います。

## 期待される結果

VPNは、支払い済みの期間が終わるまで引き続き使えます。**Settings**の表示は、**Renews**から、支払い済みの期間の終了日が付いた**Ends**に変わります。次回の請求を避けるには、更新日の24時間前までに解約してください。

アプリを削除しても、サブスクリプションは解約されません。

## 別のアプリストアで登録した場合

サブスクリプションは、購入したストアでのみ管理できます。どのストアかはアプリに表示されます。

- Androidの場合：**Manage it from the Apple device you subscribed on.**
- iPhone、iPad、またはMacの場合：**Bought on Google Play. Manage it in the Play Store on your Android device.**

VPN自体は、同じdosyaアカウントでサインインしているすべてのデバイスで引き続き使えます。

## 期間を変更する

上記の方法でストアのサブスクリプション画面を開き、別の期間を選びます。変更が適用される時期と差額の請求方法は、AppleとGoogleが決定します。

## 購入を復元する

アプリを再インストールしたあとや新しいスマートフォンに移行したあとに、サブスクリプションに登録しているにもかかわらずアプリに**Get dosya VPN**が表示される場合は、この方法を使います。

1. 以前と同じdosyaアカウントでdosya VPNにサインインします。
2. デバイスで、サブスクリプションを購入したApple AccountまたはGoogleアカウントを使っていることを確認します。
3. **Get dosya VPN**で**Restore purchases**を選択します。

何も見つからなかった場合は、アプリにその旨が表示されます。dosyaアカウントとストアのアカウントの両方が正しいことを確認してから、もう一度お試しください。

## 支払ったのにVPNが有効にならない場合

有効化は通常数秒で完了します。画面が変わらない場合は、iPhone、iPad、またはMacでは**Check again**を、Androidでは**I've upgraded, check again**を選択してください。ファミリー共有の「承認と購入のリクエスト」など、承認が必要な購入では、承認されしだいVPNが有効になります。

## 返金

ストアでの購入に対する返金は、AppleとGoogleが対応します。Appleの場合はreportaproblem.apple.comから、Googleの場合はGoogle Playの注文履歴から申請してください。

## 関連ガイド

- [dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)
- [ファイルを確認して解約またはダウングレードする](/account/cancel-or-downgrade)
- [支払いの失敗や身に覚えのない請求を解決する](/troubleshooting/billing)
