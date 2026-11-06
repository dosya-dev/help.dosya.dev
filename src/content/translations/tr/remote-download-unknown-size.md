---
{
  "articleId": "hc-remote-download-unknown-size",
  "locale": "tr",
  "revision": 1,
  "title": "Boyutu bilinmeyen uzaktan indirmeyi düzeltin",
  "summary": "Pozitif Content-Length veya toplam Content-Range bildiren kaynak seçin. dosya.dev bilinmeyen bayt sayısı için yer ayıramıyorsa yerele indirin.",
  "category": "integrations",
  "articleSlug": "remote-download-unknown-size",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Boyutu bilinmeyen uzaktan indirmeyi düzeltin” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/types.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "uzaktan indirme bilinmeyen boyut",
    "Uzaktan indirme hata ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "20a21c43d191fdb75d3431cf213eb070d545124c0008f7991d469fbceb987628"
}
---
dosya.dev strateji seçmeden ve kota kontrolünden önce toplam baytı bilmelidir. Sınama `bytes=0-0` ister. `206` yanıtında `Content-Range` sayısal toplam içermelidir. Aralıksız yanıtta sayısal `Content-Length` gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" alt="Boyut akışı: yönlendirmelerden sonraki son yanıtın durum ve boyut başlıklarını inceleyin. 206 için pozitif toplam Content-Range gerekir, yıldız belirsizdir. 200 için pozitif Content-Length gerekir, sıfır/eksik reddedilir. Bir kez gönderip Queued satırında gerçek toplamı doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita bilinmeyen boyutu düzeltmeyi izler: “Yönlendirmelerden sonraki son yanıtın durum ve boyut başlıklarını inceleyin.” Ardından “206 için pozitif toplam Content-Range gerekir, yıldız belirsizdir.” ve “200 için pozitif Content-Length gerekir, sıfır/eksik reddedilir.” Son adım “Bir kez gönderip Queued satırında gerçek toplamı doğrulayın.” <a class="workflow-map-full" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Başlangıç mesajı **The server didn’t report a file size, so this link can’t be fetched** der. Sınama kayıt eklenmeden hata verdiği için hatalı iş satırı yoktur, deneme günlük iş yuvası kullanmaz.

Sıfır, negatif, eksik, hatalı biçimli veya JavaScript güvenli sayı aralığı dışı toplam reddedilir. Tek başına `Transfer-Encoding: chunked`, dosya.dev için gereken yer ayırma boyutunu vermez.

## Adımlar

1. Doğrudan HTTPS bağlantısını tarayıcı oturumunuz dışında deneyip yönlendirme sonrası son yanıtı bulun.
2. Aralık sınaması yanıtını inceleyin. `206` ancak `Content-Range` sonunda `/1048576` gibi pozitif toplam varsa kabul edilir.
3. Sunucu `200` döndürürse pozitif ondalık `Content-Length` isteyin. Sayfa metnindeki tahmini boyut sayılmaz.
4. Bu başlıklardan birini tam olarak bildiren, HTML değil dosya baytı döndüren başka sağlayıcı dışa aktarımı veya indirme uç noktası oluşturun.
5. Yeni URL adresini Uzaktan indirme alanına yapıştırıp hedef klasörü ve bir kez **Dosyayı getir** seçin.
6. **İndirme başlatıldı** doğrulayın. Aktarıma güvenmeden kuyruk satırında `-` yerine gerçek toplam göründüğünü kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Boyutu bilinmeyen uzaktan indirmeyi düzeltin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Boyutu bilinmeyen uzaktan indirmeyi düzeltin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Sınama pozitif ve bilinen bir boyut döndürür. dosya.dev politika ve kotayı kontrol edip kuyrukta iş oluşturur. Güçlü ETag değeri de varsa aralık kipi 1 TB kadar kabul edebilir. Yedek akış yolu 10 GiB ile sınırlıdır.

Kaynak kararlı uzunluk sunamıyorsa dosyayı yerele indirip normal dosya.dev yüklemesi kullanın. Yayımlanan uzaktan indirme API arayüzünde bilinmeyen uzunlukta akış kipi yoktur.

## İlgili rehberler

- [Uzaktan indirme sorunlarını giderin](/integrations/remote-download-errors)
- [Uzaktan indirme başlatın](/integrations/remote-download-start)
