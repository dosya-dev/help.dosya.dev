---
{
  "articleId": "hc-duplicates-review-group",
  "locale": "tr",
  "revision": 3,
  "title": "Temizlemeden önce yinelenen dosya grubunu inceleyin",
  "summary": "Birebir aynı dosyalardan oluşan bir grupta tutulacak kopyayı seçmeden veya çöp kutusuna taşımadan ad, klasör, boyut, yaş ve yükleyeni inceleyin.",
  "category": "files",
  "articleSlug": "duplicates-review-group",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts ve apps/api/src/lib/duplicates/group.ts incelendi. Üretim dosyası çöp kutusuna taşınmadı.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "yinelenen dosya grubunu inceleme",
    "yinelenen dosyaları temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "b217efaed738a192fe20a57238e3b79677cfcf602701a50305e581062bfa82c7"
}
---
Yinelenen dosya grubu, içerik özeti ve bayt cinsinden boyutu aynı olan dosyalardan oluşur. Tutulacak kopyayı seçmeden konumlarını ve işte nasıl kullanıldıklarını inceleyin. `newest` işareti kaliteyi veya önemi değil oluşturulma sırasını belirtir.

<figure class="help-screenshot"><a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp" alt="Yinelenen dosyalar’ı açma, kopyaların ad/klasörünü karşılaştırma, tutulacak kopyayı seçme ve grubu tekrar kontrol etme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, yinelenen dosyalarda yıkıcı işlemden önce incelenecek kanıtları gösterir. <a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Sayfanın saydıkları.** Her grupta en az iki birebir eş bulunur. Kopyalar `created_at` değerine göre en yeniden en eskiye sıralanır; eşitlikte dosya kimliği kullanılır. Boşaltılabilir boyut, bir dosyanın boyutuyla biri dışındaki kopya sayısının çarpımıdır. Sayfa en çok alan boşaltabilecek grupları öne alıp en fazla 100 grup gösterir; toplamlar tüm grupları kapsar.

## Adımlar

1. Doğru çalışma alanında **Yinelenen dosyalar** bölümünü açın. Üyelik ve `access_files` gerekir. Kök klasörle sınırlı üye yalnız izinli alt ağacı görür; gizli dosyalar gruplamadan çıkarılır.
2. **3 birebir aynı kopya** gibi grup başlığını ve boşaltılabilir alanı okuyun. Bunu silme önerisi değil depolama tahmini sayın.
3. Her satırın adını, klasör yolunu, boyutunu, yaşını, yükleyene ilişkin ipucunu ve `newest` işaretini karşılaştırın. Güncel işte kopyanın nasıl kullanıldığını **Bulunduğu klasörü aç** ile inceleyin.
4. Hangi dosya kimliğinin çöp kutusu dışında kalacağını belirleyin. Adı değişmiş veya eski dosya, ekibin etkin kopyası olabilir.
5. Yalnız klasöründen çıkarılabileceğini doğruladığınız kayıtları seçin. Gruptaki tüm kopyaları seçerseniz hiçbirinin çöp kutusu dışında kalmayacağı uyarısı gösterilir.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="İki birebir eşleşme grubu, 53 MB boşaltılabilir alan, dosya kutuları, adlar, klasör yolları, boyutlar ve zamanları gösteren sayfa." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ekran görüntüsündeki grup toplamları ve satır bilgileri aday kopyaları karşılaştırmanızı sağlar. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**İnceleme ne yapmaz?** Klasör açmak ve kutu seçmek dosyayı taşımaz. **N dosyayı çöp kutusuna taşı** ayrı **N dosya çöp kutusuna taşınsın mı?** onayını açar; geri yüklenebileceklerini açıklar. **Temizle** ile seçimi güvenle temizleyebilirsiniz.

**Büyük sonuç kümeleri.** 100’den fazla grupta **{total} gruptan en büyük {shown} grup gösteriliyor. Bunları temizlediğinizde diğerleri yukarı taşınır.** yazar. Gösterilmeyenlerin yok olduğunu varsaymak yerine temizledikten sonra sayfaya dönün.

## Beklenen sonuç

Çöp kutusu isteğinden önce tutulacak kopyayı bilinçli belirleyebilir, seçilen her kopyanın klasöre etkisini anlayabilirsiniz. **N dosyayı çöp kutusuna taşı** işlemini onaylamadan içerik değişmez.

## İlgili kılavuzlar

- [Birebir yinelenen dosya temizleme sayfasını kullanın](/files/review-duplicates)
- [Yanlışlıkla çöpe taşınan kopyayı kurtarın](/files/restore-deleted)
