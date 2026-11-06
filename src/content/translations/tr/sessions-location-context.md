---
{
  "articleId": "hc-sessions-location-context",
  "locale": "tr",
  "revision": 1,
  "title": "Oturum konumunu ve IP bilgisini inceleyin",
  "summary": "Oturumu tanımadığınıza karar vermeden ve işlem yapmadan önce konum ve IP alanlarını VPN, operatör ve coğrafi konum belirsizlikleriyle değerlendirin.",
  "category": "account",
  "articleSlug": "sessions-location-context",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/geo.ts ve apps/api/src/lib/notifications/request-context.ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "oturum konumu bilgisi",
    "hesap oturumu ve güvenlik incelemesi",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ec507e81f57228a7c67ac8d2b5a746b6461231fb8e03fa89735a6ee02e9a9cf"
}
---
Tarayıcı satırları, giriş sırasında kaydedilmiş konum ve IP adresini içerebilir. Güncel listedeki mobil uygulama satırları bu alanları göstermez. Konum, cihazın GPS’i değil, IP’den çıkarılan ipucudur.

<figure class="help-screenshot"><a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp" alt="Tarayıcı konumu, IP adresi, cihaz etiketi, yaş, VPN ve operatör açıklamalarını karşılaştıran oturum konumu inceleme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Konum kontrolü, parola değişimi ve oturum sonlandırmaya karar vermeden kayıtlı tarayıcı üstverisiyle bildirim zamanını birleştirir. <a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Profil → Oturumlar** bölümünü açıp **Bu oturum** satırınızı belirleyin.
2. Tarayıcı satırında adın sonrasındaki üstveriyi okuyun. dosya.dev mevcut değerleri şu sırayla birleştirir: kayıtlı konum, IP adresi ve oturum yaşı.
3. Konum veya IP eksikse gösterilmez. Kısa satırı, oturumun güvenli olduğunun kanıtı saymayın.
4. Adresi ev, ofis, VPN çıkışı, mobil operatör ağ geçidi veya kurumsal vekil sunucunuzla karşılaştırın. Ortak ağlar, farklı cihazların tek bir herkese açık IP kullanmasına yol açabilir.
5. Konumu cihaz etiketi ve zamanla karşılaştırın. Doğru şehir tek başına oturumu doğrulayamaz; uzak şehir de veri tabanı hatası olabilir.
6. Bilgiler birlikte değerlendirildiğinde tanıdık değilse parolayı değiştirip **Diğer tüm oturumları sonlandır** seçeneğini belirleyin. Destek için güvenlik bildiriminin mutlak zamanını, tarayıcıyı, işletim sistemini ve IP’yi kaydedin.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Firefox, Brisbane, IP adresi ve active now gösteren iki Unknown device tarayıcı satırı. Alttaki kayıtta Bu oturum rozeti vardır." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Yakalanan tarayıcı satırlarında şehir ve IP metinleri, Firefox etiketiyle active now zaman bilgisi arasında görünür. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Listede geniş konum bilgisinin yanında ham IP görünebilir. İkisi de cihazın kesin fiziksel yerini açıklamaz. Tarayıcı satırı girişten sonraki yolculukları izlemez.

## Beklenen sonuç

Birden fazla alana göre her tarayıcı konumunu tutarlı, açıklanabilir veya şüpheli olarak sınıflandırırsınız. Mobil satırlar uygulama etiketi ve yaşıyla değerlendirilir. Şüpheli erişim bilgileri yalnızca coğrafyaya dayanılmadan kaldırılır.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Şüpheli etkinliği bildirin](/account/suspicious-activity)
