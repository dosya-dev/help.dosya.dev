---
{
  "articleId": "hc-mobile-file-share-access",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil dosyayı doğru erişimle paylaşın",
  "summary": "Mobil paylaşımı doğru geçerlilik süresi, alıcı, parola, salt görüntüleme, üstveri ve indirme sınırıyla oluşturun. Sonra etkin bağlantıyı doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-file-share-access",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/payload.ts, apps/mobile/src/share/api.ts, apps/mobile/src/lib/validationPolicy.generated.ts, apps/mobile/app/(tabs)/(files)/file/[id]/share.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/shares/[id].tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil dosya paylaşım erişimi",
    "mobil dosya işlemi ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "be1314cc1ad1678949e27fef69ca0709ebd3f638efb80c89917c6c35909b6f31"
}
---
Mobil paylaşım iki gönderim modu sunar. **Bağlantı al**, kopyalayacağınız veya başka uygulamaya vereceğiniz URL oluşturur. **E-postayla gönder**, erişimi tek kullanımlık kodla doğrulanan adlandırılmış alıcılarla sınırlayabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" alt="Bağlantı/e-posta gönderimi, erişim denetimi, oluşturma, Paylaşımlarda sunucu kaydı doğrulaması ve oturumsuz alıcı denemesiyle mobil akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gönderim yolunu seçip erişimi ayarlayın. Paylaşımı oluşturun. **Paylaşımlar** içinde sunucu kaydını doğrulayıp alıcı deneyimini sınayın. <a class="workflow-map-full" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Varsayılan geçerlilik süresi varsa çalışma alanından gelir. Yoksa panel 7 günle başlar. Seçenekler **1 saat**, **24 saat**, **7 gün**, **30 gün**, **90 gün**, **Tarih seç**, **Süresiz** şeklindedir.

## Adımlar

1. Dosyada **Bağlantı**, sonra **Bağlantı al** veya **E-postayla gönder** seçeneğini seçin.
2. **Sona erme** seçeneğini ayarlayın. Özel tarih göndermeden seçilmelidir. Geçerlilik süresi 3.650 günü aşamaz.
3. E-postada tüm alıcıları ekleyin. İletilen bağlantının erişim vermesini istemiyorsanız **Yalnızca bu kişiler açabilir** seçeneğini açın.
4. Gerektiği gibi **Parola koruması**, **Salt görüntüleme, indirme yok**, **Fotoğraf üstverilerinin kaldırılması** ve **İndirme sınırı** için tam sayı ayarlayın.
5. Paylaşımı oluşturun/gönderin. İstenmeyen biçimde denetimi zayıflatmak yerine doğrulama mesajında belirtilen sorunu düzeltin.
6. **Bağlantı etkin** URL’sini kopyalayın. **Ayarlar** → **Paylaşımlar** bölümünü açıp yeni bağlantıyı seçin. Sunucu ayarlarını doğrulayıp oturumsuz deneyin.

### Her denetimin güvencesi

Parola en az 8 karakter olmalıdır. **Salt görüntüleme, indirme yok**, indirme düğmesini kaldırır ve görselleri küçültülmüş önizlemelerle sunar. Ancak görünen her şeyin ekran görüntüsü alınabilir. Açıkken indirme yasak olduğundan indirme sınırı alanı gizlenir.

**Fotoğraf üstverilerinin kaldırılması**, paylaşım fotoğraflarından konum, kamera ve çekim zamanı gibi EXIF, XMP, IPTC bilgilerini çıkarır. Saklanan asıl değişmez. İndirme sınırı en az 1 olan bir tam sayıdır. O kadar indirmeden sonra bağlantıyı durdurur.

Alıcı kısıtlaması yalnızca e-postadadır. Yoksa URL’yi alan herkes açabilir. Klasör paylaşımı, bağlantı dışında kalan gizli/kilitli öğelerin sayısını da bir uyarıyla gösterir.

### Doğrulama mesajları

Panel **Bağlantının sona ereceği tarihi seçin veya hazır seçeneklerden birini kullanın.**, **İndirme sınırı en az 1 olan bir tam sayı olmalı.**, **Parola girin veya parola korumasını kapatın.**, **En az bir e-posta adresi ekleyin.** bildirebilir veya geçersiz e-postayı belirtebilir. Çalışma alanı ilkesi yine parola isteyebilir veya geçerlilik süresini kısaltabilir. **Bağlantı etkin** altındaki cümle yerel seçici etiketlerinden kurulur. Oluşturma yanıtı URL verir; kesin `expires_at` vermez. Bu yüzden özel tarih yalnızca **Sona erme** olarak görünebilir. İlkeyle kısalan hazır süre de istenen etiketi gösterebilir. Gerçek sunucu sonucunu **Paylaşımlar** bölümündeki bağlantı ayrıntılarından doğrulayın.

## Beklenen sonuç

Yeni bağlantı **Paylaşımlar** altında sunucunun döndürdüğü geçerlilik süresi ve erişim kurallarıyla görünür. Oturumsuz alıcı denemesi buna uyar. Asıl bulut dosyası değişmez.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobilde dosya indirme](/files/mobile-download-file)
