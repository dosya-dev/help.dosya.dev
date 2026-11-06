---
{
  "articleId": "hc-preview-pdf-load-failure",
  "locale": "tr",
  "revision": 1,
  "title": "PDF önizleme sorununu araştırın",
  "summary": "PDF önizleme hatasında tam görüntüleyici mesajını ve İndir işlemini kullanın. Erişim/ağ sorunlarını bozuk PDF yapısından ayırın.",
  "category": "files",
  "articleSlug": "preview-pdf-load-failure",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/raw.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "PDF önizlemesi yüklenmiyor",
    "dosya önizleme sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "b86367bbc7ca3ef505247aebd3b4db866e7d63fd90579dec0b3bfbaedf870ceb"
}
---
Web PDF görüntüleyicisi dosyayı 1 MiB’lik aralık istekleriyle okur. Yalnızca mevcut sayfaya yakın sayfaları işler. Büyük PDF, ilk sayfadan önce tüm belge indirilmeden açılabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" alt="PDF önizleme akışı: sürümü doğrulayın, kararlı oturumda tekrar deneyin, hata kartından İndir kullanın, aynı veriyi güvenilir PDF okuyucusunda sınayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>PDF önizleme akışı: sürümü doğrulayın, kararlı oturumda tekrar deneyin, hata kartından İndir kullanın, aynı veriyi güvenilir PDF okuyucusunda sınayın. <a class="workflow-map-full" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

pdf.js belgeyi yükleyemezse görüntüleyici **Bu PDF görüntülenemedi** ve **Dosya bozuk olabilir veya desteklenmeyen özellikler içerebilir.** iletilerini gösterir. Aynı kart **İndir** sunar. Bu mesaj tek başına nedenin veri, ağ, erişim veya PDF yapısı olduğunu belirlemez.

## Adımlar

1. Eski revizyonu en yeni PDF sanmamak için önce dosya adı ve etkin sürümü kontrol edin.
2. Yükleme hatasından sonra etkin oturum ve kararlı bağlantıyla görüntüleyiciyi bir kez yenileyin.
3. İlk sayfa açılıyorsa sorunlu sayfaya atlayıp yakın sayfaların işlenmesini bekleyin.
4. **Bu PDF görüntülenemedi** görünce **İndir** seçin.
5. **İndir** ile veriyi güvenilir masaüstü okuyucusunda açıp aynı sayfayı sınayın.
6. Kimlik veya ad, sürüm, boyut, hatalı sayfa ve indirilen dosyanın açılıp açılmadığını bildirin. Özgün dosyayı değiştirmeyin.

İndirme normal açılıyorsa sorun tarayıcıda işleme, aralık iletimi veya pdf.js’in desteklemediği PDF özelliğidir. Başka okuyucu da aynı indirmeyi reddederse yeni kaynak kopyası alın veya dosya.dev dışında onarın. Özgünü sakladıktan sonra yeni sürüm olarak yükleyin.

## Beklenen sonuç

PDF açılıp sınanan sayfaya gider veya hata kartı karşılaştırma için bozulmamış indirme sağlar. İnceleme, önizleme davranışını kayıtlı kaynak hasarından ayırır.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Desteklenmeyen önizlemeleri ele alın](/files/preview-unsupported-download)
