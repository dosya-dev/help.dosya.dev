---
{
  "articleId": "hc-mobile-activity-filter",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde çalışma alanı etkinliğini filtreleyin",
  "summary": "Mobil çalışma alanı etkinliğini kategori, üye ve işlemle filtreleyin. En fazla 50 üye seçin. Sonuç yoksa filtreleri güvenle temizleyin.",
  "category": "account",
  "articleSlug": "mobile-activity-filter",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityFilterSheet.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts ve etkinlik izni testleri üzerinden yerel kaynak incelemesi yapıldı. Üretim etkinlik verisi sorgulanmadı. Üretimde işlem yapılmadı.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobil etkinlik filtresi",
    "mobil etkinlik ve bildirimler",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "4345e9c84163bc1afb5a524b63630355218100cd9ed2d82a9fe6ff6b352342b2"
}
---
Mobil **Etkinlik** ekranı, etkin çalışma alanının denetim kayıtlarını filtreler. Salt okunur işlemdir. Getirilecek satırları değiştirir. Dosyaları, üyeleri veya kayıtlı olayları düzenlemez.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp" alt="Sorguyu uygulamadan önce kategori, üye ve işlem seçeneklerini gösteren mobil etkinlik filtresi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Etkinliği göster uygulanana kadar filtre paneli değişiklikleri taslakta tutar. <a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Üyenin `view_activity` çalışma alanı izni olmalıdır. Akış tüm alanı kapsadığından klasörle sınırlı üyelikler reddedilir. **Üye** listesi ayrıca `view_team_members` iznini gerektirir. Yoksa etkinlik yüklenebilir ama o filtrede **Filtrelenecek üye yok.** yazar.

## Adımlar

1. Mobilde üstteki çalışma alanı adıyla inceleyeceğiniz alanı seçin. Değişimde yeni sorgular yenilenirken iki saniye **Çalışma alanı değiştiriliyor…** gösterilir.
2. **Ayarlar** bölümünü açıp **Çalışma alanı** altında **Etkinlik** seçeneğini seçin.
3. **Filtrele** seçeneğini seçin. Açılan panelin başlığı **Etkinliği filtrele** olur. **Kategori**, **Üye**, **İşlem** bölümlerini içerir.
4. Bir veya daha fazla değer seçin. Son bölümdeki işlemler seçili kategorilere göre değişir. Kategoriyi kaldırmak, artık görünmeyen işlemi de çıkarır.
5. **Etkinliği göster** seçeneğini seçin. Taslak değişiklikler bu düğmeye basılana kadar gönderilmez. Arka plana dokunmak paneli kapatıp taslağı atar.
6. Listenin üstündeki sayıyı okuyun. Filtreli sonuç örneğin **12 etkinlik (filtrelendi)** yazar. Filtre düğmesi de etkin seçim sayısını gösterir.

İstemci, kategori ve işlem listelerini API’ye gönderir. Üye seçimini **50 hesap kimliğiyle** sınırlar. Filtre değişince sonuçlar 1. sayfadan başlar. API varsayılan olarak **sayfa başına 30 satır** döndürür.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Etkinlik filtrelerini açmadan önce desteklenen uygulamayı tanıtan dosya.dev mobil kullanılabilirlik referansı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Etkinlik filtresinin sunucu kataloğuyla eşleşmesi için güncel mobil derlemeyi kullanın. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yalnızca uygulanan tüm filtrelere uyan olaylar görünür. Yoksa **Bu filtrelerle eşleşen etkinlik yok.** yazar. Filtresiz akışı geri getirmek için orada **Filtreleri temizle** veya panelde **Tümünü temizle** seçeneğini kullanın.

## Sorun giderme

**Etkinlik sayfası izin hatası veriyor.** Sunucu mesajı **You don't have permission to view the activity log** olur. Çalışma alanı sahibinden `view_activity` iznini vermesini isteyin. Yerel filtreyi değiştirmek izni aşamaz.

**Üye bölümü boş.** Etkinlik ve üye listesi erişimleri ayrıdır. `view_activity` izni olan ama `view_team_members` izni olmayan rol üye seçeneği almaz. Kategori ve işlem filtreleri yine çalışır.

**Eski satırlar yüklenemiyor.** Mevcut satırlar **Daha fazlası yüklenemedi. Tekrar deneyin.** ile ekranda kalır. Bağlantı dönünce **Tekrar** seçeneğini seçin. Başka sayfa varsa **Daha eskileri yükle** görünür.

## İlgili rehberler

- [Etkinlik erişimi için telefon izinlerini inceleme](/account/mobile-permissions)
- [Etkinliği filtreledikten sonra uyarıları inceleme](/troubleshooting/notifications)
