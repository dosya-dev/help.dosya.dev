---
{
  "articleId": "hc-family-plan",
  "locale": "tr",
  "revision": 2,
  "title": "Aile planını kurun ve yönetin",
  "summary": "Ücretli ortak depolama alanını aile üyeleriyle paylaşın. Plana dahil beş kişilik kontenjanı ve davetleri yönetin, bir kişiye alan ayırın, kullanımı inceleyin ve biri ayrıldığında neler olduğunu öğrenin.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-12-13",
  "verification": "Güncel Faturalandırma Aile planı kartı, aile API yolları ve testleri, aile ortak depolama alanı mantığı, ödeme kontrolü ve 0401 ile 0402 geçişleri üzerinden 2026-10-15 tarihinde kaynak kodu incelendi. Davet, çıkarma, satın alma veya üretimde aile değişikliği yapılmadı. Alan ayırma bölümü 2026-12-13 tarihinde family-card.tsx, family-reservation-dialog.tsx, family.* metinleri, reservation.ts ve setFamilyReservation ile kaynak üzerinden doğrulandı. Üretimde alan ayrılmadı.",
  "related": [
    "hc-plan-choose",
    "hc-plan-upgrade-storage",
    "hc-free-plan",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "dosya.dev aile planı",
    "aile bulut depolama",
    "aileyle depolama paylaşma",
    "aile depolama planı",
    "aile üyesi davet etme",
    "ortak bulut depolama",
    "aile depolama alanı ayırma",
    "aile depolama sınırı"
  ],
  "sourceRevision": 2,
  "sourceHash": "1786ff10de5836db7bfb66ae967342ea4db9d5c84ed983f1e6f5ace36d09d474"
}
---
Her ücretli dosya.dev planı depolama kontenjanını ve faturasını aile üyeleriyle paylaşabilir. Plan ücretini ödeyene **beş aile kontenjanı dahildir**. Kendisi bunlardan birini kullanmaz. Abonelik destekliyorsa Faturalandırma bölümünden satın alma penceresindeki üst sınıra kadar ek aile kontenjanı alınabilir.

Her kişinin ayrı dosya.dev hesabı kalır. Aile kartı gizlilik sınırını açıkça belirtir: **“Dosyalarınız gizli kalır. Yalnızca ortak depolama alanı ve fatura paylaşılır.”** Üyelik, aileye birbirinin çalışma alanı veya dosyalarına erişim vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/family-plan-workflow-map-2026-10-15.webp" alt="Ücreti ödeyenin uygunluğu, davet, ortak kullanım incelemesi ve güvenli üye çıkarma veya ayrılmayı gösteren aile planı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kontenjanlar ve davetler için Üyeler görünümünü kullanın. Ortak depolama alanına kişi ekleyip çıkarmadan önce Kullanım bölümünü kontrol edin. <a class="workflow-map-full" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: üyeyi davet edip doğrulayın

1. Plan ücretini ödeyen hesapta oturum açın. **Faturalandırma** bölümünü açıp **Aile planı** kartını bulun.
2. **Üyeler** bölümünde kullanılan kontenjan sayısını kontrol edin. Bekleyen davetler sınıra sayılır.
3. Alıcının hesap e-postasını girip **Davet et** seçeneğini seçin. Davet yedi gün sonra geçersiz olur.
4. Alıcıdan eşleşen, doğrulanmış e-posta hesabında oturum açarak daveti açıp kabul etmesini isteyin.
5. **Üyeler** bölümüne dönün. Satırın **Davet edildi** yerine etkin olduğunu doğrulayın. Ortak toplamda kişi başına katkı için **Kullanım** bölümünü kullanın.
6. Her iki hesabın aynı ortak depolama alanını bildirdiğini, her kişinin yalnızca kendi çalışma alanı izinlerinin açtığı içeriği gördüğünü doğrulayın.

## Plan ücretini ödeyenin kontrolleri

Plan ücretini ödeyen bekleyen daveti yeniden gönderebilir, geçersiz kılabilir veya etkin üyeyi çıkarabilir. Bekleyen davet kontenjanı dolu tutar. Dâhil kontenjanlar doluysa başka kişi eklemeden önce üye çıkarın veya kullanılmayan daveti geçersiz kılın.

Uygunsa **Ek aile kontenjanı satın al** ek kontenjan penceresini açar. Katalog en fazla on ek kontenjan sunar. Aile kartı dâhil ve ek kontenjan sayılarını ayrı gösterir. Aile kapasite üstündeyken abonelik sona ererse kimse otomatik çıkarılmaz. Sayı güncel sınıra inene veya kapasite geri gelene kadar yeni davetler bekler.

Etkin üyeyi çıkarmak hesabını ücretsiz plana döndürür. Dosyaları plan ücretini ödeyene aktarılmaz veya çıkarma sırasında silinmez. Kişi kendi toplamının ücretsiz kontenjanı aşıp aşmadığını bilsin diye işlemden önce **Kullanım** bölümünü kontrol edin.

## Bir kişiye depolama alanı ayırın

Varsayılan olarak ailedeki herkes tek bir ortak depolama alanını kullanır. Bu yüzden bir üye, diğerlerinin kullanmayı planladığı alanı doldurabilir. Plan ücretini ödeyen kişi, **Alan ayır** düğmesiyle etkin bir üyeye depolama alanı ayırabilir. Ayrılan alan yalnızca o kişiye ait olur ve aynı zamanda kullanabileceği alanın üst sınırını belirler. Açılan pencere bunu açıkça belirtir: **“Bu alan [ad] için ayrılır ve bu kişinin sınırıdır. Ailedeki başka kimse bu alanı kullanamaz.”**

