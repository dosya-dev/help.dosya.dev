---
{
  "articleId": "hc-remote-download-errors",
  "locale": "tr",
  "revision": 4,
  "title": "Başarısız uzaktan indirme sorununu giderin",
  "summary": "Yeni iş oluşturmadan URL, boyut, kota, kilit, kaynak, HTTP ve ağ hatalarını başlangıç mesajına veya hatalı satırdaki nedene göre ayırt edin.",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "“Başarısız uzaktan indirme sorununu giderin” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/types.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz. 2026-12-18 tarihinde apps/api/src/lib/remote-download/daily-cap.ts içindeki plana bağlı uzaktan indirme sınırları için güncellendi.",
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
  "sourceRevision": 6,
  "sourceHash": "ce576076e0adbd17aa26e23f6617e03a7135591906f6053a0521198b56482025"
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

Sınırlar çalışma alanı sahibinin planına göre belirlenir. Ücretsiz planda veya ödemesi aksamış ücretli bir planda bir çalışma alanı aynı anda üç indirme çalıştırabilir ve kayan 24 saatte 20 iş oluşturabilir. Ücretli planlar ve deneme sürümleri çalışma alanı başına aynı anda 30 indirme çalıştırabilir ve bunlarda çalışma alanı başına günlük sayım uygulanmaz. Her planda bir hesap, sahibi olduğu tüm çalışma alanlarında kayan 24 saatte en fazla 1.000 iş oluşturabilir. Daha fazlasına ihtiyacınız olursa sizinle farklı bir sayı üzerinde anlaşabiliriz. Bağlantı kutusunun altındaki şerit hangi sayımın geçerli olduğunu ve ne kadarının kullanıldığını gösterir. Son satırı gizlemek onu gizler ama bu sayımlardan çıkarmaz.

## İlgili rehberler

- [Uzak URL adresinden indirin](/integrations/remote-download)
- [Depolama alanı sınırlarını anlayın](/uploading/storage-usage)
