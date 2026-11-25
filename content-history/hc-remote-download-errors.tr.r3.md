---
{
  "articleId": "hc-remote-download-errors",
  "locale": "tr",
  "revision": 3,
  "title": "Başarısız uzaktan indirme sorununu giderin",
  "summary": "Yeni iş oluşturmadan URL, boyut, kota, kilit, kaynak, HTTP ve ağ hatalarını başlangıç mesajına veya hatalı satırdaki nedene göre ayırt edin.",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Başarısız uzaktan indirme sorununu giderin” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/types.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "uzaktan indirme hataları",
    "Uzaktan indirme işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c07e581916ba384a53930eb6ce3e66640029e6d6fbf6a269ffb205e13143ba7"
}
---
Uzaktan indirme hatası gönderimden önce veya iş oluşturulduktan sonra olur. Başlangıç retleri **İndirme başlatılamadı** mesajında kalır. Aktarım hataları belirli nedenle **Tamamlanamadı** satırında durur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" alt="Hata akışı: başlangıç mesajını iş hatasından ayırın, reddedilen oluşturmada satır yoktur. Sürdürme için boyut, aralık ve güçlü ETag kontrol edin. Kaynak/ağ nedenini düzeltip yeni iş açın. Tamamlandı durumunu ve hedefteki baytları doğruladıktan sonra geçmişi gizleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita uzaktan indirme hatasını gidermeyi izler: “Başlangıç mesajını iş hatasından ayırın, reddedilen oluşturmada satır yoktur.” Ardından “Sürdürme için boyut, aralık ve güçlü ETag kontrol edin.” ve “Kaynak/ağ nedenini düzeltip yeni iş açın.” Son adım “Tamamlandı durumunu ve hedefteki baytları doğruladıktan sonra geçmişi gizleyin.” <a class="workflow-map-full" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

| Gösterilen mesaj | Anlamı |
| --- | --- |
| **Bu adrese izin verilmiyor** | URL veya yönlendirme genel HTTPS adres kurallarını ihlal eder. |
| **Doğrudan dosya bağlantısı değil** | Sınama isteğine HTML veya XHTML yanıtı geldi. |
| **Dosya boyutu bilinmiyor** | `Content-Range` veya `Content-Length` pozitif ve güvenli bir toplam boyut bildirmedi. |
| **Dosya çok büyük.** | Kaynak dosyanın boyutu, devam edilebilir aralık kipinde 1 TB, akış kipinde 10 GiB sınırını aşıyor. |
| **Yeterli depolama alanı yok** | Gönderim veya tamamlama aşamasında hedef kotasından alan ayrılamadı. |
| **Kaynak sunucudaki dosya değişti** | Doğrulayıcı veya bayt sayısı sınamadan sonra değişti. |
| **Kaynağa bağlanılamadı** | Ağ bağlantısı için yeniden deneme hakkı kalmadı. |
| **Hedef kilitli bir yedek** | Son kayıt işlemi, kilitli WordPress yedek ağacını hedefledi. |
| **Kaynak sunucunun yanıtı: HTTP N** | Kaynak sunucu son yanıtında bu durum kodunu döndürdü. |

## Başlamadan önce

Hatalı satırı görünür tutun. Adını, başlangıç zamanını, bayt ilerlemesini ve tam nedenini kaydedin. Tablo kaldırılmamış en yeni 50 işi listeler.

## Adımlar

1. Hatanın başlangıç mesajında mı, oluşmuş iş satırında mı olduğuna bakın. Aktarım ve günlük sınır girdisi bulunup bulunmadığını bu belirler.
2. URL hatasında doğrudan HTTPS erişimi, genel DNS, yönlendirme, yanıt içerik türü ve güvenilir pozitif boyutu doğrulayın.
3. **Dosya çok büyük.** için 1 TB boyutuna kadar dosyalarda güçlü ETag ve aralık destekli kaynak kullanın. Yoksa tek geçişli akış sınırı 10 GiB.
4. Kota veya kilit hatasında yer açın veya kilitsiz klasör seçip yeniden deneyin. Aynı hatalı işin Yeniden dene eylemi yoktur.
5. Ağ veya HTTP hatasında önce kaynağı düzeltin. Yeniden denenebilir `429` ve `5xx` yanıtları 5, 10, 20, 40 ve 80 saniye gecikme kullanır. Altıncı hata işi sonlandırır.
6. Yeni tek iş başlatıp üç saniyelik sayfa güncellemelerini izleyin. Eski satırı gizlemeden **Tamamlandı** ve hedef dosyayı doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Başarısız uzaktan indirme sorununu giderin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Başarısız uzaktan indirme sorununu giderin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Düzeltilen istek yeni kuyruk işi oluşturur veya kalan sınırı tam mesajıyla gösterir. Hatalı satırlar sürdürülmez. Kurtarma yeni gönderimle yapılır.

dosya.dev alan başına üç etkin indirme ve kayan 24 saatte 20 yeni işe izin verir. Son satırı gizlemek işi günlük sayımdan çıkarmaz.

## İlgili rehberler

- [Uzak URL adresinden indirin](/integrations/remote-download)
- [Depolama alanı sınırlarını anlayın](/uploading/storage-usage)
