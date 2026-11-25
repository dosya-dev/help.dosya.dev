---
{
  "articleId": "hc-billing-request-refund",
  "locale": "tr",
  "revision": 3,
  "title": "İade isteyin ve etkilerini öğrenin",
  "summary": "İade koşullarını karşılıyorsanız dosya.dev iadenizi Faturalandırma bölümünden isteyin. Kapsanan tüm tahsilatları inceleyin ve ücretsiz plan depolama kurallarına hemen dönüşe hazırlanın.",
  "category": "account",
  "articleSlug": "request-refund",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/components/billing/refund-dialog.tsx, apps/api/src/pages/api/billing/refund.ts ve src/pages/terms-of-service.astro üzerinden kaynak kod incelendi. Ödeme, iade, abonelik iptali veya üretim hesabı değişikliği yapılmadı.",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-free-plan",
    "hc-contact-support",
    "hc-family-plan"
  ],
  "keywords": [
    "dosya.dev iade",
    "bulut depolama iadesi",
    "iade isteme",
    "14 gün iade",
    "abonelik iadesi",
    "faturalandırma iadesi"
  ],
  "sourceRevision": 1,
  "sourceHash": "577837f0cdb2fa35b73b144df89d1f6172955ba170364e2030f3e780b514a918"
}
---
dosya.dev ücretli plan veya depolama paketinde, yenileme ödemesi dâhil **ödemeden sonraki 14 gün içinde** tam iade sunar. Uygun hesap destek beklemeden **Faturalandırma** üzerinden isteği tamamlayabilir. İade ücretli planı hemen bitirir. Bu yüzden onaylamadan önce etki özetini okuyun.

İade, onay penceresinde gösterilen yakın tarihli uygun tahsilatları kapsar. Para **5 ila 10 iş günü içinde ödemeyi yaptığınız yönteme** döner. Gumroad gibi bir satıcı üzerinden yapılan satın alma, aynı satıcı üzerinden iade edilmelidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" alt="Faturalandırmada uygunluğu, tahsilat incelemesini, planın hemen bitmesini ve ödeme iade süresini gösteren dört aşamalı iade haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Planı sonlandıran iade düğmesini seçmeden önce listelenen tahsilatları ve ücretsiz plana hemen geçişin sonuçlarını inceleyin. <a class="workflow-map-full" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar: iade isteyin

1. Planın ödemesini yapan hesapta oturum açıp **Faturalandırma** bölümünü açın.
2. Mevcut abonelik kartında **İade iste** seçin. Sayfa bunun yerine **İade için destek ekibine ulaş** diyorsa bu bağlantıyı kullanın. İadeyi doğrudan tamamlama seçeneği kullanılamaz.
3. **[total] iade edilip planınız sonlandırılsın mı?** penceresinde her tarihi, açıklamayı ve tutarı geri almak istediğiniz ödemelerle karşılaştırın.
4. Penceredeki depolama, çöp kutusu, aile ve ödeme zamanı bildirimlerini okuyun. Sonuçlardan birini incelemeniz gerekiyorsa **Planımı sürdür** seçin.
5. **İade et: [total]** düğmesini bir kez seçin. İşlenirken pencereyi açık tutun. Kısmi sonuç ikinci tıklamayı devre dışı bırakır.
6. Tamamlanınca Faturalandırma sayfasını yeniden yükleyip ücretli planın bittiğini doğrulayın. Belirtilen 5 ile 10 iş günlük sürede başlangıçta kullandığınız ödeme yöntemini denetleyin.

## Hemen değişenler

Hesabınız **5 GB** depolamalı ücretsiz plana döner. Yalnız plan bitti diye mevcut dosyalar silinmez. Hesapta 5 GB üzeri veri varsa yeterli miktarda saklanan veriyi kaldırana veya yeniden kapasite alana kadar yüklemeler durur. Zaten çöp kutusundaki öğelere ücretsiz plan kuralı uygulanır. **7 gün** süresinden eski olanlar kaldırılır.

Ödeyen kişi ortak aboneliği iade ettiğinde etkin aile üyeleri kendi ücretsiz planlarına döner. Dosyaları hesaplarında kalır. Ancak herkes 5 GB ücretsiz sınırına uymalıdır. Başkaları için ödeme yapan hesapta iade istemeden önce [aile planının işleyişini](/account/family-plan) inceleyin.

Doğrudan iade işlemi **bir kez** kullanılabilir. 14 günlük süreden sonra, yasanın gerektirdiği durumlar dışında ödemeler genellikle iade edilmez. Yayımlanan koşullara göre dosya.dev kullanılmayan süre için kısmi alacak sağlamaz.

## Hataları ele alma

Bazı tahsilatlar iade edilirken işlemin tümü tamamlanamazsa hizmet şu mesajı gösterebilir: **“Part of your refund could not be processed. We have been notified and will finish it within one business day.”** İkinci iade isteği göndermeyin. Mesajı ve tahsilat listesini saklayın. Faturalandırma sayfasını yenileyin. Bu süreden sonra sorun çözülmediyse desteğe başvurun.

Para iade edilirken abonelik otomatik sonlandırılamazsa sayfa faturalandırma durumunu yenileyip sizi desteğe yönlendirir. Hesap e-postasını, görünen tarihi ve tutarı, ayrıca hatanın tam metnini ekleyin. Kartın tüm bilgilerini asla göndermeyin.

## Beklenen sonuç

Faturalandırma ücretli aboneliğin bittiğini gösterir. Hesap mevcut ücretsiz hakkını kullanır. Uygun tahsilat toplamı, başlangıçta kullanılan ödeme yöntemine dönmektedir.

## Sık sorulan sorular

### Aboneliği iptal etmek iade başlatır mı?

Hayır. Zamanlanmış iptalde plan ödenen dönem boyunca etkin kalır. **İade iste**, uygun yakın tarihli ödemeleri geri alan ve planı hemen bitiren ayrı işlemdir.

### Destek iadeyi başka karta gönderebilir mi?

Normal iade, başlangıçta kullanılan ödeme yöntemine yapılır. Belirtilen süre içinde ne zaman görüneceğini bankanın işlem süreci belirler.

## İlgili kılavuzlar

- [Dosyaları takip ederek iptal edin veya daha düşük plana geçin](/account/cancel-or-downgrade)
- [Ücretsiz plan haklarını öğrenin](/account/free-plan-allowances)
- [Yararlı bilgilerle desteğe başvurun](/troubleshooting/contact-support)
- [Aile planı kurun ve yönetin](/account/family-plan)

