---
{
  "articleId": "hc-share-analytics",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısı analizini okuyun",
  "summary": "Tek bağlantının ilk açılma, indirme, ziyaretçi erişimi, alıcı doğrulaması ve en yeni 25 erişim olayını doğru yorumlayın.",
  "category": "sharing",
  "articleSlug": "analytics",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel paylaşım listesi yolu, analiz sayfası, uç nokta, kayıt sorgusu, kullanıcı aracısı çözümleyicisi, indirme sayacı ve testlerle incelendi: apps/web/src/pages/shared.tsx; apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Üretim analizi sorgulanmadı.",
  "related": [
    "hc-link-activity",
    "hc-share-delivery-audit",
    "hc-revoke-link"
  ],
  "keywords": [
    "paylaşım analizi",
    "bağlantı görüntülenmeleri",
    "indirme analizi",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "d75f0245f3b5f66d939555d840c5d2548a1956feadfeac3a3409e469695e1e21"
}
---
Paylaşım analizi tek tarayıcı paylaşımının kaydedilmiş etkinliğini bildirir. Erişim ve zamanı gösterebilir. Genel ziyaretteki kişiyi tanımlayamaz veya tek olayı hangi doğrulanmış alıcının ürettiğini kanıtlayamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/analytics-workflow-map-2026-10-14.webp" alt="Paylaştıklarım listesinden görünürlük, zaman aralığı, erişim günlüğü, denetimler, alıcı doğrulaması ve erişime paylaşım analizi akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Seçilen zaman çizelgesini yorumlamadan veya şüpheli satırda işlem yapmadan bağlantı ayarlarını ve tüm zamanların kanıtını okuyun. <a class="workflow-map-full" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Web’de **Paylaşıldı** → **Paylaştıklarım** bölümünü açın. **Ada veya kişiye göre filtreleyin…** ile arayın; **Tümü**, **Etkin**, **Süresi dolmak üzere**, **Süresi doldu** veya **Geçersiz kılındı** seçenekleriyle filtreleyin. Satırın **Görüntülenme** hücresi tüm zamanların görüntülenmesini, altında indirmesini gösterir. Gerekiyorsa seçmeden kaydedin. Ayrıntı yolu `/shared/{link_id}` bu iki sayıyı tekrarlamaz.
2. Başlıktaki ad, boyut, bölge, paylaşan ve yaşı doğrulayın. Üç günden az kalınca **Bitmek üzere**, süre geçince **Süresi doldu**, sonlandırılınca **İptal** olur. URL şeridi **URL'ye sahip herkese açık**, **Davet edilen N adresle sınırlı** veya **Bu bağlantı artık çalışmıyor** der.
3. Görünürlük açıklamasını okuyun. Genel URL’de ziyaretçi geri döndürülemez IP özetiyle sayılır; kim olduklarını bilmediğiniz açıkça belirtilir. Aynı özetten tekrar ziyaretler süresiz tekilleştirilir. Kısıtlı URL’de başlık, dosya baytları sunulmadan tek kullanımlık kodla posta kutusu kontrolünü kanıtlayan adresleri sayar.
4. **Zamana göre erişim** altında **7 gün**, **30 gün** veya **90 gün** seçin; varsayılan 30 gündür. **İlk açılmalar**, özetlenmiş adres başına ilk gözlenen açılmayı, **İndirmeler** tekilleştirmeden her kayıtlı indirmeyi sayar. Seçici yalnızca grafiği etkiler. Görünürlük başlığı, erişim ve günlük toplamı değişmez; tüm zamanların liste sayıları **Paylaşıldı** bölümünde kalır.
5. Boş grafiği doğru yorumlayın. Hiç kayıt yoksa **Henüz kayıt yok** ve **Henüz grafik verisi yok. İlk açılma bir dakika içinde burada görünür.** görünür. Aralık dışında etkinlik varsa **Son N günde açılma yok. Daha geniş bir aralık deneyin.** der.
6. **Erişim günlüğü — Tüm açılma ve indirmeler, en yenisinden başlayarak** bölümünü inceleyin. Uç nokta en fazla 25 satır getirir; sayfada daha fazla yükleme denetimi yoktur. **Tümü**, **Açılmalar** ve **İndirmeler** yüklenenleri yerelde filtreler. **Gösterilen olaylar: X/Y**, görüneni tüm zamanların satırlarıyla karşılaştırır.
7. Her satırın **Zaman**, **Olay**, **Ziyaretçi**, **Ülke** ve **Cihaz** değerlerini kullanın. **Ziyaretçi**, IP özetinin ilk sekiz karakteri veya `unknown` olur. Tam özet ve ham adres tarayıcıya gelmez. Ülke, uç hizmetin iki harfli kodudur. Eksik değerin ipucu **Bu olay için bilinmiyor** olur. Cihaz/tarayıcı adları kayıtlı kullanıcı aracısından gelir.
8. Sağ denetimlerde son/süre, erişim modu, parola ve **İndirmeler** kontrol edin. İndirme ilkesi **İzinli** veya **Salt görüntüleme** olur. Panel en fazla indirme sayısını, kalan indirmeyi veya tüm zamanların toplamını göstermez.
9. Kısıtlı bağlantıda **Davet edilenler** her adresi **Doğrulandı** veya **Açılmadı** gösterir. Doğrulandı, her açılmayı değil ilk başarılı kod kabulünü kaydeder. Yalnızca belirli alıcılar izinli olsa da tek erişim satırı o e-postaya bağlanamaz.
10. Tekil ziyaretçinin cihaz/tarayıcı bileşimi için **Kimler erişti** bölümünü okuyun. Özet en fazla 5.000 ziyaretçiyle sınırlıdır. Ülke dağılımı en yeni yüklenen olaylardan gelir; eski veya konumu bulunamayanlar bilinmeyene girer. Tüm zamanların coğrafya raporu saymayın.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Durum, zaman çizelgesi, anonim erişim günlüğü, bağlantı denetimleri, davetliler ve erişimle tek bağlantı analizi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sayfa, tüm zamanların kanıtını aralıkla sınırlı çizelgeyle birleştirir. Etiket ve sınırlar, her panelden hangi sonucun çıkarılacağını belirler. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Erişim ve hatalar

Ayrı analiz planı gerekmez. Paylaşılan hedefi klasör kapsamında içeren çalışma alanı üyesi olmalısınız. **view_own_shares** izni olan üye oluşturduğu bağlantıyı inceleyebilir; iş arkadaşınınki için **view_all_shares** gerekir. Gizli hedef, varlığını açıklamak yerine eksik döner.

Yükleme hatasında **Bu paylaşım bağlantısı kullanılamıyor**, sonra API ayrıntısı veya **Silinmiş olabilir veya görüntüleme izniniz olmayabilir.** görünür. **Paylaşılanlara dön** kullanıp satırı yeniden açın. Ayrıntı **Share link not found**, **Associated resource not found**, **Not a member**, **You don't have permission to view share links** veya **You don't have permission to view this share link** olabilir. Yalnızca 7, 30, 90 aralıkları geçerlidir; başkası **range must be one of 7, 30, 90** ile reddedilir.

## Beklenmeyen etkinlikte ne yapılır?

Zamanı, hedef kitle ve ilkeyle karşılaştırın. Erişim durmalıysa **Geçersiz kıl** seçip **Bu bağlantıyı geçersiz kıl** uyarısını okuyun. Taşıyanların hemen erişimi kaybedeceğini, günlüğün kalacağını ve geri alınamayacağını kabul ettikten sonra onaylayın. Önceden indirilen kopyalar silinmez.

## Beklenen sonuç

Tüm zamanların sayılarıyla seçili aralığı, olayla alıcı kaydını ve örneklemenin nerede uygulandığını açıklayabilirsiniz. Analizi incelemek bağlantıyı değiştirmez veya bildirim göndermez.

## İlgili kılavuzlar

- [Tek erişim olayını inceleyin](/sharing/share-access-event)
- [Ziyaretçi sayılarını okuyun](/sharing/share-read-visitors)
- [Analiz dışa aktarma sınırlarını öğrenin](/sharing/export-analytics)
- [Hassas gönderimi denetleyin](/sharing/audit-delivery)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
