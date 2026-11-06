---
{
  "articleId": "hc-mobile-preview-csv",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde CSV verisini görüntüleyin",
  "summary": "Mobilde CSV/TSV’yi 200 KiB sınırında önizleyin; ayırıcı algılama ve 300 satır sınırını öğrenip tüm veriyi güvenle doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-preview-csv",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/CsvStage.tsx, apps/mobile/src/viewer/csvTable.ts, apps/mobile/src/viewer/stages/TextStage.tsx yerel kaynakları incelendi. Üretim davranışı test edilmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil CSV önizleme",
    "mobil belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa3db83b41319682226bc7a9f6534f70098fbb60315b5c58ce0ca23b4c80d204"
}
---
CSV/TSV yalnız bildirilen boyut en fazla 200 × 1024 bayt, gövde de en az iki satır ve iki sütunsa uygulama içi tablo kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" alt="Boyut uygunluğu, ayırıcı algılama, satır/sütun sayısı, iki yönlü kaydırma, 300 satır sınırı ve dış doğrulamayı gösteren CSV akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CSV önizleme: Uygunluğu doğrulayın, satır/sütun sayısını okuyun ve iki yönde kaydırın. Kesme veya metne dönüş iletilerini inceleyip dışarıda doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İlk satırda tırnak dışındaki virgül, noktalı virgül veya sekme algılanır. Tırnaklı alanlar, çift tırnak kaçışları, tırnak içi ayırıcılar ve satır sonları desteklenir.

## Adımlar

1. CSV/TSV’yi açıp adını, boyutunu, kilit işaretini ve tablo başlığını doğrulayın.
2. **_N_ satır × _M_ sütun** özetini okuyun; başlık satır sayısına dâhil değildir.
3. Sonraki sütunlar için yatay, gösterilen veri satırları için dikey kaydırın.
4. Başlığı ve birkaç ayırt edici değeri dosyayı üreten kaynakla karşılaştırın.
5. **+ _N_ satır daha · tamamını görmek için dosyayı kaydedin.** varsa görünümü örnek sayın.
6. Her satıra veya kesilmemiş uzun hücreye bağlı karar vermeden izin veriliyorsa kaydedip hesap tablosunda açın.

### Gösterim sınırları

Başlıktan sonra en fazla 300 veri satırı gösterilir. Tam ayrıştırılan satır sayısı ve dışlanan sayı yine bildirilir. Sütun genişliği başlık ve ilk 20 satırdan tahmin edilir; 72–208 piksel arasında tutulur. Her hücre tek satır gösterir.

Ayırıcı yoksa, tek kayıt veya tek sütun varsa numaralı metin görünümüne dönülür. Başlangıçtaki Excel bayt sırası işareti ayrıştırmadan önce kaldırılır.

200 KiB üstü dosyalar JavaScript’e okunmaz. İndirme izni varsa ana işlem **Telefona kaydet** olur. Salt görüntülemeye açık fazla büyük CSV dışa aktarılamaz; sahipten farklı erişimle alınmalıdır.

## Beklenen sonuç

Uygun yapılandırılmış veri, doğru satır/sütun sayısıyla iki yönlü tabloda görünür. Yetersiz yapı düz metne döner. 300 sonrası satırlar veya kesilen uzun hücreler için asıl dosyanın gerektiği açıktır.

## İlgili kılavuzlar

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobilde indirin](/files/mobile-download-file)
