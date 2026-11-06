---
{
  "articleId": "hc-desktop-transfer-concurrency",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü aktarım eşzamanlılığını ayarlayın",
  "summary": "Senkronizasyon eşzamanlılığı ve bant genişliği sınırlarını ayarlayın. Gerçek çalışan sayılarını anlayın. Bilgisayarı zorlamadan aktarım hızını doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "`apps/desktop/src/renderer/pages/SyncPage.tsx`, `apps/desktop/src/main/sync/types.ts`, `transfer-concurrency.ts` ve `index.ts` içindeki canlı semafor güncellemeleri 2026-10-14 tarihinde incelendi. Bu yeniden yazımda üretim davranışı denenmedi.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "masaüstü aktarım eşzamanlılığı",
    "gelişmiş masaüstü senkronizasyonu",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "2a6c815b677b42356ee77691e248b76af8ec12307d4de5ae98d875724d65648d"
}
---
Aktarım hızını CPU, bellek, disk ve ağ kullanımıyla dengelemek için **Senkronizasyon → Ayarlar** bölümünü kullanın. **En fazla eşzamanlı aktarım sayısı** alanı 1–10 aralığı gösterir. Varsayılan 3 değeridir. Bu önerilen çalışma aralığıdır. Güncel kaydetme yolu 10 üstü ve kesirli değerler dâhil her pozitif sayıyı kabul eder. Ayar kaydedildikten hemen sonra motoru değiştirir. Etkin iş için yeniden başlatma gerekmez.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" alt="En fazla eşzamanlı aktarım sayısını değiştirme, kaydetme ve canlı aktarım ilerlemesini kontrol etme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Senkronizasyon ayarlarında temel eşzamanlılığı belirleyip kaydedin. Sonucu yalnızca sayıyla değil gerçek yükleme veya indirmeyle değerlendirin. <a class="workflow-map-full" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- Testte önemli klasörü değiştirmeyin. Birden fazla aktarım çalışabilsin diye birkaç gözden çıkarılabilir dosyalı çift kullanın.
- Değiştirmeden önce güncel **En fazla eşzamanlı aktarım sayısı**, **Yükleme sınırı (KB/sn.)** ve **İndirme sınırı (KB/sn.)** değerlerini not edin.
- Çiftin **Duraklatıldı**, **Çevrimdışı**, **Bekliyor**, **İşlem gerekiyor** veya **İzin gerekiyor** durumunda olmadığını doğrulayın. Eşzamanlılık bunları aşamaz.
- Bu cihaz genelinde senkronizasyon ayarıdır, çalışma alanı rolü veya plan kontrolü değildir. Oturum açan üyenin ilgili bulut dosyalarını okuma/yazma izni yine gerekir.

## Adımlar

1. **Senkronizasyon** bölümünü açın. **Ayarlar** seçeneğini seçip **En fazla eşzamanlı aktarım sayısı** alanını bulun.
2. Sayısal alanın gösterdiği **1**–**10** aralığında tam sayı girin. Varsayılan **3** ile başlayın. Kısıtlı bilgisayar veya bağlantıda 1–2 seçin. Cihaz ve ağ sorunsuz yanıt verirken birer adım artırın. Güncel kaydetme ve motor yolları pozitif kesirleri ve 10 üstünü kabul etse de bu girdiler desteklenen ayar olarak doğrulanmaz. Beklenmedik çalışan sayıları yaratabilir.
3. Asıl kısıt bant genişliğiyse **Yükleme sınırı (KB/sn.)** veya **İndirme sınırı (KB/sn.)** değerini ayarlayın. **0** sınırsızdır. Her sınır dosya başına değil tüm aktarımlar arasında paylaşılır.
4. **Ayarları kaydet** seçeneğini seçin. Onay **Senkronizasyon ayarları kaydedildi** olur. Uygulama hız alanlarını saniyede bayt olarak kaydeder ve çalışan aktarım geçidini günceller.
5. **Genel bakış** bölümüne dönün. Test çifti için **Şimdi senkronize et** seçeneğini seçip ilerlemeyi izleyin. Canlı satır yüzde, dosya/bayt sayısı, hız ve tahmini süre gösterebilir. Tarama ve karşılaştırmayı bayt aktarımından ayırmak için **Etkinlik** bölümünü açın.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Eşzamanlılık değişimini ölçmek için zaman damgalı işlemler gösteren masaüstü Senkronizasyon Etkinlik görünümü." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Yeni aktarım kapasitesini değerlendirirken Etkinlik, çiftin karşılaştırma, tarama, yükleme veya indirme yaptığını belirtir. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

Sayı temel kapasitedir. Her an tam o kadar ağ isteği olacağını garanti etmez. Genel senkronizasyon, çiftler arası aktarım semaforunda kayıtlı pozitif değeri kullanır. Doğrudan önceden imzalanmış toplu aktarımlar önce değeri aşağı yuvarlar. Sonra daha geniş çalışan havuzları türetir: normal veya karma dosyalarda `min(12, max(2, floor(setting) × 2))` kullanılır. **256 KiB veya daha küçük** dosyalarda normal sayının iki katına kadar, en fazla 16 çalışan olabilir. Varsayılan 3 için üst sınırlar normalde 6, çok küçük dosyalarda 12 çalışandır. Tek dosya, tarama, API istek kısıtlaması ve bant genişliği sınırları kapasiteyi atıl bırakabilir.

## Beklenen sonuç

**Ayarları kaydet** sonrası yoğun test döngüsü cihazın yeni kapasitesiyle sürer. Dosyalar modun gerektirdiği hedefe ulaşır. Uygulama kullanılabilir kalır. Türetilen doğrudan yükleme çalışanları için ayrı sayaç yoktur. Tek ilerleme çubuğundan eşzamanlılığı çıkarmak yerine tamamlanan dosyaları, hızı ve hataları doğrulayın.

## Sorun giderme

**Değer beklenmedik davranıyor.** 1–10 arasında tam sayıya dönün. Alan bu aralığı gösterir ama güncel kaydetme yolu üst sınırı veya tam sayıyı zorunlu tutmaz. Burada sınırsız için sıfır kullanmayın. Sıfır yalnızca iki bant genişliği alanında bu anlamdadır.

**Yüksek değer daha yavaş.** Önceki değere dönün. Çok sayıda küçük dosya, disk çekişmesi, sunucu istek sıklığı sınırları veya ortak bant genişliği üst sınırı ek çalışanları yararsız kılabilir. **Bekliyor** satırı sunucunun yeniden deneme zamanına göre sürer.

**Aktarımlar hâlâ sırayla görünüyor.** Birkaç uygun dosyanın aynı anda hazır olduğundan emin olun. Tek büyük dosya, tarama aşaması, çakışma veya tek dosyalı kuyruk paralel çalışmayı gösteremez.

**Ayarlar kaydedildi ama dosyalar başarısız.** Genel bakış bölümünde **N dosya senkronize edilmedi** listesini genişletip nedenleri okuyun. Eşzamanlılık izinleri, depolama sınırlarını, kilitleri veya erişilemeyen yerel yolu düzeltmez.

## İlgili kılavuzlar

- [Senkronizasyonu tanılayın](/desktop/sync-issues)
- [Senkronizasyon modu seçin](/desktop/sync-modes)
