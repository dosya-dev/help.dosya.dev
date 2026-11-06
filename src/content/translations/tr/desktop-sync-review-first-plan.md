---
{
  "articleId": "hc-desktop-sync-review-first-plan",
  "locale": "tr",
  "revision": 1,
  "title": "İlk masaüstü senkronizasyon planını inceleyin",
  "summary": "Başlamadan önce klasörleri, modu, çakışmaları, dışlamaları ve büyük klasör tahminini inceleyin. dosya.dev planlanan işlemler için deneme listesi sunmaz.",
  "category": "desktop",
  "articleSlug": "desktop-sync-review-first-plan",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/folder-estimate.ts ve apps/desktop/src/main/sync/planner.ts üzerinden yerelde kaynak kodu incelendi. Yayımlanan üretim sihirbazı yeniden çalıştırılmadı.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "ilk masaüstü senkronizasyon planını inceleme",
    "masaüstü senkronizasyon planlaması",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4162c94e71b965f3f206e55bfd12db0a064716ac47a38612e9c5f78f7a3670f"
}
---
dosya.dev planlanan her yükleme, indirme, çakışma veya silmeyi listeleyen deneme ekranı sunmaz. Güvenli inceleme **Senkronizasyon klasörü ekle** sihirbazında yapılır. Ardından küçük, kontrollü ilk aktarım gerçekleştirilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" alt="İlk senkronizasyon: iki yolu doğrulayın, modun silme davranışını yeniden ifade edin, dışlamaları ve ilk Etkinlik işlemlerini inceleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Senkronizasyonu başlat çalışmayı başlatmadan önce yolları, silme davranışını ve dışlamaları doğrulayın. Ardından ilk Etkinlik işlemlerini inceleyin. <a class="workflow-map-full" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Değerli yerel verileri yedekleyin. İçeriğini bildiğiniz bulut hedefini kullanın. Tam çift maliyetli aktarımlar veya silmeler yaratabilecekse küçük test klasörü hazırlayın.

Dosya ve klasör sayısı tahmini yol göstericidir. Bayt miktarını tahmin etmez. dosya.dev en az 50.000 dosya görürse veya tarama yarıda kesilirse uyarır ve **Yine de senkronize et** seçeneğinin etkinleştirilmesini gerektirir. Tahmin 200.000 kayıtta veya beş saniyede durur. Sembolik bağlantıları atlar, okunamayan dizinleri saymaz. Görünen sayılar eksik olabilir.

## Adımlar

1. **Senkronizasyon klasörü ekle** içinde tam **Bulut klasörü** ve **Yerel klasör** yollarını doğrulayın. Bulut seçiminin **Kök (tüm çalışma alanı)** olup olmadığını da kontrol edin.
2. Adı belirtilen modu seçin. Devam etmeden silme davranışını yeniden ifade edin: Tam senkronizasyon, Buluta gönder, Koru ve yükle, Buluttan al veya Cihaza kaydet.
3. **Tam senkronizasyon** için bağımsız, aynı yoldaki dosyalarda **İki kopyayı da sakla** seçeneğini seçin. **Son değişiklik geçerli** seçimini yalnızca zaman damgalarına güveniliyorsa yapın.
4. **Dışlanan dosya ve klasörler** listesini inceleyin. Üretilen veriler, gizli bilgiler, önbellekler ve dışarıda kalması gereken yollar için kalıp ekleyin.
5. Dosya ve klasör sayısı tahminini okuyun. Büyük veya yarıda kesilmiş taramada **Yine de senkronize et** seçeneğini etkinleştirmeden önce yerel ağacı doğrulayın.
6. **Senkronizasyonu başlat** seçimini yalnızca kontrollü kapsam için yapın. İlk gerçek işlemleri **Etkinlik** ve **Sorunlar** ile inceleyin.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="İlk masaüstü senkronizasyon planını inceleme: yerel klasör ve çalışma alanı hedefi için dosya.dev masaüstü mod seçimi." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>İlk masaüstü senkronizasyon planını inceleme: yerel klasör ve çalışma alanı hedefi için dosya.dev masaüstü senkronizasyon modu seçimi. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Düğme çifti oluşturur ve hemen çalıştırır. Arada onaylanacak liste yoktur. Değerli içeriğe uygulamadan önce seçili modu gözlemlemenin tek güvenilir yolu gözden çıkarılabilir örnektir.

## Beklenen sonuç

İlk örnek seçilen yönü, silme kuralını, çakışma ilkesini ve dışlamaları izler. Etkinlik başlatma sonrası sonuç kaydını sağlar. Sorunlar müdahale gereken işleri belirtir.

Tahmin gerçek dışı derecede küçükse onu içerik listesi saymak yerine erişilemeyen dizinleri ve sembolik bağlantıları kontrol edin. Aktarım başlamadan sihirbazı iptal edip seçilen kökü daraltın.

## İlgili kılavuzlar

- [Senkronizasyon modu seçin](/desktop/sync-modes)
- [Senkronizasyon klasörü kurun](/desktop/sync-folder)
