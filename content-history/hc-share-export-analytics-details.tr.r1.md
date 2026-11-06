---
{
  "articleId": "hc-share-export-analytics-details",
  "locale": "tr",
  "revision": 1,
  "title": "İnceleme için paylaşım analizini kaydedin",
  "summary": "7, 30 veya 90 günlük analizi inceleyip görünen 25 olaylık tabloyu kaydedin. Web’de CSV dışa aktarma desteği bulunmadığını dikkate alın.",
  "category": "sharing",
  "articleSlug": "share-export-analytics-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde mevcut kaynak davranışıyla yerelde incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/share-analytics.tsx ve apps/api/src/pages/api/shares/[id]/analytics.ts. Bağlantı bazında dışa aktarma işlemi yoktur. Başlık, sınırlı görünen kanıtı elle kaydetmeyi anlatacak şekilde düzeltildi. Gövde talimatları ve ilk tam inceleme tarihi korundu. Üretimde dışa aktarma denenmedi.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım analizi dışa aktarma ayrıntıları",
    "Paylaşım analizi ayrıntıları",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "a2468fb54251226414d4c38c970ad372681c6d146e0910154cc77a4ff37928b0"
}
---
Web analiz sayfasında CSV veya dışa aktarma denetimi yoktur. Aralığı, sayaçları, erişimi, alıcıları ve en yeni 25 olayı inceleyip görünen kanıtı saklayabilirsiniz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" alt="Doğru bağlantı analizini açma, en yeni 25 olayı filtreleme, görünen sütunları kaydetme ve CSV olmadan sayfayı yakalamanın dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Web istemcisinde dışa aktarma işlemi yoktur. Analizi seçili aralığı, yüklenen satır sınırı ve Bilinmiyor ülkesinin anlamıyla birlikte saklayın. <a class="workflow-map-full" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Paylaşıldı** → **Paylaştıklarım** bölümünü açın, bağlantıyı seçin. Analiz sayfasında tam URL’sini ve durumunu doğrulayın.
2. **7 gün**, **30 gün** veya **90 gün** seçin. Zaman çizelgesi ilk açılma ve indirmeleri günlere göre gösterir. Aynı özetlenmiş IP’den dönüş yeni ilk açılma sayılmaz.
3. Erişim günlüğünün üzerinde **Tümü**, **Açılmalar** veya **İndirmeler** kullanın. Filtre yalnızca yüklenen satırlara uygulanır. Web sayfası en yeni 25 olayı ister ve **Gösterilen olaylar: N/total** gösterir.
4. Görünen sütunları kaydedin: **Zaman**, **Olay**, **Ziyaretçi**, **Ülke** ve **Cihaz**. Ziyaretçi, tek yönlü IP özetinin sekiz karakterlik parçasıdır. **Bilinmiyor** ülkesi, uç hizmet konumu eksik olduğunda veya ülke kaydı eklenmeden yazılan eski satırlarda görülür.
5. İnceleme kanıtı gerekiyorsa tarayıcının yazdırma veya ekran görüntüsü araçlarıyla sayfayı kaydedin. Web istemcisinde **Export**, CSV veya analiz indirme işlemi yoktur.
6. Seçili aralığı, kayıt zamanını, yüklenen satır sayısını ve toplam olay sayısını notunuza ekleyin. Görünen ülke sayımının yüklenen 25’ten ötesini kapsadığını ima etmeyin.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="İnceleme kaydı için kullanılan erişim ve indirme satırlarıyla paylaşım etkinliği özeti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Web istemcisinde dışa aktarma düğmesi yoktur. Etkinlik özetini, seçili aralığı ve **Gösterilen olaylar: N/total** satırını birlikte kaydedin. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Web uygulamasının gerçekten gösterdiği analizin aralığı ve satır sınırı belirtilmiş kaydı elinizdedir. Var olmayan bir dışa aktarma özelliği ileri sürülmez.

**Erişim, en fazla 5.000 tekil ziyaretçi satırından cihaz ve tarayıcıları sayar; sınırda kesildiğini belirtir.**
**Kısıtlı bağlantı olayları tek tek alıcılara atfedilemez.**

## İlgili kılavuzlar

- [Paylaşım analizini okuyun](/sharing/analytics)
- [Bağlantı etkinliğini okuyun](/sharing/link-activity)