1. Plan ücretini ödeyen hesapta oturum açın. **Faturalandırma** bölümünü açıp **Aile planı** kartını bulun.
2. Etkin bir üyenin yanındaki **Alan ayır** düğmesini seçin. Bekleyen davetlere, kabul edilene kadar alan ayrılamaz.
3. Miktarı eksi ve artı düğmeleriyle ayarlayın ya da GB cinsinden tam sayı olarak yazın. Pencere, kişinin şu anki kullanımını ve ona ayırabileceğiniz en yüksek miktarı gösterir. **En fazla** düğmesi bu değeri girer.
4. **[boyut] ayır** düğmesini seçin. Bundan sonra üyenin yanındaki düğme **Alan ayır** yerine ayrılan boyutu gösterir. Miktarı değiştirmek için bu düğmeyi, ardından **[boyut] kaydet** düğmesini seçin.

Bir kişiye ayırabileceğiniz en yüksek miktar, planın depolama alanından başkalarına ayrılmış alan düşüldükten sonra kalan miktardır. Miktar sığmazsa pencere şunu gösterir: **“[ad] için ayrılabilecek alan yalnızca [boyut]. Daha fazla alan açmak için başka birinin ayrılan alanını azaltın.”** Ayrılan alanların toplamı planı aşsa bile bir kişinin ayrılan alanını her zaman azaltabilirsiniz.

Kişinin zaten depoladığından daha az alan ayırırsanız hiçbir şey silinmez. Kişi, kullanımı yeni miktarın altına inene kadar yeni yükleme yapamaz. Pencere, kaydetmeden önce sizi uyarır.

Üye **[ödeyen] sizin için ayırdı** ve **“Bu alan yalnızca size ait. Yüklemeler [boyut] dolunca durur.”** ifadelerini görür. Ayrılan alanı olmayanlar kalan alanı paylaşır. Bu alan **Ortak boş alan** olarak görünür. Ayrılmış ama henüz kullanılmayan alan **Ayrılan, kullanılmayan** olarak görünür.

Ayrılan alanı kaldırmak için **Ayrılan alanı kaldır** düğmesini seçin. Kişinin dosyaları yerinde kalır ve kişi ortak alandaki boş alanı yeniden paylaşır. Alan ayırmak ücretli plan gerektirir: Plan ücretini ödeyenin planı sona ererse ayrılan alanlar da aile planının geri kalanıyla birlikte geçerliliğini yitirir.

## Üye kontrolleri ve sonuçlar

Üye **Sizinle paylaşılan** rozeti görür ve **Aile planından ayrıl** seçeneğini seçebilir. Onay, hesabın **5 GB** ücretsiz plana döneceğini açıklar. Ayrılmada hiçbir şey silinmez. Ancak kişi 5 GB üstü veri saklıyorsa kullanımını azaltana veya ücretli plan seçene kadar yüklemeleri duraklar.

Güncel üye ayrılmadan ayrı plan alamaz. Üyelik plan ücretini ödeyenin ortak depolama alanına bağlıyken ödeme **“Leave the family plan before buying a plan of your own”** döndürür.

Plan ücretini ödeyenin aboneliğini sonlandırmak veya ücretini iade etmek etkin üyeleri de ücretsiz plan kurallarına döndürür. Yakın aile planı ödemesini geri almadan önce [iade sonuçlarını](/account/request-refund) inceleyin.

## Beklenen sonuç

Plan ücretini ödeyen kabul etmiş hesabı Üyeler bölümünde etkin görür. İki taraf ortak depolama alanı toplamını görür. Hesaplar birbirinin özel dosyalarına erişim kazanmaz.

## Sorun giderme

**Davetin süresi dolmuş.** Alıcı plan ücretini ödeyenden yeniden göndermesini istemelidir. Yenilenen bağlantı yeni yedi günlük süre alır.

**Kişi zaten ailede görünüyor.** Hesap yalnızca bir ailenin ortak depolama alanına katılabilir. Başkasına geçmeden mevcut aileden ayrılmalıdır.

**Davet et devre dışı.** Kontenjanların dolu olup olmadığını, bekleyen daveti, kapasite aşımını veya plan ücretini ödeyenin ücretli planının bitip bitmediğini kontrol edin.

**Kullanım, plan ücretini ödeyenin dosyalarından fazla.** Sayı onunla ortak depolama alanındaki her etkin üyenin kayıtlı verisini içerir.

**Ortak alanda boş yer olmasına rağmen üye yükleme yapamıyor.** Üye, kendisine ayrılan alanın sınırına ulaşmış olabilir. Plan ücretini ödeyen kişi, üyenin yanında görünen ayrılan boyuta tıklayarak bu alanı artırabilir veya kaldırabilir.

**Aile kartında “Ayrılan alanlar planınızı aşıyor.” uyarısı görünüyor.** Örneğin bir plan değişikliğinden sonra planın depolama alanı ayrılan toplamın altına düşmüştür. Herkesin yükleme yapabilmesi için ayrılan alanları toplam plana sığana kadar azaltın.

## İlgili kılavuzlar

- [Depolama gereksinimine uygun plan seçin](/account/choose-plan)
- [Plan yükseltin veya depolama ekleyin](/account/upgrade-storage)
- [Ücretsiz plan kontenjanlarını anlayın](/account/free-plan-allowances)
- [İade isteyin ve değişiklikleri anlayın](/account/request-refund)


