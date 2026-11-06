---
{
  "articleId": "hc-share-match-recipient-activity",
  "locale": "tr",
  "revision": 1,
  "title": "Alıcıyla paylaşım etkinliğini karşılaştırın",
  "summary": "Alıcı doğrulaması ve anonim erişim günlüğünü doğru kullanın. Kanıt olmadan tek tek açma veya indirmeleri adı bilinen kişiye atamayın.",
  "category": "sharing",
  "articleSlug": "share-match-recipient-activity",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts ve apps/api/src/lib/repo/repo-d1/shares.unit.test.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretim durumu: alıcı etkinliği oluşturulmadı.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım alıcısı etkinliği",
    "dosya bağlantısı erişim günlüğü",
    "alıcı doğrulama analizi",
    "paylaşım gizliliği"
  ],
  "sourceRevision": 5,
  "sourceHash": "8a88cdddc0413e10b2db6fc0c55d5f956dde8042e329a6259610ce4b01b267db"
}
---
dosya.dev hangi davetli adreslerin doğrulandığını ve ayrıca anonim bağlantı olaylarını gösterebilir. Belirli bir **Açıldı** veya **İndirildi** satırının adı bilinen alıcıya ait olduğunu kanıtlayamaz. Ürünün saklamadığı bağlantıları kurmadan iki paneli birlikte kullanın.

<figure class="help-screenshot"><a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp"><img src="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp" alt="Adı bilinen alıcının doğrulamasını anonim açma ve indirme olaylarından ayıran analiz yorumlama akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Davet edilenler bölümünde gelen kutusunu kimin doğruladığını kontrol edin. Erişim günlüğü satırlarını kişiye ait kanıt değil anonim etkinlik olarak ele alın. <a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Veriler ne anlama gelir?

Sınırlı bağlantıda **Davet edilenler** her e-postayı **Doğrulandı** veya **Açılmadı** olarak listeler. Doğrulama zamanı o adresin tek kullanımlık kodu doğrulandığında yazılır. Gelen kutusuna erişimi ve kişinin paylaşım kontrolüne ulaştığını kanıtlar. Sonraki her açılmanın zamanı değildir.

**Erişim günlüğü**, olay zamanını, **Açıldı** veya **İndirildi** türünü, ağ adresi özetinin sekiz karakterlik başını, uç sunucu sağladıysa ülkeyi ve çözümlenmiş cihaz bilgisini saklar. Alıcı e-postası sütunu yoktur. 30 dakikalık alıcı erişim çerezi de olayda doğrulanmış adresi adlandırmaz. Sınırlı bağlantılarda bile satırlar kişilere atanamaz.

Herkese açık bağlantıda davet listesi hiç yoktur. URL’ye sahip herkes kullanabilir. Analiz başlığı, bağlantı sahibinin bu kişilerin kim olduğunu bilmediğini doğru şekilde belirtir.

## Adımlar

1. **Paylaşıldı** bölümünü açıp ilgili bağlantıyı seçin ve analiz sayfasına gidin.
2. **Erişim** alanında **Davet edilen N kişi** mi yoksa **Bağlantısı olan herkes** mi yazdığını kontrol edin. Adı bilinen doğrulama verileri yalnızca ilkinde bulunur.
3. Sınırlı bağlantıda **Davet edilenler** bölümünü inceleyin. Her adres için yalnızca **Doğrulandı** veya **Açılmadı** durumunu kaydedin.
4. Kaç davetlinin doğrulandığını gösteren başlığı okuyun. Bu sayıyı toplam ziyaret sayısı olarak değerlendirmeyin.
5. Seçilen grafik aralığındaki ilk açılma ve indirmeleri incelemek için **7 gün**, **30 gün** veya **90 gün** kullanın.
6. **Erişim günlüğü** altında **Tümü**, **Açılmalar** veya **İndirmeler** ile süzün. Ziyaretçi tanıtıcısı, ülke ve cihazı olayın bağlamı olarak okuyun.
7. Bir alıcı indirmesinin tamamlanıp tamamlanmadığını sorarsa kendi onayını veya ayrı bir kontrollü bağlantıyı kullanın. Yalnızca zaman, konum veya cihaza bakarak anonim satırı ona atamayın.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Davet edilenler paneliyle anonim açma ve indirme olaylarının Erişim günlüğünü yan yana gösteren dosya.dev paylaşım analizi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yan panel kimin doğrulandığını gösterir. Olay tablosu ne olduğunu, zamanını ve hangi anonim ziyaretçi tanıtıcısından geldiğini gösterir. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sayım ve gizlilik sınırları

Açılmalar saklanan adres özetiyle tekilleştirilir. Grafik tekrar ziyaretler yerine ilk açılmaları gösterir. İndirmeler tekilleştirilmez. Erişim dağılımları en fazla 5.000 ziyaretçi okur ve kesildiğinde **İlk 5.000 ziyaretçi üzerinden sayıldı.** gösterir. Erişim günlüğü API’si her seferinde 25 satır döndürür. Ekran toplam olay sayısını ve bunlardan kaçının yüklendiğini belirtir.

Uç sunucu olayın konumunu belirleyemediyse veya satır ülke kaydı başlamadan önceyse ülke `-` olabilir. Tarayıcı ve cihaz etiketleri kayıtlı kullanıcı aracısından çıkarılır. Bu alanların hiçbiri anonim ziyaretçi tanıtıcısını kimliğe dönüştürecek kadar güvenilir değildir.

Bu sayfayı görüntülemek için oluşturan kişinin kaydında **Kendi paylaşım bağlantılarını görüntüle**, başka üyenin kaydında **Tüm paylaşım bağlantılarını görüntüle** gerekir. Çalışma alanı ve hedef kapsamı da geçerlidir. Gizli hedef, bilinmeyen bağlantıyla aynı bulunamadı yanıtını verir.

## Beklenen sonuç

İnceleme doğrulanmış davetlileri anonim erişim olaylarından ayırır. Bildirimlerde kimin e-posta doğruladığı ve bağlantının nasıl kullanıldığı söylenebilir. Belirli bir açma veya indirme adı bilinen kişiye atanmaz.

## İlgili kılavuzlar

- [Paylaşım analizini okuyun](/sharing/analytics)
- [Bağlantı etkinliğini okuyun](/sharing/link-activity)
