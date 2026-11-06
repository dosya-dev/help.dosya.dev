---
{
  "articleId": "hc-desktop-duplicates-review",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde yinelenen dosyaları inceleyin",
  "summary": "Her çalışma alanında kalacak dosyaları seçmeden birebir yinelenen dosya gruplarının yolunu, yaşını, kopya sayısını ve boşaltılabilir baytlarını inceleyin.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` ve API `duplicates.ts`/`lib/duplicates/group.ts` kaynaklarında gruplama ve görünürlük incelendi. Üretim tarama durumu örneklenmedi.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "masaüstünde yinelenen dosya inceleme",
    "masaüstü harita, yinelenen dosyalar ve medya",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "cafb083de791f234c616ad05bfb1dd972889415cc5767b13c622c29b290ffa1b"
}
---
Aynı içerik özetindeki canlı dosyaları **Yinelenen dosyalar** bölümünde inceleyin. Gruplama adı değil içeriği karşılaştırır. Adları farklı dosyalar aynı grupta, adları aynı ama baytları farklı dosyalar ayrı kalabilir.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp" alt="Aynı içerik grupları, klasör yolları, en yeni işaretleri ve boşaltılabilir baytları kontrol etme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Tutulacak kopyayı seçmeden her birebir grubu inceleyip klasör bağlantılarını açın. <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- Doğru çalışma alanını seçin. Farklı alanların dosyaları asla birleştirilmez.
- Dosya sayfası erişimi gerekir. Kök klasörle sınırlı üye yalnız izinli ağacın yinelenenlerini görür; göremediği gizli öğeler gruplamadan çıkarılır.
- Alan temiz demeden tarama göstergesinin sonuçlanmasını bekleyin. Özet hesaplama dosya içeriğini okur ve eşzamansız biter.
- İş, hukuk ve iş akışı bağlamını koruyun. Aynı baytlar iki yolun aynı amaca hizmet ettiğini göstermez.

## Adımlar

1. Masaüstü gezinmesinden **Yinelenen dosyalar** bölümünü seçin. Alt başlık **Adları değil, içerikleri aynı olan dosyalar** der.
2. **N dosya hâlâ taranıyor. Tarama ilerledikçe bu liste dolacak.** varsa açık tutun. Bekleyen aday kaldıkça masaüstü **15 saniyede** bir yeniler.
3. **N yinelenen dosya grubu · Boşaltılabilir alan: X** özetini okuyun. Toplam, her grupta bir kopya tutmayı temel alır. En çok alan boşaltabilecek gruplar öne gelir; toplamlar hepsini kapsasa da en fazla **100 grup** görünür.
4. Kartlarda kopya sayısını ve boşaltılabilir baytları karşılaştırın. Yeniden eskiye sıralamada ilk kopya **en yeni** işaretini alır. Bu, doğru kopyayı veya klasörü değil oluşturulma zamanını belirtir.
5. **Çalışma alanı kökü** gibi görünen yolu seçip dosyayı Dosyalar ayrıntı panelinde açın. Kutusunu seçmeden adını, yükleyeni, yolunu ve kullanımını doğrulayın.
6. Uygunsa **En yenisi hariç tümünü seç** kullanın. Gösterilen her grupta ilkinden sonraki tüm kopyaları seçer. Her satırı inceleyin. Dosyaları değiştirmeden seçimi kaldırmak için **Temizle** kullanın.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Etkin çalışma alanının Yinelenen dosyalar sayfasına gidip konumları incelemek için kullanılan masaüstü kabuğu." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Masaüstü kabuğunda etkin çalışma alanını doğrulayın. Gruplar üyenin o alanda gördüğü dosyalarla sınırlıdır. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

**256 MiB** üzerindeki dosyalar fazla büyük işaretlenir; bu sürümde özetleri hesaplanmaz. Adaylar **3 denemeden** sonra tekrar denenmez. Aynı sandığınız dosyaların birlikte görünmemesini bu sınırlar açıklayabilir.

## Beklenen sonuç

Görünür kartta aynı içerik özetine sahip en az iki canlı dosya, konum, yaş ve hesaplanan boşaltılabilir alan bulunur. Seçiminiz yalnız şahsen incelediğiniz kopyalardan oluşur. **Sil** ile çöp kutusu onayı verilmeden dosya değişmez.

**Yinelenen dosya yok**, üyenin görünür kapsamında şu an birebir grup dönmediğini belirtir. Tarama her alanda ayrıca açılır; güncel masaüstü API’nin `scan_enabled` bayrağını göstermez. Kapalı tarama da boş görünebilir. Bekleyen, kapalı, denemeleri bitmiş veya boyut yüzünden atlanmış taramada boşluğu her nesnenin karşılaştırıldığına kanıt saymayın.

## Sorun giderme

**Sayfa “Yinelenen dosyalar denetlenemedi.” diyor.** **Yeniden dene** seçeneğini seçin. Alanın varlığını, oturumun etkinliğini ve rolünüzde dosya erişimini doğrulayın.

**Gizli kopya yok.** API gruplamadan önce Dosyalar ile aynı gizleme kurallarını uygular. İzinli çalışma alanı yöneticisinden incelemesini isteyin; sayfa gizli yolu açıklamaz.

**En yenisi hariç tümünü seç yanlış kopyayı tuttu.** **Temizle** seçeneğini seçip satırları tek tek işaretleyin. En yeni işareti `created_at` temellidir; kimlik yalnız eşitlikte sabit sıralama sağlar.

**Özet ekrandan büyük.** Boşaltılabilir bayta göre yalnız ilk 100 grup döner. İncelenenleri temizleyip yenileyerek sonrakileri görün.

## İlgili kılavuzlar

- [Birebir yinelenen dosyaları inceleyin](/files/review-duplicates)
- [Silinen dosyaları geri yükleyin](/files/restore-deleted)
