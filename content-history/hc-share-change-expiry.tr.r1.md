---
{
  "articleId": "hc-share-change-expiry",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısının süresini uzatın veya kısaltın",
  "summary": "Mobilde, geçersiz kılınmamış etkin veya süresi dolmuş bağlantının son tarihini değiştirin. URL korunur; çalışma alanı ve ücretsiz plan süre sınırları uygulanır.",
  "category": "sharing",
  "articleSlug": "share-change-expiry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/shares/[id].tsx, apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/update.ts ve apps/api/src/lib/share/apply-update.ts üzerinden kaynak kodu yerelde doğrulandı. Üretim durumu: bağlantı düzenlenmedi.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "paylaşım bağlantısı süresini değiştirme",
    "paylaşım bağlantısı geçerlilik süresi",
    "dosya paylaşımını uzatma",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "9468b51c4908d81891851b2f47ac276d9934008ebee22bfea1a16af8c93125e1"
}
---
Yerel dosya.dev uygulaması, süresi dolmuş olsa bile geçersiz kılınmamış her bağlantıyı yerinde değiştirebilir. Farklı süre kaydetmek, alıcılara gönderilmiş belirteci ve URL’yi korur; yeni son tarihi hemen uygular. Güncel web Paylaşıldı sayfası süreyi gösterir ama bu düzenleme sayfasını sunmaz.

<figure class="help-screenshot"><a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp" alt="Mobil bağlantı ayrıntısında Düzenle’den yeni son tarihe ve Değişiklikleri kaydet’e geçerlilik süresi düzenleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mevcut kaydın süresini değiştirin; önceden gönderilen her URL kopyası kayıtlı son tarihe uysun. <a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Bağlantıyı kim düzenleyebilir?

iPhone veya Android’de **Paylaşımlar** bölümünü açıp **Paylaştıklarım** seçin; bağlantıyı açın. Oluşturanın **Kendi paylaşım bağlantılarını görüntüle** izni olmalıdır. **Tüm paylaşım bağlantılarını görüntüle**, yetkili üyenin başkasının bağlantısını düzenlemesine izin verir. Hedef, üyenin çalışma alanı kapsamında kalmalıdır. Geçersiz bağlantıda **Düzenle** yoktur; eski istemci yine gönderirse **This link has been revoked and can no longer be changed** döner.

Seçenekler **1 saat**, **24 saat**, **7 gün**, **30 gün**, **90 gün**, **Tarih seç** ve **Süresiz** olur. Özel zaman kaydetme anından en az bir dakika, en fazla 3.650 gün sonrası olmalıdır. Çalışma alanı üst süre ilkesi, **Süresiz** dâhil uzun seçimi sessizce düşürür. Ücretsiz plan kullanıcısının düzenlediği son tarih de düzenleme anından en fazla yedi gündür.

## Adımlar

1. Mobilde **Paylaşımlar** bölümünü açıp süresi değişecek bağlantıyı seçin.
2. Ayrıntıda dosya adını ve mevcut **Sona erme** değerini doğrulayın.
3. **Düzenle** seçip **Bağlantıyı düzenle** içindeki **Sona erme** seçicisini kullanın.
4. Gereken hazır seçimi yapın. Tam tarih için **Tarih seç** kullanıp takvim değerini seçin. **... tarihine kadar geçerli.** satırını kontrol edin.
5. Diğer değişen denetimlerin uyarılarını inceleyin. Süre tek başına parolayı kaldırmaz, belirli alıcıları veya salt görüntülemeyi değiştirmez.
6. **Değişiklikleri kaydet** seçin. Başarıda **Güncellendi** görünür; sayfa kapanır.
7. Ayrıntıyı yeniden açıp son tarihi okuyun. İstenen **Süresiz** veya uzak tarihin plan/alan sınırından kaçtığını varsaymak yerine kayıtlı değeri kullanın.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Mobilde düzenlemeden önce geçersiz kılınmamış bağlantıyı bulmak için durum ve süre sütunlarıyla Paylaşıldı genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Genel görünüm etkin, süresi dolmak üzere, süresi dolmuş ve geçersiz kayıtları ayırır. Süresi dolan düzenlenebilir; geçersiz kılma sondur. <a href="/screenshots/share-links-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Alıcılar ne görür?

Etkin son tarihi uzatmak aynı adresin daha uzun çalışmasını sağlar. Süresi dolmuş ama geçersiz kılınmamış bağlantıyı geleceğe uzatmak aynı URL’yi yeniden açar; yenisini oluşturmaz. Tarihi kısaltmak, yeni an geçer geçmez URL’yi taşıyan herkesi erişimden çıkarabilir. **Süresiz**, tarihi yalnızca çalışma alanı ve plan izin veriyorsa kaldırır. Bu değişiklik yeniden e-posta göndermez veya dış alıcıya bildirmez. Önemli tarih değişimini kendiniz iletin.

Tarih seçilmemişse **Bağlantının sona ereceği tarihi seçin.** görünür. Geçmiş veya çok yakın zamanda **Expiry must be at least a minute in the future**, fazla uzakta **Expiry cannot be more than 3650 days from now** döner. **Henüz değişiklik yok.**, **Değişiklikleri kaydet** seçeneğinin kapalı kaldığını belirtir.

## Beklenen sonuç

Ayrıntı son kayıtlı geçerlilik süresini bildirir. Mevcut her paylaşım URL’si kopyası o son tarihe uyar. Adres değişmez; yeni bağlantı oluşmaz.

## İlgili kılavuzlar

- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Parola ekleyin](/sharing/password-link)
