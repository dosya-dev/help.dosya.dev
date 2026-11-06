---
{
  "articleId": "hc-mobile-duplicates-review",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde birebir yinelenen dosyaları inceleyin",
  "summary": "Mobilde aynı içerikli dosyaları inceleyip en yeniyi tutun. 100 grup sınırını anlayın ve seçili kopyaları güvenle çöp kutusuna taşıyın.",
  "category": "files",
  "articleSlug": "mobile-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/duplicates.tsx, apps/mobile/src/duplicates/api.ts, apps/mobile/src/duplicates/select.ts, apps/api/src/pages/api/duplicates.ts yerel kaynakları incelendi. Üretim davranışı test edilmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mobil yinelenen dosya inceleme",
    "mobil dosya araçları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "78c5c53291850bc667ebb501650193dfe524d3e53b542e54593bbeb6f2111771"
}
---
**Yinelenen dosyalar** ekranı içerik özetine göre gruplar. Aynı ad tek başına grup oluşturmaz. Yalnız etkin çalışma alanında işler; özet hesaplanırken kısmi liste gösterebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" alt="İçerik özeti grupları, en yeni işaretleri, yollar, En yeniler hariç seçimi, kopya kalmaz uyarısı ve Çöp kutusuna taşı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yinelenen dosya inceleme: özetleri bekleyin, her birebir grubu inceleyin, en yeniyi tutun veya elle seçin. Boşaltılabilir baytları inceleyip seçtiklerinizi çöp kutusuna taşıyın. <a class="workflow-map-full" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Dosyalar her grupta yeniden eskiye sıralanır. İlk dosya **en yeni** işaretini alır; satırda klasör yolu veya **Çalışma alanı kökü** görünür.

## Adımlar

1. Başlıktaki çalışma alanını doğrulayıp **Ayarlar** → **Yinelenen dosyalar** bölümünü açın.
2. **Tarama sürüyor: _N_ dosya beklemede. Liste tamamlanacak.** varsa 15 saniyelik sorguyu bekleyip özet hesaplamanın sürmesine izin verin.
3. Her görünür grupta ad, kopya sayısı, boşaltılabilir baytlar, yollar ve **en yeni** işaretini karşılaştırın.
4. Kopyaları tek tek veya görünen her grupta eskileri seçen **En yeniler hariç** ile seçin.
5. Seçili sayıyı ve baytları kontrol edin. Bir grupta hepsi seçiliyse hiç kopya kalmayacağı uyarısını okuyun.
6. **Çöp kutusu** seçeneğini seçip **Çöp kutusuna taşı** onayı verin. Bildirimi ve yenilenen listeyi doğrulayın.

### Görüntüleme ve silme sınırları

Sunucu gerçek toplamla birlikte en büyük 100 grubu döndürür. Fazlasında **Toplam _N_ gruptan en büyük 100 tanesi gösteriliyor. Bunları temizledikçe diğer gruplar yukarı taşınır.** yazar.

Silme, 500 dosya kimliğinden oluşan gruplarla gönderilir. Dosyalar hemen silinmek yerine çöp kutusuna gider. **_N_ öğe çöp kutusuna taşındı** yalnız her grup tamamlandıktan sonra görünür. Güncel istek yolu kısmi başarı sayısı üretemez.

Sonraki grup hata verirse istek hatası veya özel ileti yoksa **Seçilenler çöp kutusuna taşınamadı.** gösterilir. Önceki gruplar taşınmış olabileceğinden sorgu yenilenir. Kalanları kontrol etmeden tüm ilk seçimi tekrarlamayın. **Yinelenen dosyalar denetlenemedi.**, **Tekrar** sunar; **Yinelenen dosya yok / Bu çalışma alanında hiçbir şeyin birden fazla kopyası saklanmıyor.** durumundan farklıdır. Tarama kapalıyken API `scan_enabled: false` döndürür ama yayımlanan mobil eşleyici alanı düşürür. Temiz etkin tarama ile hiç taranmamış alan aynı **Yinelenen dosya yok** durumunu gösterir. Boşluğu kanıt saymadan ayarı bu ekranın dışında doğrulayın.

## Beklenen sonuç

Yalnız onaylı kimlikler çöp kutusuna taşınır, seçili baytlar boşaltılabilir olur ve liste yenilenir. **En yeniler hariç** en az bir kopya bırakır; elle tümünü seçmek yalnız açık uyarıyla mümkündür.

## İlgili kılavuzlar

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Yinelenen dosyaları inceleyin](/files/review-duplicates)
