---
{
  "articleId": "hc-lightroom-review-gallery-status",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev’de Lightroom galeri durumunu inceleyin",
  "summary": "Etkin çalışma alanının galeri satırında fotoğraf, müşteri, seçim ve bağlantı durumunu okuyun. Bağlantıyı açıp yayımlanan koleksiyonu doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-review-gallery-status",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/galleries/index.ts, apps/api/src/lib/galleries/store.ts, apps/api/src/lib/galleries/limits.ts ve apps/api/src/lib/galleries/access.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim galeri verileri istenmedi.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom galeri durumunu incele",
    "Lightroom galeri yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d16d27b08133cfb73b042ff76a4ddfd7e54b3e5f84d039436064527cb9669ddd"
}
---
**Entegrasyonlar → Lightroom Classic** sayfasındaki **Galeriler** tablosu etkin dosya.dev çalışma alanıyla sınırlıdır. Salt okunur durum görünümüdür. Yayımlama ve galeri düzenleme Lightroom Classic’te yapılır.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" alt="Etkin çalışma alanını seçen, galeri fotoğraf sayısını kontrol eden, bağlantı durumunu yorumlayan ve oturum açık olmayan galeriyi test eden dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etkin çalışma alanını seçen, galeri fotoğraf sayısını kontrol eden, bağlantı durumunu yorumlayan ve oturum açık olmayan galeriyi test eden dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev’de yayımlanan koleksiyonu alan çalışma alanına geçip **Entegrasyonlar → Lightroom Classic** sayfasını açın.
2. Galeri başlığını bulup altındaki fotoğraf sayısını okuyun. Sunucu en fazla 10.000 kayıtlı galeri öğesine izin verir.
3. **Müşteriler** sütununu inceleyin. Favoriler açıksa adlandırılmış müşteri ve seçim toplamlarını gösterir. Değilse **Seçimler kapalı** yazar.
4. **Bağlantı** durumunu tam olarak yorumlayın: **Yayında**, **Parolayla kilitli**, **Bağlantının süresi doldu**, **Bağlantı geçersiz kılındı** veya **Bağlantı kaldırıldı**. URL kayıtlı diye geçersiz kılınmış veya süresi dolmuş bağlantı kullanılamaz.
5. Yalnızca bağlantı varsa **Kopyala** seçeneğini kullanın veya açma simgesini seçin. Pano erişimi başarısızsa dosya.dev **Bağlantı kopyalanamadı** mesajını gösterip adres çubuğundan kopyalamanızı ister.
6. Bağlantıyı oturum açık olmayan tarayıcıda açın. Müşteriye göndermeden başlığı ve görünen fotoğrafları istenen Lightroom koleksiyonuyla karşılaştırın.

Sayfa, galeri API sayfalarını en yeniden başlayarak yükler. Güncel arayüzde en fazla 20 sayfa alır. Sunucu sayfası varsayılan 50, en fazla 100 satırdır. Başka üyenin galerisi, yalnızca rolünüz tüm paylaşımları görebiliyorsa ve galeri klasörü izin verilen erişiminiz içindeyse görünür.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="dosya.dev’de Lightroom galeri durumu inceleme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya.dev’de Lightroom galeri durumunu inceleme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Etkin çalışma alanı satırı, beklenen başlığı, kayıtlı fotoğraf sayısını, müşteri/seçim durumunu ve güncel bağlantı koşulunu gösterir. Açılan herkese açık galeri, başka yerdeki benzer adlı satırla değil, yayımlanan koleksiyonla eşleşir.

Kartta **Henüz galeri yok. Lightroom Classic'ten bir koleksiyon yayımladığınızda burada görünür.** varsa çalışma alanını ve hesabı doğrulayın. **Galerileriniz yüklenemedi. Yeniden deneyin.**, veri alma hatasıdır; boş galeri sonucu değildir.

## İlgili rehberler

- [Galeri yayımlama](/integrations/lightroom-publish-gallery)
- [Galeri ayarlarını düzenleme](/integrations/lightroom-edit-gallery-options)
