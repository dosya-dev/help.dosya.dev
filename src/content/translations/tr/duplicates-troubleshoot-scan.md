---
{
  "articleId": "hc-duplicates-troubleshoot-scan",
  "locale": "tr",
  "revision": 1,
  "title": "Yinelenen dosya taraması sorunlarını giderin",
  "summary": "Tarama durumu, birebir eşleşme, boyut sınırları, deneme sayısı ve çalışma alanı görünürlüğüyle eksik veya takılı sonuçları araştırın.",
  "category": "files",
  "articleSlug": "duplicates-troubleshoot-scan",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/web/src/pages/duplicates.tsx, apps/cron/src/index.ts ve apps/cron/wrangler.jsonc incelendi. Üretim kuyruklarına bakılmadı.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "yinelenen dosya taraması sorunları",
    "yinelenen dosyaları temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c871c0a5dfeda73a717e19614bfc9fae9f513dc1480d4e752b07bed9cd9c911"
}
---
Sonuçlar yalnız uygun dosyaların içerik özeti hesaplandıktan sonra oluşur. Sayfa tarama sürerken boş olabilir; şüpheli dosyalar birebir aynı değilse de boş kalabilir.

<figure class="help-screenshot"><a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp" alt="Yinelenen dosyalar’ı açma, ilerlemeyi bekleme, şüpheli dosyaların birebirliğini kontrol etme ve sonuçları yenileme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, tarama gecikmesiyle benzer görünen dosyaların birebir olmadığı geçerli sonucu ayırır. <a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Sayfa durumunu tanıyın.** Aday kaldıkça **Dosyalarınız taranıyor** görünür; sonuçların ilerledikçe oluşacağı belirtilir. Web sayfası 15 saniyede bir sorgular. İstek hatasında **Yinelenen dosyalar yüklenemedi** ve **Yeniden dene** görünür. **Yinelenen dosya bulunamadı** tek başına kanıt değildir. Her çalışma alanında tarama ayrıca açılır; API `scan_enabled: false` bildirdiğinde de aynı boş metin görünür.

## Adımlar

1. Etkin çalışma alanını ve kapsamınızı doğrulayın. Üyelik ve `access_files` gerekir. Kök klasör sınırı sonuçları alt ağacınıza daraltır; gizli dosyalar filtrelenir.
2. Taramanın etkin olduğunu doğrulayın. `change_duplicate_scan` izni olan biri açana kadar kapalı başlar. Sayfada ayar yoksa sahip veya destekten `/api/duplicates?workspace_id=...` yanıtını incelemesini isteyin. `scan_enabled: false`, henüz yinelenen dosya kararı olmadığını belirtir.
3. **Dosyalarınız taranıyor** varsa sayfayı en az bir 15 saniyelik sorgu boyunca açık tutup yenileyin. Zamanlanmış işçi iki dakikada bir çalışır; yeni dosyalar anında başlamayabilir.
4. Dosyaları görsel önizleme dışında karşılaştırın. Grup için bayt boyutu ve içerik özeti eşit olmalıdır. Benzer görseller, dışa aktarmalar veya üstverisi farklı belgeler birebir eş değildir.
5. Boyutu kontrol edin. Çalıştırma en fazla 100 aday ve toplam 384 MiB kabul eder. 256 MiB üstü tek dosya fazla büyük olarak işaretlenir. Hata veren aday üç denemeden sonra tekrar denenmez.
6. 100’den fazla grupta yalnız en büyük 100 gösterilir; toplamlar hepsini kapsar. Görünenler temizlenince alt sıradakiler görünür.
7. **Yeniden dene** yalnız sayfa yükleme hatasında kullanılmalıdır. Tarayıcıda tekrar denemek dosya sınırını aşmaz veya bitmiş özet denemelerini sıfırlamaz.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="İki birebir eşleşme grubu ve 55 MB boşaltılabilir toplam alanı gösteren Yinelenen dosyalar sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ekran görüntüsü, özetlerin grup oluşturduğu dolu durumu gösterir. Tarama ve boş durumlardan ayrıdır. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Güncel depolama sınırlaması.** Zamanlanmış tarayıcı desteklediği D1 dosya satırlarını okur. Yalnız Durable Object depolama yolunda bulunan dosya kayıtları veya nesne kuyrukları işlenmez. Orada boş sonuç benzersiz içerikten değil mevcut uygulamadan kaynaklanabilir.

**Desteğe iletilecek bilgiler.** Çalışma alanı/dosya kimliklerini, bayt boyutlarını, yükleme zamanlarını, **Dosyalarınız taranıyor** durumunun sürüp sürmediğini ve tam yükleme hatasını kaydedin. Özet tetiklemek için büyük dosyaları tekrar yüklemeyin; sınırı değiştirmeden daha çok depolama kullanır.

## Beklenen sonuç

Uygun, baytları aynı dosyalar sonunda birlikte görünür ya da incelemeniz görünmemelerinin nedenini belirler: kapalı tarama, kapsam, görünürlük, boyut, bitmiş denemeler, desteklenmeyen depolama yolu ya da gerçek bayt farkı.

## İlgili kılavuzlar

- [Tarama sonrası birebir sonuçları yorumlayın](/files/review-duplicates)
- [Yinelenen dosya sorunlarından sonra dosyaları kurtarın](/files/restore-deleted)
