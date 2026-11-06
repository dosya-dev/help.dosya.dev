---
{
  "articleId": "hc-mobile-share",
  "locale": "tr",
  "revision": 1,
  "title": "Telefondan bir dosya.dev dosyası paylaşın",
  "summary": "iPhone veya Android üzerinde erişimi denetlenen dosya.dev bağlantısı oluşturup kayıtlı ayarlarını doğrulayın. URL’yi sistem paylaşım menüsüyle başka uygulamaya aktarın.",
  "category": "sharing",
  "articleSlug": "mobile-share",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/api.ts ve apps/api/src/lib/share/create.ts kaynaklarıyla yerel olarak doğrulandı. Üretim durumu: gerçek bağlantı oluşturulmadı veya gönderilmedi.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "telefondan paylaşma",
    "mobil paylaşım bağlantısı",
    "mobil dosya gönderme",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "1200fc541dd8f6361752ca40bd249fb6ea9a04a5560d9ccf671aa2e67d611c02"
}
---
iPhone ve Android dosya.dev uygulaması önce erişim denetimli URL’yi oluşturur. Sondaki **Paylaş** düğmesi bu URL’yi telefonun sistem paylaşım menüsüne aktarır. Mesajlar, Mail veya seçilen başka uygulama dosyanın ikinci kopyasını değil bağlantıyı alır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-share-workflow-map-2026-10-14.webp" alt="Mobil dosya.dev dosyasının Paylaş kontrolünden bağlantı ilkesi seçimine ve iPhone/Android sistem paylaşım menüsüne uzanan akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>URL’yi taşıyacak konuşmayı veya uygulamayı seçmeden önce dosya.dev üzerinde denetimli bağlantıyı oluşturun. <a class="workflow-map-full" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Gereksinimler ve tercihler

Çalışma alanı rolünüzde **Paylaşım bağlantısı oluştur** izni olmalıdır. Dosya, rolün erişebildiği bölümde bulunmalıdır. Yönetici paylaşım bağlantılarını kapatabilir, en az sekiz karakterli parola veya azami süre zorunluluğu koyabilir. Ücretsiz planla oluşturanların beş etkin bağlantısı olabilir. Daha uzun süre istenirse yedi güne indirilir.

Mobil **Bağlantı al** sekmesinde **1 saat**, **24 saat**, **7 gün**, **30 gün**, **90 gün**, **Tarih seç** ve **Süresiz** bulunur. Çalışma alanı varsayılanı kendi süresini önceden seçer. Yoksa uygulama yedi günle başlar. Çalışma alanı üst sınırı veya ücretsiz plan sınırı kayıtlı süreyi istenenden kısaltabilir.

İsteğe bağlı kontroller: **Parola koruması**, **Salt görüntüleme, indirme yok**, **Fotoğraf üstverilerinin kaldırılması** ve **İndirme sınırı**. Sınır en az 1 olan tam sayı olmalıdır. Salt görüntüleme indirme kontrolünü gizler ve küçültülmüş görsel önizlemeleri sunar. Ancak ekranda görünen içerik yine de kaydedilebilir.

## Adımlar

1. dosya.dev mobil uygulamasında istediğiniz dosya veya klasörü açıp **Paylaş** seçeneğine dokunun.
2. **Bağlantı al** seçili kalsın. Alıcılara dosya.dev uygulamasının e-posta göndermesi gerekiyorsa **E-postayla gönder** seçeneğini kullanın.
3. **Sona erme** altında hazır süre, **Tarih seç** veya **Süresiz** seçin. Değiştirmeden önce gösterilen çalışma alanı varsayılanını inceleyin.
4. Bu teslimata uygun korumayı açın. **Parola koruması** açıksa en az sekiz karakter girin. **İndirme sınırı** kullanıyorsanız 1 veya daha büyük tam sayı girin.
5. **Bağlantı oluştur** seçeneğine dokunun. Süre, parola, salt görüntüleme ve üstveri davranışını özetleyen **Bağlantı etkin** onayını bekleyin.
6. Adresi kendiniz yapıştırmak için **Kopyala** seçeneğini kullanın. Yüz yüze aktarım için QR kodunu okutun veya iOS/Android paylaşım menüsünü açmak için **Paylaş** seçeneğine dokunun.
7. Orada hedef uygulamayı ve alıcıyı seçin. Sistem menüsünü iptal etmek, ileti gönderilmemiş olsa bile dosya.dev bağlantısını etkin bırakır.
8. Hedef uygulama URL’yi kabul ettikten sonra **Tamam** seçeneğine dokunun.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhone ve Android için ayrı uygulama indirme seçeneklerini gösteren dosya.dev mobil sayfası." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Yayımlanmış iPhone ve Android istemcilerinde aynı uygulama içi bağlantı akışı bulunur. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Oluşturma reddedilirse

- Koruma açıkken değer boşsa **Parola girin veya parola korumasını kapatın.** gösterilir. Daha kısa değer **Password must be at least 8 characters** hatası döndürür.
- **İndirme sınırı en az 1 olan bir tam sayı olmalı.**, sıfır, ondalık sayı ve sayı olmayan metni reddeder.
- **Bağlantının sona ereceği tarihi seçin veya hazır seçeneklerden birini kullanın.**, takvim seçeneğinde kayıtlı tarih olmadığını belirtir.
- **Share links are disabled for this workspace** için çalışma alanının paylaşım ilkesi yetkili kişi tarafından değiştirilmelidir.
- **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.** hatası, sistem paylaşım menüsü açılmadan bağlantı oluşturmanın durduğunu belirtir.

## Beklenen sonuç

dosya.dev **Bağlantı etkin** onayını gösterir. Hedef uygulama QR kodunun yanındaki URL’yi alır. Alıcıya yalnızca bağlantının kayıtlı süre, parola, indirme ve üstveri ayarlarının izin verdiği erişim verilir.

## İlgili rehberler

- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Parola ekleyin](/sharing/password-link)
- [Kullanılamayan bağlantılarda sorun giderin](/sharing/unavailable-link)
