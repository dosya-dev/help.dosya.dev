---
{
  "articleId": "hc-store-plan-buy-restore",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil uygulamada depolama planı satın alın veya geri yükleyin",
  "summary": "iPhone veya Android’deki dosya.dev uygulamasında depolama boyutu seçin, App Store ya da Google Play üzerinden ödeyin ve planı yeni telefonda geri yükleyin.",
  "category": "account",
  "articleSlug": "store-plan-buy-restore",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/mobile/app/upgrade.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/billing/purchaseFlow.ts, apps/mobile/src/billing/paywallModel.ts, apps/mobile/src/billing/ActivationSheet.tsx, apps/mobile/src/billing/CodeSheet.tsx, apps/mobile/src/billing/revenuecat.ts, apps/mobile/src/upload/startFromPicker.ts, apps/mobile/src/i18n/messages/en.json ve apps/api/src/lib/billing/store/eligibility.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için gerçek satın alma, iptal veya para iadesi yapılmadı.",
  "related": [
    "hc-store-plan-manage",
    "hc-plan-choose",
    "hc-mobile-change-phone"
  ],
  "keywords": [
    "uygulamada depolama satın alma",
    "uygulama içi abonelikler",
    "satın alımları geri yükleme",
    "App Store depolama planı",
    "Google Play depolama planı",
    "daha fazla alan alma"
  ],
  "sourceRevision": 1,
  "sourceHash": "a8f92bffd474dd38dc7243c6c0e9789dffefb4e8f709ac0f2dba15667ee3f42c"
}
---
iPhone, iPad ve Android için dosya.dev uygulamasından doğrudan depolama planı satın alabilirsiniz. Ödemeyi Apple’a veya Google’a yaparsınız, alan dosya.dev hesabınıza eklenir ve oturum açtığınız her yerde geçerli olur: web, masaüstü, telefon ve TV.

Boyutlar web planlarıyla aynıdır: 100 GB, 500 GB, 1 TB, 2 TB, 4 TB, 6 TB, 8 TB, 10 TB ve 20 TB. Her biri aylık veya yıllık yenilenebilir. Mağaza, fiyatı yerel para biriminizde gösterir, bu yüzden web fiyatından farklı olabilir. Boyut seçmek için [plan seçme rehberine](/account/choose-plan) bakın.

## Başlamadan önce

- Alanın ekleneceği dosya.dev hesabıyla oturum açın. Satın alma o hesaba bağlanır.
- Uygulama içi planlar yalnızca App Store ve Google Play sürümlerinde vardır. Web sitemizden indirilen Android uygulaması bunları göstermez. Bu sürümü kullanıyorsanız web’deki **Faturalandırma** bölümünü kullanın.
- Alan, sahibi olduğunuz çalışma alanlarında geçerlidir. Başkasının çalışma alanında yüklemeler sahibin alanını kullanır.

## Adımlar: plan satın alın

1. **Ayarlar** sekmesini açıp **Get more space** seçeneğine dokunun. Bu satır mevcut planınızın adını da gösterir.
2. Boyutlar arasında geçmek için **Less space** ve **More space** düğmelerini kullanın. Seçilen boyut ve fiyatı ekranın üstünde görünür.
3. **Aylık** veya **Yıllık** seçin. Yıllık fiyat, ne kadar tasarruf ettiğinizi **Save {pct}% vs monthly** ile gösterir.
4. O boyutun depolama alanını ve özelliklerini **What you get** bölümünde inceleyin.
5. **Continue to App Store** veya **Continue to Google Play** seçeneğine dokunup mağaza ekranında ödemeyi onaylayın.

Bu ekrana yükleme sırasında da ulaşabilirsiniz. Dosya alanınıza sığmayacak gibiyse uyarıda **Get more space** seçeneği görünür.

## Beklenen sonuç

Uygulama birkaç saniye **Activating your plan…**, sonra **You're on {plan}.** gösterir. **Tamam** seçeneğine dokunun. Yeni sınırınız **Ayarlar** içinde ve web’deki **Faturalandırma** sayfasında görünür.

Görebileceğiniz diğer mesajlar:

- **Your purchase is waiting for approval.** Bir ebeveynin onaylaması gerekir; örneğin Aile Paylaşımı’ndaki Satın Alma İzni İste özelliğiyle. Ebeveyn onayladığında plan etkinleşir.
- **Your purchase went through. We're still activating it; check again in a moment or contact us.** Mağaza ödemeyi aldı ama planın etkinleştirilmesi gecikiyor. Bir dakika bekleyip ekranı yeniden açın veya **Contact us** seçeneğine dokunun.
- **This purchase belongs to another dosya account. Sign in to that account to use it.** Bu Apple veya Google hesabı zaten başka bir dosya.dev hesabı için ödeme yapıyor.

## Adımlar: planı yeni telefonda geri yükleyin

Uygulamayı yeniden kurunca veya başka telefona geçince **Get more space** hâlâ eski planınızı gösteriyorsa bu adımları izleyin.

1. Satın alırken kullandığınız dosya.dev hesabıyla oturum açın.
2. Telefonun, ödemeyi yapan Apple Hesabı’nı veya Google hesabını kullandığını kontrol edin.
3. **Ayarlar** sekmesini açın, **Get more space** ve ardından **Restore purchases** seçeneğine dokunun.

Mağazada o hesaba ait bir satın alma yoksa uygulama **We found no purchases to restore for this App Store account.** (veya Google Play hesabı) mesajını gösterir. İki oturumu da kontrol edip yeniden deneyin. Dosyalarınız bu adımdan etkilenmez, hesabınızda kalır. Telefon değiştirmenin geri kalanını [telefon değiştirme rehberi](/account/mobile-change-phone) anlatır.

## Uygulama size plan satmıyorsa

İki kez ödeme yapmamanız için uygulama önce hesabınızı kontrol eder. Fiyat yerine şunları görebilirsiniz:

- **Your plan is managed on the web.** Zaten web’de ödüyorsunuz. Planı tarayıcıda **Faturalandırma** bölümünden değiştirin.
- **Your plan comes from a family plan.** Alanınızın ücretini bir aile üyesi ödüyor.
- **Your family plan is managed on the web.** Aile planının ücretini web’de ödüyorsunuz.
- **Your plan is managed through App Store.** (veya Google Play) Diğer türdeki telefonunuzda abone oldunuz. Aboneliği orada yönetin.

Bu mağazada zaten aboneyseniz ekranda bunun yerine **Manage subscription** görünür. Sonrası için [mağaza planını yönetme rehberine](/account/store-plan-manage) bakın.

## Kodunuz mu var?

Promosyon kodu girmek için **Have a code?** seçeneğine dokunun. iPhone’da çalışan bir kodu kopyalar ve Apple’ın kod kullanma ekranını açarız. Kodu oraya yapıştırın. Bazı kodlar yalnızca web’de çalışır. Uygulama bunu **This code can't be used in the app.** ile bildirir.

## İlgili rehberler

- [App Store veya Google Play’den alınan planı yönetin](/account/store-plan-manage)
- [Depolama ihtiyacınıza uygun planı seçin](/account/choose-plan)
- [Yeni telefona geçin, bulut kopyalarını koruyun](/account/mobile-change-phone)